import React,{useEffect,useRef,useState} from 'react';

/* Fotografia principal da Home com revelação "Ink Splatter".
   - A <img> colorida continua sendo a fotografia do painel (heroImage) e fica por baixo.
   - O p5 cria o canvas por cima e a animação compõe, a cada quadro, duas camadas da MESMA fotografia:
     a versão colorida e a versão P&B (gerada aqui, em tempo de execução, sem alterar o arquivo original).
     As manchas de tinta apagam a camada P&B, revelando a cor.
   - O enquadramento (posição/zoom do painel) é lido do CSS da própria <img>: alinhamento exato no desktop e mobile.
   - Se algo falhar (sem CORS, sem canvas, movimento reduzido), a foto colorida aparece normalmente. */

const played=new Set();   // evita repetir a mesma combinação de foto + enquadramento

/* Diagnóstico: abra o site com ?inkdebug=1 no endereço para ver o registro na própria tela. */
const DEBUG=typeof location!=='undefined'&&/[?&]inkdebug/.test(location.search);
function log(...a){
 try{console.info('[InkReveal]',...a)}catch{}
 if(!DEBUG)return;
 let el=document.getElementById('ink-debug');
 if(!el){el=document.createElement('pre');el.id='ink-debug';el.style.cssText='position:fixed;z-index:99999;left:0;right:0;bottom:0;max-height:45vh;overflow:auto;margin:0;padding:8px;background:rgba(0,0,0,.85);color:#7CFC00;font:11px/1.35 monospace;white-space:pre-wrap;pointer-events:none';document.body.appendChild(el)}
 el.textContent+=a.map(x=>typeof x==='string'?x:(x&&x.stack)||JSON.stringify(x)).join(' ')+'\n';
}

const makeCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c};

export default function InkRevealImage({src,ready=true,style}){
 const imgRef=useRef(null),hostRef=useRef(null);
 // O efeito também precisa reiniciar quando apenas o corte/zoom muda no painel.
 // Inclui os enquadramentos desktop e mobile para que qualquer ajuste seja reconhecido.
 const cropKey=[
  style?.['--home-desktop-x']??'50%',style?.['--home-desktop-y']??'50%',style?.['--home-desktop-zoom']??1,
  style?.['--home-mobile-x']??'50%',style?.['--home-mobile-y']??'50%',style?.['--home-mobile-zoom']??1
 ].join('|');
 const animationKey=`${src||''}::${cropKey}`;
 const [cors,setCors]=useState(true);
 const [hidden,setHidden]=useState(true);
 const [waited,setWaited]=useState(false);

 /* aguarda o conteúdo do Supabase (evita animar a imagem padrão e trocar logo depois) */
 useEffect(()=>{if(ready)return;const id=setTimeout(()=>setWaited(true),4000);return()=>clearTimeout(id)},[ready]);
 const go=ready||waited;

 useEffect(()=>{
  if(!go||!src)return;
  const img=imgRef.current,host=hostRef.current;
  if(!img||!host)return;
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if(reduce||played.has(animationKey)||typeof Path2D==='undefined'){setHidden(false);return}

  let cancelled=false,inst=null,ro=null,timers=[],raf=0;
  setHidden(true);

  const start=async()=>{
   let p5,ink;
   try{[{default:p5},ink]=await Promise.all([import('p5'),import('./inkSplatter.js')])}
   catch(e){log('ERRO ao carregar p5',e);if(!cancelled)setHidden(false);return}
   if(cancelled)return;
   p5.disableFriendlyErrors=true;

   const mobile=window.matchMedia('(max-width:760px)').matches;
   const dpr=Math.min(window.devicePixelRatio||1,mobile?1.5:2);
   const seed=(Math.random()*1e9)|0;
   let W=host.clientWidth,H=host.clientHeight;
   if(!W||!H){setHidden(false);return}
   let splats=ink.buildSplats(W,H,{seed,mobile}),elapsed=0,fading=false,failed=false,finished=false,ready2=false;
   let colorC=null,bwC=null,bwCtx=null,mainEl=null,mainCtx=null,pd=1,frames=0,last=0,probed=false;

   const fail=e=>{if(e)log('ERRO',e);failed=true;if(!cancelled){img.style.visibility='visible';setHidden(false);try{inst?.remove()}catch{}inst=null}};
   const finish=()=>{if(finished)return;finished=true;played.add(animationKey);try{inst?.remove()}catch{}inst=null;if(!cancelled){img.style.visibility='visible';setHidden(false)}};

   /* Constrói as camadas (cor e P&B) com o mesmo enquadramento do CSS da <img>. */
   const buildLayers=()=>{
    mainEl=host.querySelector('canvas');if(!mainEl)throw new Error('canvas do p5 não encontrado');
    mainCtx=mainEl.getContext('2d');
    pd=mainEl.width/W||1;
    const cs=getComputedStyle(img),pos=(cs.objectPosition||'50% 50%').split(/\s+/);
    const pct=v=>{const n=parseFloat(v);return /%/.test(v)&&isFinite(n)?n/100:.5};
    const px=pct(pos[0]),py=pct(pos[1]);
    let z=1;try{if(cs.transform&&cs.transform!=='none')z=new DOMMatrix(cs.transform).a||1}catch{}
    const iw=img.naturalWidth,ih=img.naturalHeight,s=Math.max(W/iw,H/ih),dw=iw*s,dh=ih*s;
    colorC=makeCanvas(mainEl.width,mainEl.height);
    const g=colorC.getContext('2d');
    g.setTransform(pd,0,0,pd,0,0);
    g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);
    g.drawImage(img,(W-dw)*px,(H-dh)*py,dw,dh);
    bwC=makeCanvas(mainEl.width,mainEl.height);
    bwCtx=bwC.getContext('2d');
    bwCtx.drawImage(colorC,0,0);
    const data=bwCtx.getImageData(0,0,bwC.width,bwC.height),a=data.data;   // lança erro se a imagem não permitir CORS
    for(let i=0;i<a.length;i+=4){const l=.299*a[i]+.587*a[i+1]+.114*a[i+2];a[i]=a[i+1]=a[i+2]=l}
    bwCtx.putImageData(data,0,0);
    bwCtx.setTransform(pd,0,0,pd,0,0);   // as manchas usam coordenadas em px CSS
   };
   /* Composição: cor por baixo + P&B (já com os buracos das manchas) por cima. */
   const compose=()=>{
    mainCtx.save();mainCtx.setTransform(1,0,0,1,0,0);mainCtx.globalCompositeOperation='source-over';
    mainCtx.clearRect(0,0,mainEl.width,mainEl.height);
    mainCtx.drawImage(colorC,0,0);mainCtx.drawImage(bwC,0,0);
    mainCtx.restore();
   };

   const tick=ts=>{
    if(cancelled||fading||failed||!ready2)return;
    const dt=last?Math.min(ts-last,50):16;last=ts;elapsed+=dt;frames++;
    try{
     ink.paintSplats(bwCtx,splats,elapsed);
     compose();
     if(!probed&&elapsed>1600){probed=true;const sp=splats.list[0],d=bwCtx.getImageData(Math.round(sp.x*pd),Math.round(sp.y*pd),1,1).data;log('teste: alpha da camada P&B no centro da 1ª mancha =',d[3],'(esperado 0) | frames',frames,'elapsed',Math.round(elapsed))}
    }catch(e){fail(e);return}
    if(elapsed>=splats.total){
     log('concluído, frames',frames);
     fading=true;host.style.opacity='0';           // dissolve as últimas bordas do P&B
     timers.push(setTimeout(finish,ink.INK_FADE_MS+60));
     return;
    }
    raf=requestAnimationFrame(tick);
   };

   /* segurança: aconteça o que acontecer, em poucos segundos a foto colorida fica visível */
   timers.push(setTimeout(()=>{if(!finished){log('TEMPO ESGOTADO elapsed',Math.round(elapsed),'de',Math.round(splats.total),'frames',frames);fading=true;failed=true;finish()}},9000));

   const sketch=p=>{
    p.setup=()=>{
     p.pixelDensity(dpr);p.createCanvas(W,H);p.noLoop();
     try{
      inst=p;
      buildLayers();compose();ready2=true;
      img.style.visibility='visible';setHidden(false);
      log('iniciado',W+'x'+H,'dpr',dpr,'pd real',pd.toFixed(2),'canvas',mainEl.width+'x'+mainEl.height,'duração',Math.round(splats.total)+'ms','img',img.naturalWidth+'x'+img.naturalHeight,'manchas',splats.list.length);
      raf=requestAnimationFrame(tick);
     }catch(e){fail(e)}
    };
   };
   try{inst=new p5(sketch,host)}catch(e){fail(e);return}

   /* mudança de tamanho (girar o celular, redimensionar a janela): refaz as camadas no instante atual */
   let rt=0;
   ro=new ResizeObserver(()=>{
    clearTimeout(rt);
    rt=setTimeout(()=>{
     if(cancelled||!inst||fading||failed||!ready2)return;
     const nw=host.clientWidth,nh=host.clientHeight;
     if(!nw||!nh||(Math.abs(nw-W)<2&&Math.abs(nh-H)<2))return;
     W=nw;H=nh;splats=ink.buildSplats(W,H,{seed,mobile:window.matchMedia('(max-width:760px)').matches});
     try{inst.resizeCanvas(W,H,true);buildLayers();ink.paintSplats(bwCtx,splats,elapsed,{force:true});compose()}
     catch(e){fail(e)}
    },140);
    timers.push(rt);
   });
   ro.observe(host);
  };

  if(img.complete&&img.naturalWidth&&img.currentSrc===img.src)start();else img.addEventListener('load',start,{once:true});
  return()=>{cancelled=true;cancelAnimationFrame(raf);img.removeEventListener('load',start);timers.forEach(clearTimeout);ro?.disconnect();try{inst?.remove()}catch{}inst=null;if(host)host.style.opacity=''};
 },[go,src,animationKey]);

 return <>
  <img ref={imgRef} className="home-building-image" src={src} alt="" style={{...style,visibility:hidden?'hidden':undefined}}
   crossOrigin={cors?'anonymous':undefined}
   onError={()=>{if(cors)setCors(false);else setHidden(false)}}/>
  <div ref={hostRef} className="ink-reveal-host" aria-hidden="true"/>
 </>;
}

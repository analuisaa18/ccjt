import React,{useEffect,useRef,useState} from 'react';

/* Fotografia principal da Home com revelação "Ink Splatter".
   - A <img> colorida continua sendo a fotografia do painel (heroImage) e fica por baixo.
   - Por cima, o p5 desenha automaticamente a versão P&B DA MESMA fotografia (gerada em tempo
     de execução, sem alterar o arquivo original) e as manchas de tinta APAGAM essa camada,
     revelando a cor. O enquadramento (posição/zoom do painel) é lido do CSS da própria <img>,
     então as duas versões ficam sempre perfeitamente alinhadas, no desktop e no mobile.
   - Se algo falhar (sem CORS, sem canvas, movimento reduzido), a foto colorida aparece normalmente. */

const played=new Set();
/* Diagnóstico: abra o site com ?inkdebug=1 no endereço para ver o registro na própria tela. */
const DEBUG=typeof location!=='undefined'&&/[?&]inkdebug/.test(location.search);
function log(...a){
 try{console.info('[InkReveal]',...a)}catch{}
 if(!DEBUG)return;
 let el=document.getElementById('ink-debug');
 if(!el){el=document.createElement('pre');el.id='ink-debug';el.style.cssText='position:fixed;z-index:99999;left:0;right:0;bottom:0;max-height:45vh;overflow:auto;margin:0;padding:8px;background:rgba(0,0,0,.85);color:#7CFC00;font:11px/1.35 monospace;white-space:pre-wrap;pointer-events:none';document.body.appendChild(el)}
 el.textContent+=a.map(x=>typeof x==='string'?x:(x&&x.stack)||JSON.stringify(x)).join(' ')+'\n';
}   // anima uma vez por fotografia a cada carregamento do site

export default function InkRevealImage({src,ready=true,style}){
 const imgRef=useRef(null),hostRef=useRef(null);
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
  if(reduce||played.has(src)||typeof Path2D==='undefined'){setHidden(false);return}

  let cancelled=false,inst=null,ro=null,timers=[];
  setHidden(true);

  const start=async()=>{
   let p5,ink;
   try{[{default:p5},ink]=await Promise.all([import('p5'),import('./inkSplatter.js')])}
   catch(e){log('ERRO',e);if(!cancelled)setHidden(false);return}
   if(cancelled)return;
   p5.disableFriendlyErrors=true;

   const mobile=window.matchMedia('(max-width:760px)').matches;
   const dpr=Math.min(window.devicePixelRatio||1,mobile?1.5:2);
   const seed=(Math.random()*1e9)|0;
   let W=host.clientWidth,H=host.clientHeight;
   if(!W||!H){setHidden(false);return}
   let splats=ink.buildSplats(W,H,{seed,mobile}),elapsed=0,bwReady=false,fading=false,failed=false,rebuild=null,mainCtx=null;

   const fail=e=>{if(e)log('ERRO',e);failed=true;if(!cancelled){setHidden(false);try{inst?.remove()}catch{}inst=null}};
   let finished=false;
   const finish=()=>{if(finished)return;finished=true;played.add(src);try{inst?.remove()}catch{}inst=null;if(!cancelled)setHidden(false)};

   const sketch=p=>{
    /* Camada P&B: mesma fotografia, mesmo enquadramento (object-position + zoom lidos do CSS). */
    const buildBW=()=>{
     const cs=getComputedStyle(img),pos=(cs.objectPosition||'50% 50%').split(/\s+/);
     const pct=v=>{const n=parseFloat(v);return /%/.test(v)&&isFinite(n)?n/100:.5};
     const px=pct(pos[0]),py=pct(pos[1]);
     let z=1;try{if(cs.transform&&cs.transform!=='none')z=new DOMMatrix(cs.transform).a||1}catch{}
     const iw=img.naturalWidth,ih=img.naturalHeight,s=Math.max(W/iw,H/ih),dw=iw*s,dh=ih*s;
     const pg=p.createGraphics(W,H);pg.pixelDensity(dpr);
     const g=pg.drawingContext;
     g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);
     g.drawImage(img,(W-dw)*px,(H-dh)*py,dw,dh);g.restore();
     const cv=pg.elt,data=g.getImageData(0,0,cv.width,cv.height),a=data.data;   // lança erro se a imagem não permitir CORS
     for(let i=0;i<a.length;i+=4){const l=.299*a[i]+.587*a[i+1]+.114*a[i+2];a[i]=a[i+1]=a[i+2]=l}
     g.putImageData(data,0,0);
     const ctx=p.drawingContext;
     ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';
     ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(cv,0,0);ctx.restore();
     pg.remove();
    };
    rebuild=()=>{
     buildBW();bwReady=true;
     const c=p.drawingContext;c.setTransform(dpr,0,0,dpr,0,0);
     ink.paintSplats(c,splats,elapsed,{force:true});
    };
    p.setup=()=>{
     p.pixelDensity(dpr);p.createCanvas(W,H);p.frameRate(60);
     p.noLoop();mainCtx=p.drawingContext;
     try{buildBW();bwReady=true;img.style.visibility='visible';setHidden(false);log('iniciado',W+'x'+H,'dpr',dpr,'duração',Math.round(splats.total)+'ms','| img',img.naturalWidth+'x'+img.naturalHeight,'visibility',getComputedStyle(img).visibility,'| manchas',splats.list.length);raf=requestAnimationFrame(tick)}catch(e){fail(e)}
    };
   };
   let raf=0,last=0,frames=0,probed=false;
   const tick=ts=>{
    if(cancelled||fading||failed||!mainCtx)return;
    const dt=last?Math.min(ts-last,50):16;last=ts;elapsed+=dt;
    frames++;
    try{ink.paintSplats(mainCtx,splats,elapsed)}catch(e){fail(e);return}
    if(!probed&&elapsed>1600){probed=true;try{const sp=splats.list[0],d=mainCtx.getImageData(Math.round(sp.x*dpr),Math.round(sp.y*dpr),1,1).data;log('teste: alpha no centro da 1ª mancha =',d[3],'(esperado 0) | frames',frames,'elapsed',Math.round(elapsed))}catch(e){log('teste falhou',e)}}
    if(elapsed>=splats.total){
     log('concluído, frames',frames);
     fading=true;host.style.opacity='0';           // dissolve as últimas bordas do P&B
     timers.push(setTimeout(finish,ink.INK_FADE_MS+60));
     return;
    }
    raf=requestAnimationFrame(tick);
   };
   /* segurança: aconteça o que acontecer, em poucos segundos a foto colorida fica visível */
   timers.push(setTimeout(()=>{if(!finished){log('TEMPO ESGOTADO elapsed',Math.round(elapsed),'de',Math.round(splats.total),'bwReady',bwReady,'frames',frames);fading=true;failed=true;finish()}},9000));
   try{inst=new p5(sketch,host)}catch(e){fail(e);return}

   /* mudança de tamanho (girar o celular, redimensionar a janela): refaz a máscara no instante atual */
   let rt=0;
   ro=new ResizeObserver(()=>{
    clearTimeout(rt);
    rt=setTimeout(()=>{
     if(cancelled||!inst||fading||failed)return;
     const nw=host.clientWidth,nh=host.clientHeight;
     if(!nw||!nh||(Math.abs(nw-W)<2&&Math.abs(nh-H)<2))return;
     W=nw;H=nh;splats=ink.buildSplats(W,H,{seed,mobile:window.matchMedia('(max-width:760px)').matches});
     try{inst.resizeCanvas(W,H,true);rebuild()}   // reconstrói o P&B e reaplica as manchas já reveladas
     catch{fail()}
    },140);
    timers.push(rt);
   });
   ro.observe(host);
  };

  if(img.complete&&img.naturalWidth&&img.currentSrc===img.src)start();else img.addEventListener('load',start,{once:true});
  return()=>{cancelled=true;img.removeEventListener('load',start);timers.forEach(clearTimeout);ro?.disconnect();try{inst?.remove()}catch{}inst=null;if(host)host.style.opacity=''};
 },[go,src]);

 return <>
  <img ref={imgRef} className="home-building-image" src={src} alt="" style={{...style,visibility:hidden?'hidden':undefined}}
   crossOrigin={cors?'anonymous':undefined}
   onError={()=>{if(cors)setCors(false);else setHidden(false)}}/>
  <div ref={hostRef} className="ink-reveal-host" aria-hidden="true"/>
 </>;
}

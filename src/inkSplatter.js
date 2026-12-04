/* Ink Splatter — lógica pura (sem React/p5): geração e pintura dos respingos.
   Cada respingo usa a silhueta do SVG de referência (núcleo + pontas + gotículas),
   com rotação, espelhamento, proporção e tamanho próprios. Ao crescer, ele ERASE
   (destination-out) a camada P&B, revelando a fotografia colorida que está por baixo. */
import {INK_PATH_D} from './inkSplatterPath.js';

export const INK_VIEW={w:97,h:104};
export const INK_CENTER={x:49.6,y:51.3};   // centro do núcleo de tinta no SVG
export const INK_CORE=15;                  // raio aproximado do núcleo (unidades do SVG)
export const INK_FADE_MS=520;              // dissolução final das últimas bordas

let path2d=null;
const getPath=()=>path2d||(path2d=new Path2D(INK_PATH_D));

export function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

const clamp01=v=>v<0?0:v>1?1:v;
const easeOutCubic=p=>1-Math.pow(1-p,3);
const easeInOutCubic=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
/* Tinta espalhando: arranque suave, expansão rápida e desaceleração longa. */
const easeInk=p=>.3*easeOutCubic(p)+.7*easeInOutCubic(p);

/* Gera a lista de respingos para um quadro W×H (px CSS).
   Grade com deslocamento aleatório => cobertura garantida, sem aparência de grade. */
export function buildSplats(W,H,{seed=1,mobile=false}={}){
  const rnd=mulberry32(seed),R=(a,b)=>a+(b-a)*rnd();
  const N=mobile?10:15;
  let cols=Math.max(2,Math.round(Math.sqrt(N*W/H))),rows=Math.max(2,Math.ceil(N/cols));
  const cw=W/cols,ch=H/rows,half=Math.hypot(cw,ch)/2;
  const list=[];
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const x=(c+.5+R(-.38,.38))*cw,y=(r+.5+R(-.38,.38))*ch;
    const size=half*R(.8,1.3)/INK_CORE;            // px por unidade do SVG
    const dropCount=mobile?5:9,drops=[];
    for(let i=0;i<dropCount;i++)drops.push({
      ang:R(0,Math.PI*2),dist:R(24,62),r:R(.8,2.6),elong:R(1.15,2),
      delay:R(0,.35),dur:R(.5,.85),j:Array.from({length:8},()=>R(.75,1.25))
    });
    list.push({x,y,size,rot:R(0,Math.PI*2),flip:rnd()<.5?-1:1,ax:R(.9,1.1),ay:R(.9,1.1),delay:0,dur:0,drops,done:false});
  }
  /* embaralha a ordem de entrada: os primeiros surgem logo, os últimos entram até ~1,8 s */
  const order=list.map((_,i)=>i).sort(()=>rnd()-.5);
  order.forEach((idx,k)=>{
    const sp=list[idx];
    sp.delay=k<3?R(60,320):R(250,2000)*(k/(list.length-1)*.5+.5);
    sp.dur=R(1900,2500);
  });
  const total=Math.max(...list.map(s=>s.delay+s.dur));
  return {list,total,half};
}

function blob(ctx,x,y,r,ang,elong,j){
  const n=j.length,pts=[];
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;pts.push([Math.cos(a)*r*elong*j[i],Math.sin(a)*r*j[i]])}
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  ctx.beginPath();
  let m=mid(pts[n-1],pts[0]);ctx.moveTo(m[0],m[1]);
  for(let i=0;i<n;i++){const nx=pts[(i+1)%n];m=mid(pts[i],nx);ctx.quadraticCurveTo(pts[i][0],pts[i][1],m[0],m[1])}
  ctx.closePath();ctx.fill();ctx.restore();
}

/* Pinta (apaga a camada P&B) o estado dos respingos no instante t (ms).
   `ctx` já deve estar com a escala de pixelDensity aplicada (coordenadas em px CSS). */
export function paintSplats(ctx,splats,t,{force=false}={}){
  ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';
  const path=getPath();
  for(const sp of splats.list){
    if(sp.done&&!force)continue;
    const p=(t-sp.delay)/sp.dur;
    if(p<=0)continue;
    const pc=clamp01(p),e=easeInk(pc),sc=sp.size*e;
    if(sc>0.02){
      ctx.save();ctx.translate(sp.x,sp.y);ctx.rotate(sp.rot);
      ctx.scale(sc*sp.flip*sp.ax,sc*sp.ay);ctx.translate(-INK_CENTER.x,-INK_CENTER.y);
      ctx.fill(path,'evenodd');ctx.restore();
    }
    /* gotículas independentes, lançadas para fora do núcleo */
    let dropsDone=true;
    for(const d of sp.drops){
      const dp=clamp01((t-sp.delay-d.delay*sp.dur)/(d.dur*sp.dur));
      if(dp<1)dropsDone=false;
      if(dp<=0)continue;
      const k=easeOutCubic(dp),dist=d.dist*sp.size*k,rad=d.r*sp.size*(.35+.65*k);
      blob(ctx,sp.x+Math.cos(sp.rot+d.ang)*dist,sp.y+Math.sin(sp.rot+d.ang)*dist,rad,sp.rot+d.ang,d.elong,d.j);
    }
    if(pc>=1&&dropsDone)sp.done=true;
  }
  ctx.restore();
}

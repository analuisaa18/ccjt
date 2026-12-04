/* Ink Reveal orgânico — manchas líquidas com bordas irregulares e difusas.
   Mantém a mesma API usada por InkReveal.jsx: buildSplats() e paintSplats().
   As formas são geradas proceduralmente para evitar a aparência de carimbos SVG repetidos. */

export const INK_FADE_MS = 740;

export function mulberry32(a){
  return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
}

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const easeOut=p=>1-Math.pow(1-p,3);
const easeInk=p=>.22*easeOut(p)+.78*(p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2);

function smoothNoise(values,t){
  const n=values.length,at=((t%n)+n)%n,i=Math.floor(at),f=at-i;
  const s=f*f*(3-2*f);
  return values[i]*(1-s)+values[(i+1)%n]*s;
}

/* Uma mancha principal por região, com bastante sobreposição para formar uma
   massa contínua de tinta em vez de vários respingos independentes. */
export function buildSplats(W,H,{seed=1,mobile=false}={}){
  const rnd=mulberry32(seed),R=(a,b)=>a+(b-a)*rnd();
  const cols=mobile?2:3,rows=mobile?3:2;
  const cw=W/cols,ch=H/rows,base=Math.hypot(cw,ch)*.69;
  const list=[];
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
    const cx=(col+.5)*cw+R(-cw*.12,cw*.12);
    const cy=(row+.5)*ch+R(-ch*.12,ch*.12);
    const count=mobile?72:88;
    const rough=Array.from({length:count},()=>R(.76,1.24));
    const fine=Array.from({length:count},()=>R(.88,1.12));
    const delay=R(0, mobile?575:745)+(row*cols+col)*R(15,55);
    list.push({x:cx,y:cy,r:base*R(1.02,1.18),rot:R(0,Math.PI*2),rough,fine,delay,dur:R(2820,3420),drops:Array.from({length:mobile?10:15},()=>({
      angle:R(0,Math.PI*2),distance:R(.58,1.18),radius:R(.012,.045),stretch:R(1.2,2.8),delay:R(.08,.48),rough:Array.from({length:18},()=>R(.78,1.22))
    }))});
  }
  /* Entradas em ondas diagonais, como tinta que começa em pontos diferentes e se encontra. */
  list.sort((a,b)=>a.delay-b.delay);
  return {list,total:Math.max(...list.map(s=>s.delay+s.dur))+215,half:base};
}

function organicBlob(ctx,cx,cy,r,rough,fine,rotation=0){
  const n=rough.length;
  ctx.beginPath();
  for(let i=0;i<=n;i++){
    const a=i/n*Math.PI*2+rotation;
    const j=i%n;
    const wave=1+.105*Math.sin(a*3+1.1)+.065*Math.sin(a*7-.7)+.035*Math.sin(a*13+2.4);
    const rr=r*wave*rough[j]*fine[j];
    const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.closePath();
}

export function paintSplats(ctx,splats,t,{force=false}={}){
  ctx.save();
  ctx.globalCompositeOperation='destination-out';
  ctx.fillStyle='rgba(0,0,0,1)';
  for(const sp of splats.list){
    const p=clamp((t-sp.delay)/sp.dur,0,1);
    if(p<=0)continue;
    const growth=easeInk(p),radius=sp.r*growth;
    if(radius<1)continue;

    /* Borda suave e irregular: núcleo denso + halo de difusão. */
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,.9)';
    ctx.shadowBlur=Math.max(5,Math.min(18,radius*.035));
    organicBlob(ctx,sp.x,sp.y,radius,sp.rough,sp.fine,sp.rot);
    ctx.fill();
    ctx.restore();

    /* Pequenas línguas e gotículas puxadas para fora da mancha principal. */
    for(const d of sp.drops){
      const q=clamp((p-d.delay)/Math.max(.2,1-d.delay),0,1);
      if(q<=0)continue;
      const k=easeOut(q),a=d.angle+sp.rot;
      const dist=radius*d.distance*k;
      const rr=Math.max(1,sp.r*d.radius*(.22+.78*k));
      const x=sp.x+Math.cos(a)*dist,y=sp.y+Math.sin(a)*dist;
      ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(d.stretch,1);
      ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=4;
      organicBlob(ctx,0,0,rr,d.rough,d.rough,a*.15);ctx.fill();ctx.restore();
    }
    /* Nervuras finas nas bordas dão a sensação de tinta molhada se espalhando. */
    if(p<.94){
      const tendrils=7;
      for(let k=0;k<tendrils;k++){
        const a=sp.rot+k/tendrils*Math.PI*2+.22*Math.sin(t*0.002+k);
        const reach=radius*(1.015+.035*Math.sin(t*.003+k*2));
        const x=sp.x+Math.cos(a)*reach,y=sp.y+Math.sin(a)*reach;
        ctx.save();ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=5;
        ctx.beginPath();ctx.ellipse(x,y,Math.max(1,radius*.018),Math.max(1,radius*.055),a,0,Math.PI*2);ctx.fill();ctx.restore();
      }
    }
  }
  ctx.restore();
}

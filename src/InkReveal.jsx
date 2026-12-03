import React,{useEffect,useRef} from 'react';
import p5 from 'p5';
import './ink-reveal.css';

/** Reveals the color photograph through the supplied organic ink-splatter SVG. */
export default function InkReveal({src,alt=''}){
 const host=useRef(null);
 useEffect(()=>{
  if(!host.current||!src)return;
  let instance;
  const sketch=(p)=>{
   let colorPhoto,stamp,maskLayer,started=0,spots=[],w=1,h=1,ready=false,finished=false;
   const duration=4800;
   const makeSpots=()=>{
    spots=[];
    // Distribute overlapping, differently-sized splashes across the complete image.
    const count=Math.max(18,Math.min(30,Math.round(w/42)));
    for(let i=0;i<count;i++)spots.push({x:p.random(-.025,1.025),y:p.random(-.04,1.04),delay:p.random(0,1700),duration:p.random(2300,3400),scale:p.random(.17,.31),rotation:p.random(p.TWO_PI),stretch:p.random(.72,1.28)});
   };
   const fit=()=>{
    const box=host.current?.getBoundingClientRect(); if(!box)return;
    const nw=Math.max(1,Math.round(box.width)),nh=Math.max(1,Math.round(box.height));
    if(nw===w&&nh===h&&maskLayer)return;
    w=nw;h=nh;
    p.pixelDensity(1);p.resizeCanvas(w,h);
    maskLayer=p.createGraphics(w,h);maskLayer.pixelDensity(1);
    makeSpots();
   };
   p.preload=()=>{
    colorPhoto=p.loadImage(src,()=>{},()=>{ready=false;});
    stamp=p.loadImage('/assets/ink-splatter.svg',()=>{},()=>{stamp=null;});
   };
   p.setup=()=>{
    const c=p.createCanvas(1,1);c.parent(host.current);c.addClass('ink-reveal-canvas');
    p.pixelDensity(1);fit();started=p.millis();ready=!!colorPhoto;
   };
   p.windowResized=()=>fit();
   p.draw=()=>{
    if(!colorPhoto||!maskLayer){p.clear();return;}
    if(!ready){ready=true;started=p.millis();}
    const elapsed=p.millis()-started,progress=Math.min(1,elapsed/duration);
    maskLayer.clear();
    if(stamp){
     for(const s of spots){
      const local=p.constrain((elapsed-s.delay)/s.duration,0,1);
      if(local<=0)continue;
      // Ease-out expansion gives each irregular silhouette a wet, spreading edge.
      const eased=1-Math.pow(1-local,2.2);
      const sw=w*s.scale*(.08+.92*eased),sh=sw*(104/97)*s.stretch;
      maskLayer.push();maskLayer.translate(s.x*w,s.y*h);maskLayer.rotate(s.rotation);
      maskLayer.imageMode(p.CENTER);maskLayer.image(stamp,0,0,sw,sh);maskLayer.pop();
      // Independent satellite droplets follow the main blot at different scales.
      if(local>.12){
       const amount=Math.min(1,(local-.12)*1.8);
       for(let k=0;k<5;k++){
        const a=s.rotation+k*p.TWO_PI/5+.35;
        const distance=sw*(.27+.12*k)*amount;
        const dx=s.x*w+Math.cos(a)*distance,dy=s.y*h+Math.sin(a)*distance;
        const r=Math.max(1,sw*(.012+(k%3)*.006)*amount);
        maskLayer.noStroke();maskLayer.fill(0,0,0,255);maskLayer.ellipse(dx,dy,r*1.3,r);
       }
      }
     }
    }
    // A final ink spread closes any tiny untouched gaps without a fade transition.
    if(progress>.91){
     const close=p.constrain((progress-.91)/.09,0,1);
     const edge=Math.max(w,h)*1.8*close;
     maskLayer.noStroke();maskLayer.fill(0,0,0,255);
     maskLayer.ellipse(w/2,h/2,edge,edge);
    }
    if(progress>=1&&!finished){finished=true;}
    p.clear();
    const ctx=p.drawingContext;
    ctx.save();
    const iw=colorPhoto.width,ih=colorPhoto.height,scale=Math.max(w/iw,h/ih),cropW=w/scale,cropH=h/scale,sx=(iw-cropW)/2,sy=(ih-cropH)*(window.innerWidth<=760?.4:.5);
    ctx.drawImage(colorPhoto.canvas,sx,sy,cropW,cropH,0,0,w,h);
    ctx.globalCompositeOperation='destination-in';ctx.drawImage(maskLayer.canvas,0,0,w,h);
    ctx.restore();
    if(finished)p.noLoop();
   };
  };
  instance=new p5(sketch,host.current);
  return()=>{instance?.remove();instance=null;};
 },[src]);
 return <div className="ink-reveal" ref={host} aria-label={alt} role="img"/>;
}

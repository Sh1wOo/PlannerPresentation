import React, { useEffect, useRef } from "react";
interface Props { interactive?:boolean; count?:number; connectionLines?:boolean; style?:React.CSSProperties; }
const ParticleCanvas: React.FC<Props> = ({ interactive=true, count, connectionLines=false, style }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize(); window.addEventListener("resize", resize);
    const N = count ?? (interactive ? 55 : 18);
    let mx=-1000, my=-1000;
    const pts = Array.from({length:N},()=>({ x:Math.random()*c.width, y:Math.random()*c.height, vx:(Math.random()-.5)*.32, vy:(Math.random()-.5)*.32, sz:Math.random()*2.4+.8, a:Math.random()*.35+.1 }));
    const mm=(e:MouseEvent)=>{ const r=c.getBoundingClientRect(); mx=e.clientX-r.left; my=e.clientY-r.top; };
    const ml=()=>{ mx=-1000; my=-1000; };
    if(interactive){ c.addEventListener("mousemove",mm); c.addEventListener("mouseleave",ml); }
    let raf:number;
    const draw=()=>{
      ctx.clearRect(0,0,c.width,c.height);
      pts.forEach(p=>{
        if(interactive){ const dx=p.x-mx,dy=p.y-my,d=Math.sqrt(dx*dx+dy*dy); if(d<120){ const f=(120-d)/120*2; p.vx+=(dx/d)*f*.1; p.vy+=(dy/d)*f*.1; } }
        p.vx*=.98; p.vy*=.98; p.x+=p.vx; p.y+=p.vy;
        if(p.x<0)p.x=c.width; if(p.x>c.width)p.x=0; if(p.y<0)p.y=c.height; if(p.y>c.height)p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.sz,0,Math.PI*2); ctx.fillStyle=`rgba(124,92,252,${p.a})`; ctx.fill();
      });
      if(connectionLines){
        for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
          const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
          if(d<110){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=`rgba(124,92,252,${(1-d/110)*.14})`; ctx.lineWidth=.5; ctx.stroke(); }
        }
      }
      raf=requestAnimationFrame(draw);
    };
    draw();
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener("resize",resize); if(interactive){ c.removeEventListener("mousemove",mm); c.removeEventListener("mouseleave",ml); } };
  },[interactive,count,connectionLines]);
  return <canvas ref={ref} style={{ position:"absolute",inset:0,zIndex:1,width:"100%",height:"100%",pointerEvents:interactive?"auto":"none",...style }} />;
};
export default ParticleCanvas;

import React from "react";
interface Blob { width:number; height:number; top?:string; bottom?:string; left?:string; right?:string; color:string; opacity:number; dur?:number; anim?:string; }
interface Props { blobs: Blob[]; }
const GradientMesh: React.FC<Props> = ({ blobs }) => (
  <div style={{ position:"absolute",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none" }}>
    {blobs.map((b,i) => (
      <div key={i} style={{
        position:"absolute", width:b.width, height:b.height,
        top:b.top, bottom:b.bottom, left:b.left, right:b.right,
        borderRadius:"50%", filter:"blur(88px)", background:b.color, opacity:b.opacity,
        animation:`${b.anim??(i%2===0?"float-slow":"float-drift")} ${b.dur??(11+i*4)}s ease-in-out infinite${i%2!==0?"":" reverse"}`,
      }} />
    ))}
  </div>
);
export default GradientMesh;

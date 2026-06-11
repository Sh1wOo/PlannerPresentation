import React from "react";
interface Props { current:number; total:number; onPrev:()=>void; onNext:()=>void; onGoto:(n:number)=>void; }
const btn: React.CSSProperties = { width:38,height:38,border:"none",background:"rgba(124,92,252,.12)",color:"var(--accent2)",borderRadius:"50%",fontSize:"1.2rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"background .3s,transform .2s" };
const NavControls: React.FC<Props> = ({ current,total,onPrev,onNext,onGoto }) => (
  <div style={{ position:"fixed",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",alignItems:"center",gap:14,zIndex:100,background:"rgba(124,92,252,.08)",backdropFilter:"blur(16px)",padding:"9px 22px",borderRadius:40,border:"1px solid rgba(124,92,252,.22)" }}>
    <button style={btn} onClick={onPrev}>&#8249;</button>
    <div style={{display:"flex",gap:7}}>
      {Array.from({length:total},(_,i)=>(
        <div key={i} onClick={()=>onGoto(i+1)} style={{ width:9,height:9,borderRadius:"50%",cursor:"pointer",background:i+1===current?"var(--accent1)":"rgba(124,92,252,.25)",transform:i+1===current?"scale(1.4)":"scale(1)",transition:"background .3s,transform .3s" }}/>
      ))}
    </div>
    <button style={btn} onClick={onNext}>&#8250;</button>
    <span style={{fontSize:".75rem",color:"var(--text-muted)",minWidth:38,textAlign:"center",fontFamily:"var(--font-mono)"}}>{current} / {total}</span>
  </div>
);
export default NavControls;

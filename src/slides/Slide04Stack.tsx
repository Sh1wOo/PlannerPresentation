import React from "react";
import GradientMesh from "../components/GradientMesh";
import ParticleCanvas from "../components/ParticleCanvas";
const cols=[
  {label:"Языки",c:"rgba(124,92,252,.07)",b:"rgba(124,92,252,.2)",items:[{i:"🐍",n:"Python",s:"3.11+"},{i:"🔷",n:"TypeScript",s:"7.x"}]},
  {label:"Фреймворки",c:"rgba(56,189,248,.06)",b:"rgba(56,189,248,.18)",items:[{i:"⚡",n:"FastAPI",s:"async REST"},{i:"⚛️",n:"19",s:"SPA"}]},
  {label:"Библиотеки",c:"rgba(192,132,252,.06)",b:"rgba(192,132,252,.18)",libs:["⚡ Vite","🔄 TanStack Query","🔒 bcrypt","🗝️ JWT","🏛️ SQLAlchemy"]},
  {label:"Базы данных",c:"rgba(249,115,22,.06)",b:"rgba(249,115,22,.18)",items:[{i:"🐘",n:"PostgreSQL",s:"production"},{i:"🪶",n:"SQLite",s:"development"}]},
];
const textColors=["#c8c0f0","var(--accent3)","var(--accent2)","#f97316"];
const Slide04Stack: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:450,height:450,top:"-110px",left:"-80px",color:"var(--accent1)",opacity:.12},{width:240,height:240,bottom:"-60px",right:"-40px",color:"var(--accent3)",opacity:.09}]}/>
    <ParticleCanvas interactive={false} count={18}/>
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1100,padding:"clamp(1.5rem,4vw,4rem)"}}>
      <div className="badge reveal">На чем написанно</div>
      <h2 className="font-display reveal" style={{fontSize:"clamp(2rem,4.5vw,3rem)",fontWeight:700,marginBottom:"1.6rem"}}>Технологический <em style={{color:"var(--accent2)"}}>стек</em></h2>
      <div className="reveal" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:".9rem"}}>
        {cols.map((col,i)=>(
          <div key={i} style={{background:col.c,border:`1px solid ${col.b}`,borderRadius:14,padding:"1rem",textAlign:"center"}}>
            <div style={{fontSize:".7rem",textTransform:"uppercase",letterSpacing:".12em",color:"var(--text-muted)",marginBottom:".8rem"}}>{col.label}</div>
            {col.items?col.items.map((it,j)=>(
              <div key={j} style={{marginBottom:j===0?".7rem":0,paddingBottom:j===0?".7rem":0,borderBottom:j===0?`1px solid ${col.b}`:"none"}}>
                <div style={{fontSize:j===0?"2.6rem":"2.2rem",marginBottom:".3rem"}}>{it.i}</div>
                <div style={{fontWeight:700,fontSize:".88rem",color:textColors[i]}}>{it.n}</div>
                <div style={{fontSize:".7rem",color:"var(--text-muted)"}}>{it.s}</div>
              </div>
            )):col.libs?.map((lib,j)=>(
              <div key={j} style={{background:"rgba(124,92,252,.12)",borderRadius:8,padding:".3rem .7rem",fontSize:".76rem",fontWeight:600,marginBottom:".4rem"}}>{lib}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default Slide04Stack;

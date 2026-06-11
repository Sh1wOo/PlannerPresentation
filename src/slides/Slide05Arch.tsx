import React from "react";
import GradientMesh from "../components/GradientMesh";
const flows=[
  {label:"Регистрация",steps:["👤 Пользователь","🌐 Сайт (React)","📝 /register","⚡ FastAPI","🗄️ DB"],cs:["default","default","var(--accent2)","var(--accent3)","#f97316"]},
  {label:"Авторизация",steps:["👤 Пользователь","🌐 Сайт (React)","🔑 /login","JWT Token","✅ Сессия"],cs:["default","default","var(--accent2)","var(--accent3)","#4ade80"]},
  {label:"Задачи",steps:["👤 Пользователь","🌐 React UI","TanStack Query","/tasks CRUD","🗄️ DB"],cs:["default","default","var(--accent2)","var(--accent3)","#f97316"]},
];
const Slide05Arch: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:360,height:360,top:"-80px",right:"-80px",color:"var(--accent1)",opacity:.1},{width:240,height:240,bottom:"-50px",left:"-40px",color:"var(--accent2)",opacity:.08}]}/>
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1100,padding:"clamp(1.5rem,4vw,4rem)"}}>
      <div className="badge reveal" style={{borderColor:"rgba(56,189,248,.28)",color:"var(--accent3)"}}>Архитектура приложения</div>
      <h2 className="font-display reveal" style={{fontSize:"clamp(2rem,4vw,2.8rem)",fontWeight:700,marginBottom:"1.4rem"}}>Схема <em style={{color:"var(--accent3)"}}>работы</em></h2>
      <div className="reveal" style={{display:"flex",flexDirection:"column",gap:".9rem"}}>
        {flows.map((flow,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:".7rem",flexWrap:"wrap"}}>
            <div style={{fontSize:".7rem",textTransform:"uppercase",letterSpacing:".1em",color:"var(--text-muted)",width:85,flexShrink:0}}>{flow.label}</div>
            {flow.steps.map((step,j)=>(
              <React.Fragment key={j}>
                <div className="arch-box" style={{color:flow.cs[j]!=="default"?flow.cs[j]:undefined,borderColor:flow.cs[j]!=="default"?`${flow.cs[j]}66`:undefined}}>{step}</div>
                {j<flow.steps.length-1&&<span style={{color:"var(--accent1)",fontSize:"1.3rem"}}>→</span>}
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
      <div className="reveal" style={{marginTop:"1.2rem",display:"flex",gap:"1.2rem",flexWrap:"wrap"}}>
        {[["var(--accent1)","Frontend"],["var(--accent3)","Backend (FastAPI)"],["#f97316","Data (PostgreSQL)"]].map(([c,l],i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:".4rem",fontSize:".72rem",color:"var(--text-muted)"}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:c as string}}/>{l}
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default Slide05Arch;

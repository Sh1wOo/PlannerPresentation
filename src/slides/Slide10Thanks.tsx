import React from "react";
import GradientMesh from "../components/GradientMesh";
import ParticleCanvas from "../components/ParticleCanvas";
const Slide10Thanks: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:560,height:560,top:"-130px",right:"-110px",color:"var(--accent1)",opacity:.18},{width:380,height:380,bottom:"-90px",left:"-70px",color:"var(--accent2)",opacity:.14},{width:220,height:220,top:"35%",left:"18%",color:"var(--accent3)",opacity:.1}]}/>
    <ParticleCanvas interactive count={55} connectionLines/>
    <div style={{position:"relative",zIndex:2,padding:"2rem"}}>
      <div className="reveal" style={{fontSize:"5rem",animation:"float 3.5s ease-in-out infinite",marginBottom:"1rem",display:"block"}}>🙌</div>
      <h1 className="font-display gradient-text glow-pulse reveal" style={{fontSize:"clamp(2.8rem,6vw,5rem)",fontWeight:900,letterSpacing:"-.03em",marginBottom:".7rem"}}>Спасибо за внимание!</h1>
      <p className="reveal" style={{fontSize:"clamp(1rem,2vw,1.5rem)",letterSpacing:".25em",textTransform:"uppercase",color:"var(--text-muted)",marginBottom:"2rem"}}>Вопросы?</p>
      <div className="reveal" style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
        {[["var(--accent1)","⚡","FastAPI + React"],["var(--accent3)","🔷","TypeScript"],["#f97316","🐘","PostgreSQL"]].map(([color,icon,label],i)=>(
          <div key={i} style={{background:"rgba(124,92,252,.1)",border:"1px solid rgba(124,92,252,.25)",borderRadius:12,padding:".6rem 1.2rem",fontSize:".8rem",color:"#c8c0f0"}}>
            <span style={{color:color as string}}>{icon}</span> {label}
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default Slide10Thanks;

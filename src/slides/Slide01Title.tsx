import React from "react";
import GradientMesh from "../components/GradientMesh";
import ParticleCanvas from "../components/ParticleCanvas";
import logo from '../assets/logo.png';
const Slide01Title: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:520,height:520,top:"-120px",right:"-80px",color:"var(--accent1)",opacity:.18},{width:340,height:340,bottom:"-80px",left:"-60px",color:"var(--accent2)",opacity:.14},{width:200,height:200,top:"38%",left:"12%",color:"var(--accent3)",opacity:.1}]}/>
    <ParticleCanvas interactive count={55} connectionLines/>
    <div style={{position:"relative",zIndex:2,padding:"2rem"}}>
      {/* <div className="reveal" style={{fontSize:"5.5rem",marginBottom:"1rem",animation:"float 3.5s ease-in-out infinite",display:"block"}}>📅</div> */}
      <img src={logo} width={120} height={120} style={{borderRadius: '20px'}}/>
      <h1 className="font-display gradient-text reveal" style={{fontSize:"clamp(3.2rem,7.5vw,6rem)",fontWeight:900,letterSpacing:"-.03em",marginBottom:".6rem"}}>Planner</h1>
      <p className="reveal" style={{fontSize:"clamp(.85rem,1.6vw,1.2rem)",letterSpacing:".35em",textTransform:"uppercase",color:"var(--text-muted)",marginBottom:"2.2rem"}}>Веб-приложение для планирования задач</p>
      <div className="reveal" style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
        <span className="tech-pill"><span style={{color:"var(--accent2)"}}>●</span> Python + FastAPI</span>
        <span className="tech-pill"><span style={{color:"var(--accent3)"}}>●</span> React + TypeScript</span>
        <span className="tech-pill"><span style={{color:"var(--accent1)"}}>●</span> PostgreSQL</span>
      </div>
    </div>
  </div>
);
export default Slide01Title;

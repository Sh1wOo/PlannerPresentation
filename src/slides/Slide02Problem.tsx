import React from "react";
import GradientMesh from "../components/GradientMesh";
const cards=[{icon:"😩",color:"var(--accent2)",text:"Задачи в мессенджерах, заметках, блокнотах. 73% людей теряют до 2 часов в день.",title:"Хаос задач"},{icon:"😵",color:"var(--accent3)",text:"Без системы приоритетов 88% людей откладывают важные дела (University of Calgary, 2023).",title:"Прокрастинация"},{icon:"📉",color:"var(--accent2)",text:"Notion / Jira — мощные, но 3–5 часов онбординга для нового пользователя.",title:"Аналоги перегружены"},{icon:"🎯",color:"#f97316",text:"Простой, быстрый и интуитивный. Онбординг за 30 секунд.",title:"Решение — Planner"}];
const Slide02Problem: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:380,height:380,top:"-90px",left:"-70px",color:"var(--accent1)",opacity:.1},{width:260,height:260,bottom:"-50px",right:"-50px",color:"var(--accent2)",opacity:.08}]}/>
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1100,padding:"clamp(1.5rem,4vw,4rem)"}}>
      <div className="badge reveal">Проблема</div>
      <h2 className="font-display reveal" style={{fontSize:"clamp(2rem,4.5vw,3.2rem)",fontWeight:700,marginBottom:".4rem"}}>Актуальность <em style={{background:"linear-gradient(90deg,var(--accent2),var(--accent3))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>и проблема</em></h2>
      <p className="reveal" style={{color:"var(--text-muted)",marginBottom:"1.6rem",fontSize:".9rem"}}>Почему мир нуждается в ещё одном планировщике?</p>
      <div className="reveal" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.1rem"}}>
        {cards.map((c,i)=>(
          <div key={i} className="glass-card" style={{padding:"1.2rem"}}>
            <div style={{fontSize:"2rem",marginBottom:".5rem"}}>{c.icon}</div>
            <h4 style={{fontSize:".9rem",fontWeight:700,color:c.color,marginBottom:".4rem"}}>{c.title}</h4>
            <p style={{fontSize:".78rem",color:"var(--text-muted)",lineHeight:1.6}}>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default Slide02Problem;

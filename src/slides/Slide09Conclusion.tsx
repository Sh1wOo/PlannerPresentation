import React from "react";
import GradientMesh from "../components/GradientMesh";
import ParticleCanvas from "../components/ParticleCanvas";
const cards=[
  {i:"🏆",c:"#4ade80",bc:"rgba(74,222,128,.22)",bg:"rgba(74,222,128,.07)",title:"Цель достигнута",text:"Fullstack-приложение с JWT-авторизацией, CRUD-задачами, фильтрацией — работает!"},
  {i:"📚",c:"var(--accent2)",bc:"rgba(124,92,252,.22)",bg:"rgba(124,92,252,.07)",title:"Чему научились",items:["React + FastAPI интеграция","JWT авторизация с нуля","TanStack Query & кэширование","SQLAlchemy ORM + миграции","Vite сборка и деплой"]},
  {i:"🚀",c:"var(--accent3)",bc:"rgba(56,189,248,.2)",bg:"rgba(56,189,248,.06)",title:"Перспективы",items:["Красивый дизайн (v2)","Telegram-бот уведомления","3 языка","Коллаборативные задачи","Мобильное приложение"]},
];
const Slide09Conclusion: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:440,height:440,top:"-100px",right:"-90px",color:"var(--accent2)",opacity:.13},{width:260,height:260,bottom:"-60px",left:"-50px",color:"var(--accent1)",opacity:.1}]}/>
    <ParticleCanvas interactive={false} count={18}/>
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1100,padding:"clamp(1.5rem,4vw,4rem)"}}>
      <div className="badge reveal" style={{borderColor:"rgba(74,222,128,.28)",color:"#4ade80"}}>Итоги</div>
      <h2 className="font-display reveal" style={{fontSize:"clamp(1.9rem,4vw,2.8rem)",fontWeight:700,marginBottom:"1.2rem"}}>Выводы</h2>
      <div className="reveal" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"1rem"}}>
        {cards.map((c,i)=>(
          <div key={i} className="glass-card" style={{background:c.bg,borderColor:c.bc,padding:"1.1rem"}}>
            <div style={{fontSize:"2rem",marginBottom:".5rem"}}>{c.i}</div>
            <h4 style={{fontSize:".85rem",fontWeight:700,color:c.c,marginBottom:".5rem"}}>{c.title}</h4>
            {c.text?<p style={{fontSize:".75rem",color:"var(--text-muted)",lineHeight:1.6}}>{c.text}</p>
              :<ul style={{fontSize:".73rem",color:"var(--text-muted)",lineHeight:1.7,listStyle:"none",padding:0,margin:0}}>{c.items!.map((it,j)=><li key={j}>✦ {it}</li>)}</ul>}
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default Slide09Conclusion;

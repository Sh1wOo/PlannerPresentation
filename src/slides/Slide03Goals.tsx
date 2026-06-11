import React from "react";
import GradientMesh from "../components/GradientMesh";
const tasks=[{t:"Проектирование",s:"Структура БД, API-схема, UI-макеты"},{t:"Backend (FastAPI)",s:"REST API, JWT-авторизация, эндпоинты задач"},{t:"База данных",s:"PostgreSQL + SQLite, миграции"},{t:"Frontend (React)",s:"Интерфейс + TanStack Query"},{t:"Тестирование и деплой",s:"Сборка, настройка окружения, запуск"}];
const Slide03Goals: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:400,height:400,top:"-100px",right:"-100px",color:"var(--accent2)",opacity:.11},{width:220,height:220,bottom:"-60px",left:"-40px",color:"var(--accent3)",opacity:.08}]}/>
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1100,padding:"clamp(1.5rem,4vw,4rem)"}}>
      <div className="badge reveal" style={{borderColor:"rgba(56,189,248,.28)",color:"var(--accent3)"}}>Цели и задачи</div>
      <h2 className="font-display reveal" style={{fontSize:"clamp(1.9rem,4vw,3rem)",fontWeight:700,marginBottom:"1.4rem"}}>Что мы <em>хотим достичь</em></h2>
      <div className="reveal" style={{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"1.4rem",alignItems:"start"}}>
        <div>
          <div style={{background:"linear-gradient(135deg,rgba(124,92,252,.15),rgba(56,189,248,.08))",border:"1px solid rgba(124,92,252,.25)",borderRadius:14,padding:"1.3rem",marginBottom:"1rem"}}>
            <h4 style={{color:"var(--accent2)",fontSize:".85rem",textTransform:"uppercase",letterSpacing:".1em",marginBottom:".7rem"}}>🎯 Цель проекта</h4>
            <p style={{fontSize:".83rem",color:"#c8c0f0",lineHeight:1.7}}>Разработать <strong style={{color:"#fff"}}>веб-приложение</strong>, которое позволяет пользователям <strong style={{color:"var(--accent2)"}}>создавать, организовывать и отслеживать задачи</strong> с системой приоритетов, дедлайнов и фильтрации.</p>
          </div>
          <div style={{background:"rgba(56,189,248,.06)",border:"1px solid rgba(56,189,248,.2)",borderRadius:12,padding:"1rem"}}>
            <h4 style={{color:"var(--accent3)",fontSize:".8rem",textTransform:"uppercase",letterSpacing:".1em",marginBottom:".6rem"}}>📊 Результат</h4>
            <p style={{fontSize:".78rem",color:"var(--text-muted)",lineHeight:1.6}}>Готовое fullstack-приложение с REST API, авторизацией, CRUD и развёртыванием.</p>
          </div>
        </div>
        <div>
          <h4 style={{fontSize:".8rem",textTransform:"uppercase",letterSpacing:".12em",color:"var(--text-muted)",marginBottom:".8rem"}}>Задачи</h4>
          {tasks.map((t,i)=>(
            <div key={i} className="check-item">
              <div style={{width:22,height:22,borderRadius:6,background:"rgba(124,92,252,.18)",border:"1px solid rgba(124,92,252,.35)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:"var(--accent2)",fontSize:".75rem",marginTop:2}}>✓</div>
              <div><strong style={{fontSize:".82rem"}}>{t.t}</strong><br/><span style={{fontSize:".75rem",color:"var(--text-muted)"}}>{t.s}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
export default Slide03Goals;

import React from "react";
import GradientMesh from "../components/GradientMesh";
const D: React.FC<{c:string}> = ({c}) => <div style={{width:9,height:9,borderRadius:"50%",background:c}}/>;
const clr: Record<string,string> = {dim:"#3d3568",cmd:"#e2d9ff",ok:"#4ade80"};
const be=[{t:"dim",v:"# Активация venv"},{t:"cmd",v:"$ python -m venv venv"},{t:"cmd",v:"$ source venv/bin/activate"},{t:"dim",v:"# Зависимости"},{t:"cmd",v:"$ pip install -r requirements.txt"},{t:"ok",v:"✓ Successfully installed 24 packages"},{t:"dim",v:"# Запуск"},{t:"cmd",v:"$ uvicorn app.main:app --reload"},{t:"ok",v:"INFO: Uvicorn on http://127.0.0.1:8000 ✓"}];
const fe=[{t:"dim",v:"# Установка зависимостей"},{t:"cmd",v:"$ bun install"},{t:"ok",v:"✓ 142 packages [1.24s]"},{t:"dim",v:"# Сборка production"},{t:"cmd",v:"$ bun run build"},{t:"ok",v:"✓ dist/ built in 0.89s (342 kB)"},{t:"dim",v:"# Предпросмотр"},{t:"cmd",v:"$ bun run preview"},{t:"ok",v:"➜ Local: http://localhost:4173 ✓"}];
const Term: React.FC<{label:string,lines:{t:string,v:string}[]}> = ({label,lines}) => (
  <div>
    <h4 style={{fontSize:".8rem",textTransform:"uppercase",letterSpacing:".12em",color:"var(--text-muted)",marginBottom:".7rem"}}>{label}</h4>
    <div className="terminal">
      <div style={{background:"#161626",padding:".55rem 1rem",display:"flex",alignItems:"center",gap:6,borderBottom:"1px solid rgba(124,92,252,.15)"}}>
        <D c="#ff5f57"/><D c="#ffbd2e"/><D c="#28c840"/>
        <span style={{fontSize:".65rem",color:"var(--text-muted)",marginLeft:5,fontFamily:"var(--font-mono)"}}>bash</span>
      </div>
      <div style={{padding:"1rem 1.4rem"}}>
        {lines.map((l,i)=><div key={i} style={{color:clr[l.t]}}>{l.v}</div>)}
      </div>
    </div>
  </div>
);
const Slide08Launch: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:400,height:400,top:"-100px",left:"-80px",color:"var(--accent1)",opacity:.11},{width:220,height:220,bottom:"-55px",right:"-45px",color:"var(--accent2)",opacity:.08}]}/>
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1100,padding:"clamp(1.5rem,4vw,4rem)"}}>
      <div className="badge reveal" style={{borderColor:"rgba(74,222,128,.28)",color:"#4ade80"}}>Запуск</div>
      <h2 className="font-display reveal" style={{fontSize:"clamp(1.9rem,4vw,2.8rem)",fontWeight:700,marginBottom:"1.2rem"}}>Запуск <em style={{color:"#4ade80"}}>проекта</em></h2>
      <div className="reveal" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.1rem"}}>
        <Term label="🐍 Backend" lines={be}/><Term label="⚡ Frontend" lines={fe}/>
      </div>
    </div>
  </div>
);
export default Slide08Launch;

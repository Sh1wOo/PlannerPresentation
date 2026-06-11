import React from "react";
import GradientMesh from "../components/GradientMesh";
const D: React.FC<{c:string}> = ({c}) => <div style={{width:10,height:10,borderRadius:"50%",background:c,display:"inline-block",marginRight:5}}/>;
const kw = (s:string) => <span style={{color:"#c084fc"}}>{s}</span>;
const fn = (s:string) => <span style={{color:"#7c5cfc"}}>{s}</span>;
const str = (s:string) => <span style={{color:"#38bdf8"}}>{s}</span>;
const num = (s:string) => <span style={{color:"#f97316"}}>{s}</span>;
const Slide07Code: React.FC = () => (
  <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
    <GradientMesh blobs={[{width:380,height:380,top:"-80px",right:"-80px",color:"var(--accent1)",opacity:.12},{width:200,height:200,bottom:"-40px",left:"-40px",color:"var(--accent3)",opacity:.08}]}/>
    <div style={{position:"absolute",top:"30%",left:0,width:"100%",height:2,background:"linear-gradient(to right,transparent,rgba(124,92,252,.3),transparent)",animation:"scanline 5s linear infinite",zIndex:3,pointerEvents:"none"}}/>
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1100,padding:"clamp(1.5rem,4vw,4rem)"}}>
      <div className="badge reveal">Код, которым горжусь</div>
      <div className="reveal" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.1rem",alignItems:"start"}}>
        <div>
          <h3 style={{fontSize:".9rem",fontWeight:700,color:"var(--accent2)",marginBottom:".6rem"}}>TanStack Query Hooks</h3>
          <div className="code-block">
            <div style={{marginBottom:".7rem"}}><D c="#ff5f57"/><D c="#ffbd2e"/><D c="#28c840"/><span style={{fontSize:".65rem",color:"#4a4570",marginLeft:4}}>useTasks.ts</span></div>
            {kw("export")}{kw(" const ")}{num("TASKS_KEY")}{" = ["}{str("'tasks'")}{"]"}<br/>
            <br/>
            {kw("export function ")}{fn("useTasks")}{"(params?) {"}<br/>
            {"  "}{kw("return ")}{fn("useQuery")}{"({"}<br/>
            {"    queryKey: [..."}{num("TASKS_KEY")}{", params],"}<br/>
            {"    queryFn: () => tasksApi."}{fn("getAll")}{"(params),"}<br/>
            {"  })"}<br/>{"}"}<br/><br/>
            {kw("export function ")}{fn("useCreateTask")}{"() {"}<br/>
            {"  "}{kw("const ")}{"qc = "}{fn("useQueryClient")}{"()"}<br/>
            {"  "}{kw("return ")}{fn("useMutation")}{"({"}<br/>
            {"    mutationFn: (data: TaskCreate) =>"}<br/>
            {"      tasksApi."}{fn("create")}{"(data),"}<br/>
            {"    onSuccess: () => qc."}{fn("invalidateQueries")}{"("}<br/>
            {"      { queryKey: "}{num("TASKS_KEY")}{" }),"}<br/>
            {"  })"}<br/>{"}"}
          </div>
          <p style={{fontSize:".72rem",color:"var(--text-muted)",marginTop:".5rem",lineHeight:1.5}}>Централизованные хуки с автоинвалидацией кэша. <span style={{color:"var(--accent2)"}}>Реактивный UI без ручного state.</span></p>
        </div>
        <div>
          <h3 style={{fontSize:".9rem",fontWeight:700,color:"var(--accent3)",marginBottom:".6rem"}}>FastAPI Авторизация</h3>
          <div className="code-block">
            <div style={{marginBottom:".7rem"}}><D c="#ff5f57"/><D c="#ffbd2e"/><D c="#28c840"/><span style={{fontSize:".65rem",color:"#4a4570",marginLeft:4}}>auth.py</span></div>
            {kw("@router")}{".post("}{str('"/login"')}{")"}<br/>
            {kw("async def ")}{fn("login")}{"("}<br/>
            {"    data: UserLogin, db: Session"}<br/>
            {"):"}<br/>
            {"  user = db."}{fn("query")}{"(User)."}{fn("filter")}{"("}<br/>
            {"    User.email == data.email"}<br/>
            {"  )."}{fn("first")}{"()"}<br/>
            {"  "}{kw("if not ")}{"user "}{kw("or not ")}{fn("verify_pw")}{"("}<br/>
            {"    data.password, user.hashed_pw"}<br/>
            {"  ):"}<br/>
            {"    "}{kw("raise ")}{"HTTPException("}<br/>
            {"      status_code="}{num("401")}{","}<br/>
            {"      detail="}{str('"Invalid credentials"')}<br/>
            {"    )"}<br/>
            {"  token = "}{fn("create_jwt")}{'({"sub": user.id})'}<br/>
            {"  "}{kw("return ")}{'{"access_token": token}'}
          </div>
          <p style={{fontSize:".72rem",color:"var(--text-muted)",marginTop:".5rem",lineHeight:1.5}}>bcrypt + JWT за <span style={{color:"var(--accent3)"}}>~12 строк.</span> Typed Pydantic + async-ready.</p>
        </div>
      </div>
    </div>
  </div>
);
export default Slide07Code;

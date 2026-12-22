import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eraser, RotateCcw, Save, Pencil } from "lucide-react";
import api from "../api";

const moods = [["Happy","😊"],["Calm","😌"],["Loved","🥰"],["Sad","😔"],["Anxious","😟"],["Angry","😤"],["Tired","😴"],["Excited","🤩"]];
const colors = ["#f5a6b8","#f6c66d","#a8c9e8","#b9d9bd","#c7b4e8","#f3b18c","#9bd6d0","#e9a6dc"];
export default function CreateMood() {
  const canvasRef = useRef(null), drawing = useRef(false);
  const [mood,setMood] = useState("Happy"), [note,setNote] = useState(""), [color,setColor] = useState(colors[0]), [tool,setTool] = useState("pen"), [error,setError] = useState(""), [busy,setBusy] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const canvas = canvasRef.current, ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fffdfb"; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
  }, []);
  const point = e => { const r=canvasRef.current.getBoundingClientRect(); return {x:(e.clientX-r.left)*canvasRef.current.width/r.width,y:(e.clientY-r.top)*canvasRef.current.height/r.height}; };
  const start = e => { drawing.current=true; const p=point(e),ctx=canvasRef.current.getContext("2d"); ctx.beginPath();ctx.moveTo(p.x,p.y);canvasRef.current.setPointerCapture(e.pointerId); };
  const draw = e => { if(!drawing.current)return; const p=point(e),ctx=canvasRef.current.getContext("2d");ctx.strokeStyle=tool==="eraser"?"#fffdfb":color;ctx.lineWidth=tool==="eraser"?24:5;ctx.lineTo(p.x,p.y);ctx.stroke(); };
  const stop = () => { drawing.current=false; };
  const clear = () => { const c=canvasRef.current,ctx=c.getContext("2d");ctx.fillStyle="#fffdfb";ctx.fillRect(0,0,c.width,c.height); };
  const save = async e => { e.preventDefault();setBusy(true);setError("");try{const artwork=canvasRef.current.toDataURL("image/jpeg",0.72);await api.post("/moods",{mood,note,color,artwork});navigate("/gallery");}catch(err){setError(err.response?.data?.message || "Could not save your entry.");}finally{setBusy(false);} };
  return <div className="create-page"><div className="page-intro"><p className="eyebrow">A MOMENT FOR YOU</p><h1>How are you feeling?</h1><p className="muted">No right or wrong answer. Just check in with yourself.</p></div>
    <form onSubmit={save} className="create-layout"><section className="panel mood-panel"><h3>01 <span>Choose your mood</span></h3><div className="mood-options">{moods.map(([name,icon])=><button type="button" key={name} onClick={()=>setMood(name)} className={`mood-choice ${mood===name?"selected":""}`}><span>{icon}</span>{name}</button>)}</div><label className="field-label" htmlFor="note">02 &nbsp; Write a little note</label><textarea id="note" value={note} onChange={e=>setNote(e.target.value)} placeholder="What made today feel this way? Write anything on your mind…" rows="5"/><div className="color-picker"><b>Pick a color for this moment</b><div>{colors.map(c=><button type="button" key={c} aria-label={`Choose ${c}`} onClick={()=>setColor(c)} className={color===c?"color-dot chosen":"color-dot"} style={{background:c}}/>)}</div></div></section>
    <section className="panel canvas-panel"><div className="canvas-title"><h3>03 <span>Your little canvas</span></h3><span className="canvas-hint">Draw what words can't say.</span></div><div className="canvas-tools"><button type="button" className={tool==="pen"?"tool active":"tool"} onClick={()=>setTool("pen")}><Pencil size={15}/> Pen</button><button type="button" className={tool==="eraser"?"tool active":"tool"} onClick={()=>setTool("eraser")}><Eraser size={15}/> Eraser</button><button type="button" className="tool" onClick={clear}><RotateCcw size={15}/> Clear</button></div><canvas ref={canvasRef} width="650" height="440" onPointerDown={start} onPointerMove={draw} onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop}/><p className="canvas-hint">Use your mouse or finger to create your artwork.</p><button disabled={busy} className="primary-btn full"><Save size={17}/>{busy?"Saving…":"Save this moment"}</button>{error&&<p className="error">{error}</p>}</section></form>
  </div>;
}

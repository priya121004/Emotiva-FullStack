import React, { useEffect, useMemo, useState } from "react";
import api from "../api";
const faces={Happy:"😊",Calm:"😌",Loved:"🥰",Sad:"😔",Anxious:"😟",Angry:"😤",Tired:"😴",Excited:"🤩"};
export default function Insights(){
 const [items,setItems]=useState([]);
 useEffect(()=>{api.get("/moods").then(r=>setItems(r.data.moods)).catch(()=>{})},[]);
 const counts=useMemo(()=>items.reduce((a,x)=>(a[x.mood]=(a[x.mood]||0)+1,a),{}),[items]);
 const sorted=Object.entries(counts).sort((a,b)=>b[1]-a[1]),max=Math.max(1,...sorted.map(x=>x[1]));
 const recent=items.filter(x=>Date.now()-new Date(x.createdAt).getTime()<=30*86400000);
 return <div><div className="page-intro"><p className="eyebrow">GENTLE REFLECTION</p><h1>Your mood insights</h1><p className="muted">Patterns to notice, not numbers to judge.</p></div><div className="stat-grid insight-stats"><div className="stat-card"><small>All-time check-ins</small><strong>{items.length}</strong><span className="stat-foot">Your moments saved</span></div><div className="stat-card"><small>Last 30 days</small><strong>{recent.length}</strong><span className="stat-foot">Recent check-ins</span></div><div className="stat-card"><small>Different moods</small><strong>{sorted.length}</strong><span className="stat-foot">Colors in your story</span></div></div><section className="panel chart-panel"><h2>Your mood mix</h2><p className="muted">A look at the moods you've recorded.</p>{sorted.length?sorted.map(([name,count])=><div className="bar-row" key={name}><span>{faces[name]} {name}</span><div className="bar-track"><i style={{width:`${count/max*100}%`}}/></div><b>{count}</b></div>):<div className="empty-inline">Save a few moods to see your insights here.</div>}</section></div>
}

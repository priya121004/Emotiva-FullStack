import React, { useEffect, useState } from "react";
import api from "../api";
const faces={Happy:"😊",Calm:"😌",Loved:"🥰",Sad:"😔",Anxious:"😟",Angry:"😤",Tired:"😴",Excited:"🤩"};
export default function Calendar(){
 const [items,setItems]=useState([]),[month,setMonth]=useState(new Date());
 useEffect(()=>{api.get("/moods").then(r=>setItems(r.data.moods)).catch(()=>{})},[]);
 const year=month.getFullYear(),m=month.getMonth(),first=new Date(year,m,1).getDay(),days=new Date(year,m+1,0).getDate();
 const byDay={};items.forEach(x=>{const d=new Date(x.createdAt);if(d.getFullYear()===year&&d.getMonth()===m)byDay[d.getDate()]=x});
 return <div><div className="page-intro"><p className="eyebrow">YOUR MONTH IN COLORS</p><h1>Mood calendar</h1><p className="muted">Every day is part of your story.</p></div><section className="panel calendar-panel"><div className="calendar-head"><button className="secondary-btn" onClick={()=>setMonth(new Date(year,m-1,1))}>← Previous</button><h2>{month.toLocaleDateString(undefined,{month:"long",year:"numeric"})}</h2><button className="secondary-btn" onClick={()=>setMonth(new Date(year,m+1,1))}>Next →</button></div><div className="calendar-grid">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(x=><b className="weekday" key={x}>{x}</b>)}{Array.from({length:first},(_,i)=><div key={`blank${i}`} className="calendar-day blank"/>)}{Array.from({length:days},(_,i)=>{const day=i+1,item=byDay[day];return <div key={day} className={`calendar-day ${item?"has-mood":""}`} style={item?{background:item.color}:undefined}><span>{day}</span>{item&&<strong title={item.mood}>{faces[item.mood]}</strong>}</div>})}</div><p className="calendar-legend">Colored days show a saved mood entry. Hover over an emoji to see its mood.</p></section></div>
}

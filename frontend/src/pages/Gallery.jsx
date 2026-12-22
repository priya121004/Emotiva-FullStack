import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import api from "../api";
const faces={Happy:"😊",Calm:"😌",Loved:"🥰",Sad:"😔",Anxious:"😟",Angry:"😤",Tired:"😴",Excited:"🤩"};
export default function Gallery(){
 const [items,setItems]=useState([]),[error,setError]=useState("");
 const load=()=>api.get("/moods").then(r=>setItems(r.data.moods)).catch(()=>setError("Could not load gallery."));
 useEffect(()=>{load()},[]);
 const remove=async id=>{if(!window.confirm("Delete this diary moment?"))return;try{await api.delete(`/moods/${id}`);setItems(old=>old.filter(x=>x._id!==id))}catch{setError("Could not delete this entry.")}};
 return <div><div className="page-intro"><p className="eyebrow">YOUR CREATIVE CORNER</p><h1>Your gallery</h1><p className="muted">A collection of feelings, colors and little moments.</p></div>{error&&<p className="error">{error}</p>}
 {items.length?<div className="gallery-grid">{items.map(m=><article className="gallery-card" key={m._id}><div className="gallery-art" style={{background:m.color}}>{m.artwork?<img src={m.artwork} alt={`${m.mood} artwork`}/>:<span>{faces[m.mood]}</span>}</div><div className="gallery-meta"><div><b>{faces[m.mood]} {m.mood}</b><small>{new Date(m.createdAt).toLocaleDateString()}</small></div><button className="icon-btn" title="Delete entry" onClick={()=>remove(m._id)}><Trash2 size={17}/></button></div>{m.note&&<p className="gallery-note">{m.note}</p>}</article>)}</div>:<div className="empty-state"><span>🎨</span><h3>Your gallery is waiting</h3><p>Your saved mood artwork will appear here.</p></div>}</div>
}

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Heart, Sparkles, Palette } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const emoji = { Happy:"😊", Calm:"😌", Loved:"🥰", Sad:"😔", Anxious:"😟", Angry:"😤", Tired:"😴", Excited:"🤩" };
export default function Dashboard() {
  const { user } = useAuth();
  const [moods, setMoods] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { api.get("/moods").then(r => setMoods(r.data.moods)).catch(() => setError("Could not load your entries.")); }, []);
  const recent = moods.slice(0, 3);
  return <div>
    <section className="welcome-banner"><div><p className="eyebrow">YOUR DAILY PAUSE</p><h1>Hello, {user?.name?.split(" ")[0]} <span>✿</span></h1><p>Whatever today feels like, there's space for it here.</p><Link className="primary-btn" to="/create"><Palette size={17}/> Capture today's mood</Link></div><div className="banner-art"><div className="blob blob-a"/><div className="blob blob-b"/><div className="blob blob-c"/><span>✳</span></div></section>
    <div className="section-heading"><div><p className="eyebrow">YOUR JOURNEY</p><h2>A little look back</h2></div><Link to="/insights" className="text-link">See insights <ArrowUpRight size={16}/></Link></div>
    <div className="stat-grid"><div className="stat-card"><span className="stat-icon pink"><Heart/></span><small>Moments recorded</small><strong>{moods.length}</strong><span className="stat-foot">Every entry matters</span></div><div className="stat-card"><span className="stat-icon yellow"><Sparkles/></span><small>Latest mood</small><strong>{moods[0] ? `${emoji[moods[0].mood] || "🌈"} ${moods[0].mood}` : "—"}</strong><span className="stat-foot">Your most recent check-in</span></div><div className="stat-card"><span className="stat-icon purple"><Palette/></span><small>Creative moments</small><strong>{moods.filter(m => m.artwork).length}</strong><span className="stat-foot">Artworks saved</span></div></div>
    <div className="section-heading recent-heading"><div><p className="eyebrow">FROM YOUR DIARY</p><h2>Recent moments</h2></div><Link to="/gallery" className="text-link">Open gallery <ArrowUpRight size={16}/></Link></div>
    {error && <p className="error">{error}</p>}
    {recent.length ? <div className="recent-grid">{recent.map(m => <article className="moment-card" key={m._id}><div className="moment-color" style={{background:m.color}}>{m.artwork ? <img src={m.artwork} alt="Saved artwork"/> : <span>{emoji[m.mood] || "🌈"}</span>}</div><div className="moment-info"><b>{emoji[m.mood]} {m.mood}</b><small>{new Date(m.createdAt).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}</small>{m.note && <p>{m.note}</p>}</div></article>)}</div> : <div className="empty-state"><span>🌷</span><h3>Your story starts here</h3><p>Save your first mood and make this space yours.</p><Link to="/create" className="primary-btn">Create your first entry</Link></div>}
  </div>;
}

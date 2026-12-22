import React from "react";
import { useAuth } from "../context/AuthContext";
export default function Profile(){
 const {user,logout}=useAuth();
 return <div><div className="page-intro"><p className="eyebrow">YOUR LITTLE CORNER</p><h1>Your profile</h1><p className="muted">The person behind all these colors.</p></div><section className="panel profile-card"><div className="profile-avatar">{user?.name?.[0]?.toUpperCase()}</div><h2>{user?.name}</h2><p className="muted">{user?.email}</p><div className="profile-divider"/><div className="profile-detail"><span>Display name</span><b>{user?.name}</b></div><div className="profile-detail"><span>Email address</span><b>{user?.email}</b></div><p className="profile-tip">✿ Keep showing up for yourself, one little moment at a time.</p><button className="secondary-btn" onClick={logout}>Sign out</button></section></div>
}

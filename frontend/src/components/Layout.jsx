import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, Palette, Images, CalendarDays, ChartNoAxesCombined, UserRound, LogOut, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  ["/", "Home", Home], ["/create", "Create mood", Palette], ["/gallery", "Gallery", Images],
  ["/calendar", "Calendar", CalendarDays], ["/insights", "Insights", ChartNoAxesCombined], ["/profile", "Profile", UserRound]
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = () => { logout(); navigate("/login"); };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><Sparkles size={20}/></span><span>Emotiva<small>your colorful little world</small></span></div>
      <div className="side-label">YOUR SPACE</div>
      <nav>{links.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === "/"} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="user-mini"><div className="avatar">{user?.name?.[0]?.toUpperCase() || "H"}</div><div><b>{user?.name}</b><small>Personal journal</small></div></div><button className="logout" onClick={signOut}><LogOut size={17}/> Sign out</button></div>
    </aside>
    <main className="main-area"><header className="topbar"><span>A little space for every shade of you.</span><span className="today">{new Date().toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"})}</span></header><div className="page"><Outlet/></div></main>
  </div>;
}

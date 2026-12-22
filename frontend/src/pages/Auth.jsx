import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode = "login" }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (isRegister) await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
      navigate("/");
    } catch (err) { setError(err.response?.data?.message || "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  };
  return <div className="auth-page">
    <div className="auth-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="auth-art-content"><span className="auth-spark"><Sparkles/></span><h1>Every feeling<br/>has a color.</h1><p>Make room for your moods, your thoughts, and the little things that make you you.</p><div className="color-dots"><i/><i/><i/><i/><i/></div></div><span className="art-note">feel · create · reflect</span></div>
    <div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}>
      <div className="brand auth-brand"><span className="brand-mark"><Sparkles size={20}/></span><span>Emotiva<small>your colorful little world</small></span></div>
      <p className="eyebrow">{isRegister ? "A FRESH LITTLE START" : "WELCOME BACK"}</p>
      <h2>{isRegister ? "Create your space" : "Come as you are."}</h2>
      <p className="muted">{isRegister ? "Your personal corner to feel, create and reflect." : "Your diary is right where you left it."}</p>
      {isRegister && <label>Your name<input name="name" value={form.name} onChange={change} placeholder="What should we call you?" required/></label>}
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} placeholder="At least 6 characters" minLength="6" required/></label>
      {error && <p className="error">{error}</p>}
      <button className="primary-btn full" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create my diary" : "Log in to Emotiva"}</button>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "New to Emotiva?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</Link></p>
    </form></div>
  </div>;
}

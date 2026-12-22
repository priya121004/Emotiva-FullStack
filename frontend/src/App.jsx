import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import CreateMood from "./pages/CreateMood";
import Gallery from "./pages/Gallery";
import Calendar from "./pages/Calendar";
import Insights from "./pages/Insights";
import Profile from "./pages/Profile";

function PrivateLayout({children}) {
  return <ProtectedRoute><Layout/></ProtectedRoute>;
}
export default function App() {
  return <Routes>
    <Route path="/login" element={<Auth mode="login"/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/" element={<ProtectedRoute><Layout/></ProtectedRoute>}>
      <Route index element={<Dashboard/>}/>
      <Route path="create" element={<CreateMood/>}/>
      <Route path="gallery" element={<Gallery/>}/>
      <Route path="calendar" element={<Calendar/>}/>
      <Route path="insights" element={<Insights/>}/>
      <Route path="profile" element={<Profile/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}

import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase.js";
import Login     from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { C }     from "./theme.js";

import { FaFire } from "react-icons/fa";
export default function App() {
  const [user,    setUser]    = useState(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) {
    return (
      <div style={{
        height: "100vh", display: "flex",
        alignItems: "center", justifyContent: "center",
        background: C.bg, flexDirection: "column", gap: 16,
      }}>
        <FaFire size={52} color={C.accent} />
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 24, color: C.accent,
        }}>HabitForge</div>
        <div style={{
          width: 32, height: 32,
          border: `3px solid ${C.card2}`,
          borderTop: `3px solid ${C.accent}`,
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login />}
      />
      <Route
        path="/*"
        element={user ? <Dashboard user={user} /> : <Navigate to="/login" replace />}
      />
    </Routes>
  );
}

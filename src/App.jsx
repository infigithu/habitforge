import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase.js";
import Login     from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { C, F }  from "./theme.js";
import { isDemo, DEMO_USER } from "./demo.js";

import { FaFire } from "react-icons/fa";
export default function App() {
  const [user,    setUser]    = useState(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemo) return;
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (isDemo) return <Dashboard user={DEMO_USER} />;

  if (loading) {
    return (
      <div style={{
        height: "100vh", display: "flex",
        alignItems: "center", justifyContent: "center",
        background: C.bg, flexDirection: "column", gap: 16,
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 18, background: C.ink,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <FaFire size={28} color={C.yellow} />
        </div>
        <div style={{
          fontFamily: F.display, fontWeight: 800, textTransform: "uppercase",
          fontSize: 28, color: C.ink, letterSpacing: "0.02em",
        }}>HabitForge</div>
        <div style={{
          width: 24, height: 24,
          border: `2.5px solid ${C.line}`,
          borderTop: `2.5px solid ${C.ink}`,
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

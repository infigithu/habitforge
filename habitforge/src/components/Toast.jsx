// src/components/Toast.jsx
import { useEffect } from "react";
import { C } from "../theme";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3200);
    return () => clearTimeout(t);
  }, [message]);

  const bg    = type === "success" ? `rgba(34,197,94,0.12)` : type === "warning" ? `rgba(245,166,35,0.12)` : `rgba(239,68,68,0.12)`;
  const border = type === "success" ? C.green : type === "warning" ? C.accent : C.red;

  return (
    <div className="animate-fade" style={{
      position: "fixed", top: 24, right: 24, zIndex: 9999,
      background: C.card2, border: `1px solid ${border}`,
      borderRadius: 14, padding: "14px 20px",
      boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
      display: "flex", alignItems: "center", gap: 10,
      minWidth: 240, maxWidth: 340,
      fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.text,
    }}>
      <span>{type === "success" ? "✅" : type === "warning" ? "⚡" : "❌"}</span>
      <span>{message}</span>
      <button
        onClick={onClose}
        style={{ marginLeft: "auto", background: "none", border: "none", color: C.muted, fontSize: 16 }}
      >×</button>
    </div>
  );
}

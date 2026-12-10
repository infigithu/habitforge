import { useEffect } from "react";
import { C } from "../theme.js";
import { FiCheck, FiZap, FiX } from "react-icons/fi";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [message]);

  const colors = {
    success: { dot: C.yellow, fg: C.ink, icon: <FiCheck size={14} /> },
    warning: { dot: C.accent, fg: "#fff", icon: <FiZap size={14} /> },
    error:   { dot: C.red,    fg: "#fff", icon: <FiX size={14} /> },
  };
  const c = colors[type] || colors.success;

  return (
    <div className="fade-in" role="status" style={{
      position: "fixed", top: 24, right: 24, zIndex: 9999,
      background: C.ink,
      borderRadius: 999,
      padding: "8px 10px 8px 8px",
      display: "flex", alignItems: "center", gap: 10,
      minWidth: 240, maxWidth: 380,
      fontSize: 14, color: "#fff",
    }}>
      <span style={{
        width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
        background: c.dot, color: c.fg,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>{c.icon}</span>
      <span style={{ flex: 1 }}>{message}</span>
      <button
        onClick={onClose}
        aria-label="Dismiss"
        style={{
          background: "none", border: "none",
          color: "rgba(255,255,255,0.55)", fontSize: 18, lineHeight: 1,
          padding: "0 6px",
        }}
      >×</button>
    </div>
  );
}

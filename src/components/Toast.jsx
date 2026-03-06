import { useEffect } from "react";
import { C } from "../theme.js";
import { FiCheck, FiZap, FiX } from "react-icons/fi";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [message]);

  const colors = {
    success: { border: C.green,  icon: <FiCheck size={16} /> },
    warning: { border: C.accent, icon: <FiZap size={16} /> },
    error:   { border: C.red,    icon: <FiX size={16} /> },
  };
  const c = colors[type] || colors.success;

  return (
    <div className="fade-in" style={{
      position: "fixed", top: 24, right: 24, zIndex: 9999,
      background: C.card2,
      border: `1px solid ${c.border}`,
      borderRadius: 14,
      padding: "13px 18px",
      display: "flex", alignItems: "center", gap: 10,
      minWidth: 240, maxWidth: 340,
      boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
      fontSize: 14, color: C.text,
    }}>
      <span>{c.icon}</span>
      <span style={{ flex: 1 }}>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: "none", border: "none",
          color: C.muted, fontSize: 18, lineHeight: 1,
          padding: "0 2px",
        }}
      >×</button>
    </div>
  );
}

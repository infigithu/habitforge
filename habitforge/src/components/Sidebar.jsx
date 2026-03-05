// src/components/Sidebar.jsx
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { C } from "../theme";

const NAV = [
  { id: "dashboard", icon: "⚡", label: "Dashboard"  },
  { id: "streak",    icon: "🔥", label: "Streak"     },
  { id: "calendar",  icon: "📅", label: "Calendar"   },
  { id: "goals",     icon: "🎯", label: "Goals"      },
  { id: "progress",  icon: "📊", label: "Progress"   },
  { id: "settings",  icon: "⚙️", label: "Settings"   },
];

export default function Sidebar({ tab, setTab, user, challengeDay, totalDays = 30 }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{
      width: collapsed ? 62 : 220,
      background: C.card,
      borderRight: `1px solid ${C.border}`,
      display: "flex",
      flexDirection: "column",
      padding: "24px 10px",
      transition: "width 0.3s cubic-bezier(.4,0,.2,1)",
      overflow: "hidden",
      flexShrink: 0,
      position: "sticky",
      top: 0,
      height: "100vh",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, paddingLeft: 4 }}>
        <span style={{ fontSize: 28, flexShrink: 0 }}>🔥</span>
        {!collapsed && (
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 18, fontWeight: 700,
            color: C.accent, whiteSpace: "nowrap",
          }}>HabitForge</span>
        )}
      </div>

      {/* User chip */}
      {!collapsed && user && (
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 12px",
          background: C.card2, borderRadius: 12,
          marginBottom: 20, overflow: "hidden",
        }}>
          <img
            src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "U")}&background=F5A623&color=000`}
            alt="avatar"
            style={{ width: 34, height: 34, borderRadius: "50%", flexShrink: 0 }}
          />
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {user.displayName?.split(" ")[0] || "You"}
            </div>
            <div style={{ fontSize: 11, color: C.muted }}>Day {challengeDay}/{totalDays}</div>
          </div>
        </div>
      )}
      {collapsed && user && (
        <div style={{ marginBottom: 20, display: "flex", justifyContent: "center" }}>
          <img
            src={user.photoURL || `https://ui-avatars.com/api/?name=U&background=F5A623&color=000`}
            alt="avatar"
            style={{ width: 36, height: 36, borderRadius: "50%" }}
          />
        </div>
      )}

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {NAV.map(item => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: collapsed ? "10px 0" : "10px 14px",
              justifyContent: collapsed ? "center" : "flex-start",
              borderRadius: 10,
              border: tab === item.id ? `1px solid rgba(245,166,35,0.25)` : "1px solid transparent",
              background: tab === item.id ? `rgba(245,166,35,0.1)` : "transparent",
              color: tab === item.id ? C.accent : C.muted,
              fontSize: 14, fontWeight: tab === item.id ? 600 : 400,
              transition: "all .2s",
              width: "100%",
            }}
            onMouseEnter={e => { if (tab !== item.id) { e.currentTarget.style.background = C.card2; e.currentTarget.style.color = C.text; } }}
            onMouseLeave={e => { if (tab !== item.id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.muted; } }}
          >
            <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
            {!collapsed && <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
        {!collapsed && (
          <button
            onClick={() => signOut(auth)}
            style={{
              background: "transparent", color: C.muted,
              border: `1px solid rgba(255,255,255,0.08)`,
              borderRadius: 10, padding: "9px 14px",
              fontSize: 13, display: "flex", alignItems: "center", gap: 8,
              width: "100%",
              transition: "all .2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.red; e.currentTarget.style.color = C.red; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = C.muted; }}
          >
            <span>🚪</span> Sign out
          </button>
        )}
        <button
          onClick={() => setCollapsed(p => !p)}
          style={{
            background: C.card2, color: C.muted, border: "none",
            borderRadius: 10, padding: "8px", fontSize: 14,
            width: "100%",
          }}
        >
          {collapsed ? "▶" : "◀"}
        </button>
      </div>
    </div>
  );
}

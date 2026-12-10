import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.js";
import { C } from "../theme.js";
import { FaFire } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import {
  FiZap,
  FiTrendingUp,
  FiCalendar,
  FiTarget,
  FiBarChart2,
  FiUsers,
  FiSettings,
} from "react-icons/fi";

const NAV = [
  { id: "dashboard", icon: <FiZap size={18} />,      label: "Dashboard"  },
  { id: "streak",    icon: <FiTrendingUp size={18} />,     label: "Streak"     },
  { id: "calendar",  icon: <FiCalendar size={18} />, label: "Calendar"   },
  { id: "goals",     icon: <FiTarget size={18} />,   label: "Goals"      },
  { id: "progress",  icon: <FiBarChart2 size={18} />,label: "Progress"   },
  { id: "community", icon: <FiUsers size={18} />,    label: "Community"  },
  { id: "settings",  icon: <FiSettings size={18} />, label: "Settings"   },
];

export default function Sidebar({ tab, setTab, user, challengeDay, totalDays }) {
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 768);

  const avatar = user?.photoURL
    || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || "U")}&background=F5A623&color=000&size=80`;

  return (
    <aside style={{
      width: collapsed ? 64 : 224,
      flexShrink: 0,
      background: C.card,
      borderRight: `1px solid ${C.border}`,
      display: "flex",
      flexDirection: "column",
      padding: "20px 10px",
      transition: "width 0.3s ease",
      overflow: "hidden",
      position: "sticky",
      top: 0,
      height: "100vh",
    }}>

      {/* Logo */}
      <div style={{
        display: "flex", alignItems: "center",
        gap: 10, paddingLeft: 6, marginBottom: 24,
      }}>
        <FaFire size={26} color={C.accent} style={{ flexShrink: 0 }} />
        {!collapsed && (
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 18, fontWeight: 700,
            color: C.accent, whiteSpace: "nowrap",
          }}>HabitForge</span>
        )}
      </div>

      {/* User chip */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: collapsed ? 0 : 10,
        justifyContent: collapsed ? "center" : "flex-start",
        padding: collapsed ? "6px 0" : "10px 10px",
        background: C.card2,
        borderRadius: 12,
        marginBottom: 20,
        overflow: "hidden",
      }}>
        <img
          src={avatar}
          alt="avatar"
          style={{
            width: 34, height: 34,
            borderRadius: "50%",
            flexShrink: 0,
            border: `2px solid ${C.accent}`,
          }}
        />
        {!collapsed && (
          <div style={{ overflow: "hidden" }}>
            <div style={{
              fontSize: 13, fontWeight: 600,
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              color: C.text,
            }}>
              {user?.displayName?.split(" ")[0] || "You"}
            </div>
            <div style={{ fontSize: 11, color: C.muted }}>
              Day {challengeDay}/{totalDays}
            </div>
          </div>
        )}
      </div>

      {/* Nav links */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
        {NAV.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: collapsed ? "10px 0" : "10px 12px",
                justifyContent: collapsed ? "center" : "flex-start",
                borderRadius: 10,
                border: active ? `1px solid rgba(245,166,35,0.25)` : "1px solid transparent",
                background: active ? "rgba(245,166,35,0.1)" : "transparent",
                color: active ? C.accent : C.muted,
                fontSize: 14,
                fontWeight: active ? 600 : 400,
                width: "100%",
                transition: "all .15s",
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.background = C.card2;
                  e.currentTarget.style.color = C.text;
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = C.muted;
                }
              }}
            >
              <span style={{ flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && (
                <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {!collapsed && (
          <button
            onClick={() => signOut(auth)}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "transparent",
              color: C.muted,
              border: `1px solid rgba(255,255,255,0.08)`,
              borderRadius: 10,
              padding: "9px 12px",
              fontSize: 13,
              width: "100%",
              transition: "all .15s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = C.red;
              e.currentTarget.style.color = C.red;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
              e.currentTarget.style.color = C.muted;
            }}
          >
            <FiLogOut size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} /> Sign out
          </button>
        )}
        <button
          onClick={() => setCollapsed(p => !p)}
          style={{
            background: C.card2, color: C.muted,
            border: "none", borderRadius: 10,
            padding: "8px", width: "100%", fontSize: 13,
          }}
        >
          {collapsed ? "▶" : "◀"}
        </button>
      </div>
    </aside>
  );
}

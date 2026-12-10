import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.js";
import { isDemo, exitDemo } from "../demo.js";
import { C, F } from "../theme.js";
import { FaFire } from "react-icons/fa";
import {
  FiZap,
  FiTrendingUp,
  FiCalendar,
  FiTarget,
  FiBarChart2,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";

const NAV = [
  { id: "dashboard", icon: <FiZap size={18} />,        label: "Dashboard" },
  { id: "streak",    icon: <FiTrendingUp size={18} />, label: "Streak"    },
  { id: "calendar",  icon: <FiCalendar size={18} />,   label: "Calendar"  },
  { id: "goals",     icon: <FiTarget size={18} />,     label: "Goals"     },
  { id: "progress",  icon: <FiBarChart2 size={18} />,  label: "Progress"  },
  { id: "community", icon: <FiUsers size={18} />,      label: "Community" },
  { id: "settings",  icon: <FiSettings size={18} />,   label: "Settings"  },
];

const DIM   = "rgba(255,255,255,0.55)";
const FAINT = "rgba(255,255,255,0.08)";

export default function Sidebar({ tab, setTab, user, challengeDay, totalDays }) {
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 768);

  const avatar = user?.photoURL
    || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || "U")}&background=FADC00&color=131313&size=80`;

  return (
    <aside style={{
      width: collapsed ? 72 : 232,
      flexShrink: 0,
      background: C.ink,
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      padding: "22px 12px",
      transition: "width 0.3s ease",
      overflow: "hidden",
      position: "sticky",
      top: 0,
      height: "100vh",
    }}>

      {/* Logo */}
      <div style={{
        display: "flex", alignItems: "center",
        gap: 10, paddingLeft: collapsed ? 0 : 8, marginBottom: 28,
        justifyContent: collapsed ? "center" : "flex-start",
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: 12, flexShrink: 0,
          background: C.yellow,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <FaFire size={18} color={C.ink} />
        </div>
        {!collapsed && (
          <span style={{
            fontFamily: F.display,
            fontSize: 24, fontWeight: 800,
            textTransform: "uppercase", letterSpacing: "0.02em",
            whiteSpace: "nowrap",
          }}>HabitForge</span>
        )}
      </div>

      {/* Nav links */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
        {NAV.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              title={collapsed ? item.label : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: collapsed ? "11px 0" : "11px 14px",
                justifyContent: collapsed ? "center" : "flex-start",
                borderRadius: 999,
                border: "none",
                background: active ? C.yellow : "transparent",
                color: active ? C.ink : DIM,
                fontSize: 14,
                fontWeight: active ? 600 : 500,
                width: "100%",
                transition: "background .15s, color .15s",
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.background = FAINT;
                  e.currentTarget.style.color = "#fff";
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = DIM;
                }
              }}
            >
              <span style={{ flexShrink: 0, display: "flex" }}>{item.icon}</span>
              {!collapsed && (
                <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User chip */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: collapsed ? 0 : 10,
        justifyContent: collapsed ? "center" : "flex-start",
        padding: collapsed ? "8px 0" : "10px",
        border: `1px solid ${FAINT}`,
        borderRadius: 18,
        marginBottom: 10,
        overflow: "hidden",
      }}>
        <img
          src={avatar}
          alt="avatar"
          style={{ width: 34, height: 34, borderRadius: "50%", flexShrink: 0, objectFit: "cover" }}
        />
        {!collapsed && (
          <div style={{ overflow: "hidden", flex: 1 }}>
            <div style={{
              fontSize: 13, fontWeight: 600,
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>
              {user?.displayName?.split(" ")[0] || "You"}
            </div>
            <div style={{ fontSize: 11, color: DIM }}>
              Day {challengeDay} of {totalDays}
            </div>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={() => (isDemo ? exitDemo() : signOut(auth))}
            title="Sign out"
            style={{
              background: "transparent", border: "none", color: DIM,
              padding: 6, display: "flex", borderRadius: 999,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = C.red; }}
            onMouseLeave={e => { e.currentTarget.style.color = DIM; }}
          >
            <FiLogOut size={15} />
          </button>
        )}
      </div>

      <button
        onClick={() => setCollapsed(p => !p)}
        title={collapsed ? "Expand" : "Collapse"}
        style={{
          background: "transparent", color: DIM,
          border: "none", borderRadius: 999,
          padding: 8, width: "100%",
          display: "flex", justifyContent: "center",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = FAINT; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
      >
        {collapsed ? <FiChevronsRight size={16} /> : <FiChevronsLeft size={16} />}
      </button>
    </aside>
  );
}

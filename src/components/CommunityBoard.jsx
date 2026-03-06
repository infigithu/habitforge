import { C, card, tag } from "../theme.js";
import { FiUsers, FiCheck, FiBarChart2, FiAward, FiTrendingUp, FiTarget, FiSun, FiMoon, FiCalendar, FiStar } from "react-icons/fi";

const TODAY = new Date().toISOString().split("T")[0];

function calcStreak(sd = {}) {
  let n = 0;
  const d = new Date();
  d.setDate(d.getDate() - 1);
  while (true) {
    const k = d.toISOString().split("T")[0];
    if (sd[k] === "done") { n++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return n;
}

function calcRate(sd = {}) {
  const keys = Object.keys(sd);
  if (!keys.length) return 0;
  return Math.round((keys.filter(k => sd[k] === "done").length / keys.length) * 100);
}

function calcBest(sd = {}) {
  let max = 0, cur = 0;
  for (const k of Object.keys(sd).sort()) {
    if (sd[k] === "done") { cur++; max = Math.max(max, cur); }
    else cur = 0;
  }
  return max;
}

function lastActive(sd = {}) {
  const done = Object.keys(sd).filter(k => sd[k] === "done").sort().reverse();
  if (!done.length) return "Never";
  const diff = Math.floor((new Date() - new Date(done[0])) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return `${diff} days ago`;
}

function getBadge(streak, rate) {
  if (streak >= 20 || rate >= 90) return { l: <> <FiAward size={14} /> Legend </>,    bg: "rgba(245,166,35,0.15)", c: C.accent };
  if (streak >= 10 || rate >= 70) return { l: <> <FiTrendingUp size={14} /> On Fire </>,   bg: "rgba(251,113,133,0.12)", c: C.pink   };
  if (streak >= 5  || rate >= 50) return { l: <> <FiTarget size={14} /> Building </>,  bg: "rgba(78,205,196,0.12)",  c: C.teal   };
  if (streak >= 1)                return { l: <> <FiSun size={14} /> Starting </>,  bg: "rgba(34,197,94,0.1)",    c: C.green  };
  return                               { l: <> <FiMoon size={14} /> Warming Up </>, bg: "rgba(107,114,128,0.1)",   c: C.muted  };
}

export default function CommunityBoard({ allUsers, currentUid, loading, error }) {

  if (loading) {
    return (
      <div className="fade-up">
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 32, fontWeight: 900, marginBottom: 6,
        }}><FiUsers size={32} /> Community</h1>
        <p style={{ color: C.muted, marginBottom: 32 }}>Loading members…</p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
        }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              ...card, height: 240,
              animation: "pulse 1.5s ease infinite",
            }} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fade-up">
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 32, fontWeight: 900, marginBottom: 6,
        }}><FiUsers size={32} /> Community</h1>
        <div style={{ ...card, padding: 24, background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.3)" }}>
          <h2 style={{ color: "#EF4444", marginBottom: 8 }}>⚠️ Community Unavailable</h2>
          <p style={{ color: C.muted, marginBottom: 12, fontSize: 14 }}>{error}</p>
          <p style={{ color: C.muted, fontSize: 12 }}>Check your Firestore permissions or try refreshing the page.</p>
        </div>
      </div>
    );
  }

  // Current user first, then sort by streak desc
  const sorted = [...allUsers].sort((a, b) => {
    if (a.uid === currentUid) return -1;
    if (b.uid === currentUid) return 1;
    return calcStreak(b.streakData) - calcStreak(a.streakData);
  });

  const activeToday = sorted.filter(u => u.streakData?.[TODAY] === "done").length;
  const avgRate     = sorted.length
    ? Math.round(sorted.reduce((s, u) => s + calcRate(u.streakData), 0) / sorted.length)
    : 0;

  return (
    <div className="fade-up">
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 32, fontWeight: 900, marginBottom: 6,
      }}>👥 Community</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>
        Everyone building habits together. Your card is always first.
      </p>

      {/* Stats bar */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
        gap: 12, marginBottom: 32,
      }}>
        {[
          { icon: <FiUsers size={26} />, v: sorted.length, l: "Members",      c: C.teal   },
          { icon: <FiCheck size={26} />, v: activeToday,   l: "Active Today", c: C.green  },
          { icon: <FiBarChart2 size={26} />, v: `${avgRate}%`, l: "Avg. Rate",    c: C.accent },
        ].map((s, i) => (
          <div key={i} style={{
            ...card, padding: "16px 18px",
            display: "flex", alignItems: "center", gap: 14,
          }}>
            <span style={{ fontSize: 26 }}>{s.icon}</span>
            <div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22, fontWeight: 700, color: s.c,
              }}>{s.v}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{s.l}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Cards */}
      {sorted.length === 0 ? (
        <div style={{ ...card, padding: 48, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}><FiUsers /></div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20, fontWeight: 700, marginBottom: 8,
          }}>No one else yet</h2>
          <p style={{ color: C.muted, fontSize: 14 }}>
            Share your app link with friends — their cards will appear here!
          </p>
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
        }}>
          {sorted.map((user, idx) => (
            <UserCard
              key={user.uid}
              user={user}
              isMe={user.uid === currentUid}
              rank={idx + 1}
            />
          ))}
        </div>
      )}

      <p style={{
        marginTop: 24, color: C.muted,
        fontSize: 12, textAlign: "center",
      }}>
        🔒 View only — emails are never shown. Only name, streak and challenge info.
      </p>
    </div>
  );
}

function UserCard({ user, isMe, rank }) {
  const streak  = calcStreak(user.streakData);
  const rate    = calcRate(user.streakData);
  const best    = calcBest(user.streakData);
  const last    = lastActive(user.streakData);
  const badge   = getBadge(streak, rate);
  const todayOk = user.streakData?.[TODAY] === "done";
  const todayMissed = user.streakData?.[TODAY] === "missed";

  const start   = user.challengeStart ? new Date(user.challengeStart) : new Date();
  const total   = user.challengeDays  || 30;
  const elapsed = Math.max(1, Math.floor((new Date() - start) / 86400000) + 1);
  const pct     = Math.min(100, Math.round((elapsed / total) * 100));

  // Last 14 days mini heatmap
  const mini = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return user.streakData?.[d.toISOString().split("T")[0]] || "empty";
  });

  const avatar = user.photoURL
    || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "U")}&background=F5A623&color=000&size=80`;

  return (
    <div
      style={{
        ...card,
        padding: 24,
        border: isMe
          ? "1px solid rgba(245,166,35,0.4)"
          : "1px solid rgba(255,255,255,0.06)",
        background: isMe
          ? "linear-gradient(135deg, rgba(245,166,35,0.06), #161A23)"
          : C.card,
        position: "relative",
        transition: "transform .2s, box-shadow .2s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* You / Rank badge */}
      <div style={{ position: "absolute", top: 14, right: 14 }}>
        {isMe ? (
          <span style={tag("rgba(245,166,35,0.15)", C.accent)}>YOU</span>
        ) : (
          <div style={{
            width: 26, height: 26, borderRadius: "50%",
            background: rank <= 3 ? "rgba(245,166,35,0.12)" : C.card2,
            color: rank <= 3 ? C.accent : C.muted,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
          }}>#{rank}</div>
        )}
      </div>

      {/* Avatar + name */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{ position: "relative" }}>
          <img
            src={avatar}
            alt={user.displayName}
            style={{
              width: 46, height: 46, borderRadius: "50%",
              border: `2px solid ${isMe ? C.accent : "rgba(255,255,255,0.1)"}`,
              objectFit: "cover",
            }}
          />
          {/* Today status dot */}
          <div style={{
            position: "absolute", bottom: 1, right: 1,
            width: 12, height: 12, borderRadius: "50%",
            background: todayOk ? C.green : todayMissed ? C.red : C.muted,
            border: `2px solid ${C.card}`,
          }}
            title={todayOk ? "Studied today!" : todayMissed ? "Missed today" : "Not logged yet"}
          />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontWeight: 600, fontSize: 15,
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>{user.displayName}</div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>
            {user.challengeTitle}
          </div>
        </div>
      </div>

      {/* Badge */}
      <div style={{ marginBottom: 14 }}>
        <span style={tag(badge.bg, badge.c)}>{badge.l}</span>
      </div>

      {/* Stats */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        gap: 8, padding: "12px 0",
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        marginBottom: 14,
      }}>
        {[
          { v: <><FiTrendingUp size={16} /> {streak}</>, l: "Streak",  c: C.accent  },
          { v: <><FiCheck size={16} /> {rate}%</>,   l: "Rate",    c: C.teal    },
          { v: <><FiStar size={16} /> {best}</>,  l: "Best",    c: C.purple  },
        ].map((x, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 16, fontWeight: 700, color: x.c,
            }}>{x.v}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>{x.l}</div>
          </div>
        ))}
      </div>

      {/* Mini heatmap */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 10, color: C.muted, marginBottom: 5 }}>Last 14 days</div>
        <div style={{ display: "flex", gap: 3 }}>
          {mini.map((s, i) => (
            <div
              key={i}
              style={{
                flex: 1, height: 10, borderRadius: 3,
                background:
                  s === "done"   ? C.green  :
                  s === "missed" ? C.red     :
                  "rgba(255,255,255,0.06)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Challenge progress */}
      <div>
        <div style={{
          display: "flex", justifyContent: "space-between",
          fontSize: 10, color: C.muted, marginBottom: 5,
        }}>
          <span>Challenge progress</span>
          <span>Day {Math.min(elapsed, total)}/{total}</span>
        </div>
        <div style={{
          background: C.card2, borderRadius: 100,
          height: 5, overflow: "hidden",
        }}>
          <div style={{
            height: "100%", width: `${pct}%`,
            background: `linear-gradient(90deg, ${C.accent}, ${C.teal})`,
            borderRadius: 100,
          }} />
        </div>
      </div>

      <div style={{ marginTop: 10, fontSize: 11, color: C.muted, textAlign: "right" }}>
        Last active: <span style={{ color: C.muted2 }}>{last}</span>
      </div>
    </div>
  );
}

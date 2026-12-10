import { C, card, tag, tint, h1, h2, eyebrow, num, pageSub } from "../theme.js";
import { FiUsers, FiAward, FiTrendingUp, FiTarget, FiSun, FiMoon, FiAlertTriangle, FiLock } from "react-icons/fi";
import { FaFire } from "react-icons/fa";
import { todayKey, addDays, diffDays, challengeDay, calcStreak, calcRate, calcBest } from "../utils/dates.js";

const TODAY = todayKey();

function lastActive(sd = {}) {
  const done = Object.keys(sd).filter(k => sd[k] === "done").sort().reverse();
  if (!done.length) return "Never";
  const diff = diffDays(done[0], TODAY);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return `${diff} days ago`;
}

function getBadge(streak, rate) {
  if (streak >= 20 || rate >= 90) return { l: <><FiAward size={12} /> Legend</>,      bg: C.yellow,               c: C.ink   };
  if (streak >= 10 || rate >= 70) return { l: <><FiTrendingUp size={12} /> On fire</>, bg: tint(C.accent, 0.14),  c: C.accent };
  if (streak >= 5  || rate >= 50) return { l: <><FiTarget size={12} /> Building</>,     bg: C.lavender,             c: C.ink   };
  if (streak >= 1)                return { l: <><FiSun size={12} /> Starting</>,       bg: tint(C.teal, 0.14),    c: C.teal  };
  return                               { l: <><FiMoon size={12} /> Warming up</>,     bg: C.card2,                c: C.muted };
}

function Header({ children }) {
  return (
    <>
      <div style={{ ...eyebrow, marginBottom: 12 }}>Together</div>
      <h1 style={h1}>Community</h1>
      {children}
    </>
  );
}

export default function CommunityBoard({ allUsers, currentUid, loading, error }) {

  if (loading) {
    return (
      <div className="fade-up">
        <Header><p style={pageSub}>Loading members…</p></Header>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 12,
        }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ ...card, height: 260, animation: "pulse 1.5s ease infinite" }} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fade-up">
        <Header />
        <div style={{ ...card, padding: 24, marginTop: 24, background: tint(C.red, 0.08), border: `1px solid ${tint(C.red, 0.25)}` }}>
          <h2 style={{ ...h2, fontSize: 22, color: C.red, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <FiAlertTriangle size={18} />Community unavailable
          </h2>
          <p style={{ color: C.ink, marginBottom: 8, fontSize: 14 }}>{error}</p>
          <p style={{ color: C.muted, fontSize: 13 }}>Check your Firestore permissions or try refreshing the page.</p>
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
      <Header>
        <p style={pageSub}>Everyone building habits together. Your card is always first.</p>
      </Header>

      {/* Stats bar */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 12, marginBottom: 32,
      }}>
        {[
          { v: sorted.length, l: "Members",      dot: C.teal   },
          { v: activeToday,   l: "Active today", dot: C.yellow },
          { v: `${avgRate}%`, l: "Avg. rate",    dot: C.accent },
        ].map((s, i) => (
          <div key={i} style={{ ...card, padding: "18px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={eyebrow}>{s.l}</span>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot }} />
            </div>
            <div style={{ ...num(48), marginTop: 14 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* Cards */}
      {sorted.length === 0 ? (
        <div style={{ ...card, padding: 48, textAlign: "center" }}>
          <div style={{
            width: 56, height: 56, borderRadius: 18, background: C.lavender, margin: "0 auto 16px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}><FiUsers size={24} /></div>
          <h2 style={{ ...h2, marginBottom: 8 }}>No one else yet</h2>
          <p style={{ color: C.muted, fontSize: 14 }}>
            Share your app link with friends — their cards will appear here!
          </p>
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 12,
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
        marginTop: 28, color: C.muted,
        fontSize: 12, textAlign: "center",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
      }}>
        <FiLock size={12} />View only — emails are never shown. Only name, streak and challenge info.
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

  const total   = user.challengeDays  || 30;
  const elapsed = challengeDay(user.challengeStart);
  const pct     = Math.min(100, Math.round((elapsed / total) * 100));

  // Last 14 days mini heatmap
  const mini = Array.from({ length: 14 }, (_, i) => {
    return user.streakData?.[addDays(TODAY, -(13 - i))] || "empty";
  });

  const avatar = user.photoURL
    || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "U")}&background=FADC00&color=131313&size=80`;

  return (
    <div
      style={{
        ...card,
        padding: 24,
        border: `1px solid ${isMe ? C.ink : C.border}`,
        position: "relative",
        transition: "transform .2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {/* You / Rank badge */}
      <div style={{ position: "absolute", top: 18, right: 18 }}>
        {isMe ? (
          <span style={tag(C.ink, "#fff")}>You</span>
        ) : (
          <span style={tag(rank <= 3 ? C.yellow : C.card2, rank <= 3 ? C.ink : C.muted)}>#{rank}</span>
        )}
      </div>

      {/* Avatar + name */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, paddingRight: 48 }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <img
            src={avatar}
            alt={user.displayName}
            style={{ width: 46, height: 46, borderRadius: "50%", objectFit: "cover" }}
          />
          {/* Today status dot */}
          <div style={{
            position: "absolute", bottom: 0, right: 0,
            width: 13, height: 13, borderRadius: "50%",
            background: todayOk ? C.green : todayMissed ? C.red : C.muted2,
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
          <div style={{ fontSize: 12, color: C.muted, marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {user.challengeTitle}
          </div>
        </div>
      </div>

      {/* Badge */}
      <div style={{ marginBottom: 16 }}>
        <span style={tag(badge.bg, badge.c)}>{badge.l}</span>
      </div>

      {/* Stats */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        gap: 6, marginBottom: 16,
      }}>
        {[
          { v: streak,     l: "Streak", icon: <FaFire size={11} color={C.accent} /> },
          { v: `${rate}%`, l: "Rate"   },
          { v: best,       l: "Best"   },
        ].map((x, i) => (
          <div key={i} style={{ background: C.card2, borderRadius: 14, padding: "10px 12px" }}>
            <div style={num(28)}>{x.v}</div>
            <div style={{ ...eyebrow, fontSize: 9.5, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
              {x.icon}{x.l}
            </div>
          </div>
        ))}
      </div>

      {/* Mini heatmap */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ ...eyebrow, fontSize: 10, marginBottom: 6 }}>Last 14 days</div>
        <div style={{ display: "flex", gap: 3 }}>
          {mini.map((s, i) => (
            <div
              key={i}
              style={{
                flex: 1, height: 12, borderRadius: 4,
                background:
                  s === "done"   ? C.ink :
                  s === "missed" ? tint(C.red, 0.45) :
                  C.card2,
              }}
            />
          ))}
        </div>
      </div>

      {/* Challenge progress */}
      <div>
        <div style={{
          display: "flex", justifyContent: "space-between",
          fontSize: 11, color: C.muted, marginBottom: 6,
        }}>
          <span>Challenge progress</span>
          <span style={{ color: C.ink, fontWeight: 600 }}>Day {Math.min(elapsed, total)}/{total}</span>
        </div>
        <div style={{ background: C.card2, borderRadius: 999, height: 6, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: C.accent, borderRadius: 999 }} />
        </div>
      </div>

      <div style={{ marginTop: 12, fontSize: 11, color: C.muted, textAlign: "right" }}>
        Last active: <span style={{ color: C.ink }}>{last}</span>
      </div>
    </div>
  );
}

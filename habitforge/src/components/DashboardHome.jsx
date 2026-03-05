// src/components/DashboardHome.jsx
import { C, QUOTES, s } from "../theme";

const todayStr = new Date().toISOString().split("T")[0];
const hour = new Date().getHours();
const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

export default function DashboardHome({ data, goals, onToggleGoal, onMarkDay, onNavigate, todayMarked }) {
  const done    = goals.filter(g => g.done).length;
  const total   = goals.length;
  const pct     = total > 0 ? Math.round((done / total) * 100) : 0;

  const streakData = data?.streakData || {};
  const allDays    = Object.keys(streakData);
  const totalDone  = allDays.filter(d => streakData[d] === "done").length;
  const totalDays  = allDays.length;
  const successRate = totalDays > 0 ? Math.round((totalDone / totalDays) * 100) : 0;

  const streak = (() => {
    let count = 0;
    const d = new Date();
    d.setDate(d.getDate() - 1);
    while (true) {
      const key = d.toISOString().split("T")[0];
      if (streakData[key] === "done") { count++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return count;
  })();

  const challengeStart = data?.challengeStart ? new Date(data.challengeStart) : new Date();
  const elapsed = Math.max(1, Math.floor((new Date() - challengeStart) / 86400000) + 1);
  const totalChallengeDays = data?.challengeDays || 30;

  const stats = [
    { label: "Current Streak",  value: `${streak}d`,         icon: "🔥", color: C.accent  },
    { label: "Today's Goals",   value: `${done}/${total}`,   icon: "✅", color: C.teal    },
    { label: "Success Rate",    value: `${successRate}%`,    icon: "📈", color: C.purple  },
    { label: "Challenge Day",   value: `Day ${elapsed}`,     icon: "🗓️", color: C.pink    },
  ];

  // 30-day fill boxes
  const fillBoxes = Array.from({ length: totalChallengeDays }, (_, i) => {
    const d = new Date(challengeStart);
    d.setDate(d.getDate() + i);
    const key = d.toISOString().split("T")[0];
    const isToday  = key === todayStr;
    const isFuture = key > todayStr;
    const status   = streakData[key];
    return { day: i + 1, key, isToday, isFuture, status };
  });

  return (
    <div className="animate-in">
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 900, marginBottom: 6 }}>
          {greeting} 👋
        </h1>
        <p style={{ color: C.muted, fontSize: 14, fontStyle: "italic" }}>"{quote}"</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", gap: 14, marginBottom: 26 }}>
        {stats.map((st, i) => (
          <div key={i} style={{ ...s.card, padding: "20px 18px" }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{st.icon}</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: st.color }}>{st.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{st.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ ...s.card, padding: 24, marginBottom: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700 }}>Today's Progress</span>
          <span style={{ fontSize: 13, color: C.muted }}>{pct}%</span>
        </div>
        <div style={{ background: C.card2, borderRadius: 100, height: 10, overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${C.accent}, ${C.teal})`,
            borderRadius: 100,
            transition: "width .6s ease",
          }} />
        </div>

        {/* Mark day */}
        {!todayMarked && (
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button
              style={s.btnPrimary}
              onClick={() => onMarkDay(todayStr, "done")}
              onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >🔥 Mark Day Complete</button>
            <button
              style={s.btnGhost}
              onClick={() => onMarkDay(todayStr, "missed")}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.red; e.currentTarget.style.color = C.red; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = C.muted; }}
            >😔 Mark Missed</button>
          </div>
        )}
        {todayMarked && (
          <div style={{ marginTop: 14, fontSize: 14, color: C.green }}>
            ✅ Day logged — see you tomorrow!
          </div>
        )}
      </div>

      {/* Goals mini grid */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>Today's Goals</h2>
        <button style={{ ...s.btnGhost, padding: "6px 14px", fontSize: 12 }} onClick={() => onNavigate("goals")}>
          View all →
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px,1fr))", gap: 12, marginBottom: 26 }}>
        {goals.slice(0, 6).map(g => (
          <GoalMiniCard key={g.id} goal={g} onToggle={() => onToggleGoal(g.id)} />
        ))}
      </div>

      {/* Fill boxes heatmap */}
      <div style={{ ...s.card, padding: 24 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
          {totalChallengeDays}-Day Journey
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {fillBoxes.map(({ day, isToday, isFuture, status }) => {
            const bg = isToday ? C.accent
              : status === "done"   ? C.green
              : status === "missed" ? C.red
              : isFuture ? "rgba(255,255,255,0.04)"
              : C.card2;
            const border = isToday ? `2px solid ${C.accent}` : "none";
            return (
              <div
                key={day}
                title={`Day ${day}`}
                style={{
                  width: 30, height: 30, borderRadius: 7,
                  background: bg, border,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, color: "rgba(255,255,255,0.6)",
                  transition: "transform .15s", cursor: "default",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.25)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >{day}</div>
            );
          })}
        </div>
        <Legend />
      </div>
    </div>
  );
}

function GoalMiniCard({ goal, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: goal.done ? "rgba(34,197,94,0.06)" : C.card,
        border: `1px solid ${goal.done ? "rgba(34,197,94,0.25)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 14, padding: 18, cursor: "pointer",
        transition: "all .2s",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 26 }}>{goal.icon}</span>
        <div style={{
          width: 22, height: 22, borderRadius: "50%",
          border: `2px solid ${goal.done ? C.green : C.muted}`,
          background: goal.done ? C.green : "transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, color: "#fff", flexShrink: 0,
          transition: "all .2s",
        }}>
          {goal.done && "✓"}
        </div>
      </div>
      <div style={{ fontWeight: 600, fontSize: 14, marginTop: 10, color: goal.done ? C.green : C.text }}>
        {goal.title}
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{goal.desc}</div>
      <div style={{ marginTop: 10 }}>
        <span style={s.tag("rgba(245,166,35,0.1)", C.accent)}>⏱ {goal.time}</span>
      </div>
    </div>
  );
}

function Legend() {
  return (
    <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
      {[
        { c: C.green,  l: "Done"    },
        { c: C.red,    l: "Missed"  },
        { c: C.accent, l: "Today"   },
        { c: C.card2,  l: "Pending" },
      ].map((x, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.muted }}>
          <div style={{ width: 10, height: 10, borderRadius: 3, background: x.c }} />
          {x.l}
        </div>
      ))}
    </div>
  );
}

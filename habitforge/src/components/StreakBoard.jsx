// src/components/StreakBoard.jsx
import { C, s } from "../theme";

const todayStr = new Date().toISOString().split("T")[0];

export default function StreakBoard({ streakData, onMarkDay, todayMarked }) {
  const allDays    = Object.keys(streakData);
  const totalDone  = allDays.filter(d => streakData[d] === "done").length;
  const totalMissed = allDays.filter(d => streakData[d] === "missed").length;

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

  const longestStreak = (() => {
    let max = 0, cur = 0;
    const sorted = allDays.sort();
    for (const d of sorted) {
      if (streakData[d] === "done") { cur++; max = Math.max(max, cur); }
      else cur = 0;
    }
    return max;
  })();

  // Last 90 days for contribution graph
  const boxes = Array.from({ length: 90 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (89 - i));
    const key = d.toISOString().split("T")[0];
    return { key, status: streakData[key] || (key === todayStr ? "today" : key > todayStr ? "future" : "empty") };
  });

  return (
    <div className="animate-in">
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 900, marginBottom: 6 }}>🔥 Streak Board</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>Your consistency, visualised.</p>

      {/* Big number */}
      <div style={{
        ...s.card,
        padding: "40px 32px",
        textAlign: "center",
        marginBottom: 22,
        background: `linear-gradient(135deg, ${C.card}, #1a1f2e)`,
      }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 100, fontWeight: 900,
          color: C.accent, lineHeight: 1,
          textShadow: `0 0 60px rgba(245,166,35,0.3)`,
        }}>{streak}</div>
        <div style={{ color: C.muted, fontSize: 18, marginTop: 6 }}>day streak</div>

        <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 28 }}>
          {[
            { v: totalDone,   l: "Days Done",   c: C.green  },
            { v: totalMissed, l: "Days Missed", c: C.red    },
            { v: longestStreak, l: "Best Streak", c: C.teal },
          ].map((x, i) => (
            <div key={i}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700, color: x.c }}>{x.v}</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{x.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Manual mark */}
      <div style={{ ...s.card, padding: 24, marginBottom: 22 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
          Mark Today
        </h2>
        <p style={{ color: C.muted, fontSize: 13, marginBottom: 18, lineHeight: 1.6 }}>
          Be honest. The streak only counts if you actually showed up.
        </p>
        {!todayMarked ? (
          <div style={{ display: "flex", gap: 12 }}>
            <button
              style={s.btnPrimary}
              onClick={() => onMarkDay(todayStr, "done")}
              onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >✅ Yes, I showed up!</button>
            <button
              style={s.btnGhost}
              onClick={() => onMarkDay(todayStr, "missed")}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.red; e.currentTarget.style.color = C.red; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = C.muted; }}
            >❌ I missed today</button>
          </div>
        ) : (
          <div style={{ color: C.green, fontSize: 14 }}>✅ Today is logged!</div>
        )}
      </div>

      {/* 90-day graph */}
      <div style={{ ...s.card, padding: 24 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
          Last 90 Days
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
          {boxes.map(({ key, status }, i) => {
            const bg = status === "done" ? C.green
              : status === "missed" ? C.red
              : status === "today"  ? C.accent
              : "rgba(255,255,255,0.05)";
            return (
              <div
                key={i}
                title={`${key}: ${status}`}
                style={{
                  width: 14, height: 14, borderRadius: 3,
                  background: bg, transition: "transform .15s", cursor: "default",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.4)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
          {[
            { c: C.green,  l: "Done"   },
            { c: C.red,    l: "Missed" },
            { c: C.accent, l: "Today"  },
            { c: "rgba(255,255,255,0.05)", l: "Empty" },
          ].map((x, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.muted }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: x.c }} />
              {x.l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

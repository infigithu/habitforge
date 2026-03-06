import { C, card, btnPrimary, btnGhost } from "../theme.js";
import { FiTrendingUp, FiCheck, FiX, FiBarChart2, FiStar } from "react-icons/fi";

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

function calcLongest(sd = {}) {
  let max = 0, cur = 0;
  for (const k of Object.keys(sd).sort()) {
    if (sd[k] === "done") { cur++; max = Math.max(max, cur); }
    else cur = 0;
  }
  return max;
}

export default function StreakBoard({ streakData, onMarkDay, todayMarked }) {
  const sd      = streakData || {};
  const streak  = calcStreak(sd);
  const longest = calcLongest(sd);
  const done    = Object.values(sd).filter(v => v === "done").length;
  const missed  = Object.values(sd).filter(v => v === "missed").length;

  // Last 90 days for contribution graph
  const boxes = Array.from({ length: 90 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (89 - i));
    const k = d.toISOString().split("T")[0];
    return {
      key: k,
      status: sd[k] || (k === TODAY ? "today" : k > TODAY ? "future" : "empty"),
    };
  });

  return (
    <div className="fade-up">
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 32, fontWeight: 900, marginBottom: 6,
      }}><FiTrendingUp size={32} /> Streak Board</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>Your consistency, day by day.</p>

      {/* Big number */}
      <div style={{
        ...card,
        padding: "40px 32px",
        textAlign: "center",
        marginBottom: 22,
        background: "linear-gradient(135deg, #161A23, #1a1f2e)",
      }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 96, fontWeight: 900,
          color: C.accent, lineHeight: 1,
          textShadow: "0 0 60px rgba(245,166,35,0.25)",
        }}>{streak}</div>
        <div style={{ color: C.muted, fontSize: 18, marginTop: 6 }}>day streak</div>

        <div style={{
          display: "flex", justifyContent: "center",
          gap: 40, marginTop: 28,
        }}>
          {[
            { v: done,    l: "Days Done",    c: C.green  },
            { v: missed,  l: "Days Missed",  c: C.red    },
            { v: longest, l: "Best Streak",  c: C.teal   },
          ].map((x, i) => (
            <div key={i}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 28, fontWeight: 700, color: x.c,
              }}>{x.v}</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{x.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Manual mark */}
      <div style={{ ...card, padding: 24, marginBottom: 22 }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 18, fontWeight: 700, marginBottom: 8,
        }}>Mark Today</h2>
        <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.6, marginBottom: 18 }}>
          Be honest — the streak only counts if you actually showed up.
        </p>
        {!todayMarked ? (
          <div style={{ display: "flex", gap: 12 }}>
            <button
              style={btnPrimary}
              onClick={() => onMarkDay(TODAY, "done")}
              onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            ><FiCheck size={16} /> Yes, I showed up!</button>
            <button
              style={btnGhost}
              onClick={() => onMarkDay(TODAY, "missed")}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = C.red;
                e.currentTarget.style.color = C.red;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = C.muted;
              }}
            ><FiX size={16} /> I missed today</button>
          </div>
        ) : (
          <span style={{ color: C.green, fontSize: 14 }}>✅ Today is logged!</span>
        )}
      </div>

      {/* 90-day graph */}
      <div style={{ ...card, padding: 24 }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 18, fontWeight: 700, marginBottom: 16,
        }}>Last 90 Days</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
          {boxes.map(({ key, status }, i) => {
            const bg = status === "done"   ? C.green
              : status === "missed" ? C.red
              : status === "today"  ? C.accent
              : "rgba(255,255,255,0.05)";
            return (
              <div
                key={i}
                title={`${key}: ${status}`}
                style={{
                  width: 14, height: 14, borderRadius: 3,
                  background: bg, transition: "transform .12s",
                  cursor: "default",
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
            <div key={i} style={{
              display: "flex", alignItems: "center",
              gap: 5, fontSize: 11, color: C.muted,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: x.c }} />
              {x.l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { C, card, tag } from "../theme.js";
import { FiBarChart2, FiAward, FiTarget, FiSun } from "react-icons/fi";
import { todayKey, challengeDay, addDays } from "../utils/dates.js";

import { FiClock, FiCheckCircle } from "react-icons/fi";
export default function ProgressReport({ data, goals }) {
  const sd       = data?.streakData || {};
  const allKeys  = Object.keys(sd);
  const doneCt   = allKeys.filter(k => sd[k] === "done").length;
  const rate     = allKeys.length > 0 ? Math.round((doneCt / allKeys.length) * 100) : 0;

  const start   = data?.challengeStart || todayKey();
  const total   = data?.challengeDays || 30;
  const elapsed = challengeDay(data?.challengeStart);
  const dayPct  = Math.min(100, Math.round((elapsed / total) * 100));

  const goalDone = goals.filter(g => g.done).length;
  const goalPct  = goals.length > 0 ? Math.round((goalDone / goals.length) * 100) : 0;

  // Week breakdown
  const weeks = Array.from({ length: Math.ceil(total / 7) }, (_, w) => {
    let doneW = 0, totalW = 0;
    const todayStr = todayKey();
    for (let d = w * 7; d < Math.min((w + 1) * 7, total); d++) {
      const k = addDays(start, d);
      if (k <= todayStr) {
        totalW++;
        if (sd[k] === "done") doneW++;
      }
    }
    const isCurrent = elapsed > w * 7 && elapsed <= (w + 1) * 7;
    const pct = totalW > 0 ? Math.round((doneW / totalW) * 100) : null;
    return { w: w + 1, doneW, totalW, pct, isCurrent };
  });

  return (
    <div className="fade-up">
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 32, fontWeight: 900, marginBottom: 6,
      }}><FiBarChart2 size={32} /> Progress Report</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>Your journey so far.</p>

      {/* Circular charts */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
        gap: 16, marginBottom: 24,
      }}>
        <Ring pct={dayPct} label={`Day ${elapsed}`} sub={`of ${total}`} color={C.accent} />
        <Ring pct={rate}   label={`${rate}%`}        sub="consistency"    color={C.green}  />
        <Ring pct={goalPct} label={`${goalDone}/${goals.length}`} sub="today's goals" color={C.teal} />
      </div>

      {/* Week breakdown */}
      <div style={{ ...card, padding: 28, marginBottom: 22 }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 20, fontWeight: 700, marginBottom: 22,
        }}>Week by Week</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {weeks.map(({ w, doneW, totalW, pct, isCurrent }) => (
            <div key={w}>
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: 7,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 15, fontWeight: 700,
                    color: isCurrent ? C.accent : C.text,
                  }}>Week {w}</span>
                  {isCurrent && (
                    <span style={tag("rgba(245,166,35,0.12)", C.accent)}>NOW</span>
                  )}
                </div>
                <span style={{ fontSize: 13, color: C.muted }}>
                  {pct !== null ? `${doneW}/${totalW} days` : "Upcoming"}
                </span>
              </div>
              <div style={{
                background: C.card2, borderRadius: 100,
                height: 8, overflow: "hidden",
              }}>
                {pct !== null && (
                  <div style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: pct >= 80 ? C.green : pct >= 50 ? C.accent : C.red,
                    borderRadius: 100, transition: "width .6s",
                  }} />
                )}
              </div>
              {pct !== null && (
                <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>
                  {pct}% success rate
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Motivation */}
      <div style={{
        ...card, padding: 28,
        background: "linear-gradient(135deg, rgba(245,166,35,0.08), rgba(78,205,196,0.05))",
        border: "1px solid rgba(245,166,35,0.2)",
      }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 22, fontWeight: 700, marginBottom: 10,
        }}>
          {rate >= 80 ? <><FiAward size={24} /> Excellent work!</> : rate >= 50 ? <><FiTarget size={24} /> Keep pushing!</> : <><FiSun size={24} /> Every day is a fresh start!</>}
        </div>
        <p style={{ color: C.muted, fontSize: 14, lineHeight: 1.7 }}>
          {rate >= 80
            ? `${rate}% consistency — that's top tier. Keep that standard.`
            : rate >= 50
            ? "A few more disciplined days and you'll have a real habit forming."
            : `${total - elapsed} days left. Every single day counts. Start fresh today.`}
        </p>
        <div style={{ marginTop: 14, fontSize: 13, color: C.teal }}>
          {total - elapsed > 0
            ? <><FiClock size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} />{total - elapsed} days remaining in your challenge</>
            : <><FiCheckCircle size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} />Challenge complete!</>}
        </div>
      </div>
    </div>
  );
}

function Ring({ pct, label, sub, color }) {
  const r    = 52;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ ...card, padding: 26, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={124} height={124}>
        <circle cx={62} cy={62} r={r} fill="none" stroke={C.card2} strokeWidth={10} />
        <circle
          cx={62} cy={62} r={r} fill="none"
          stroke={color} strokeWidth={10}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct / 100)}
          strokeLinecap="round"
          transform="rotate(-90 62 62)"
          style={{ transition: "stroke-dashoffset .8s ease" }}
        />
        <text x={62} y={58} textAnchor="middle" fill={C.text} fontSize={18} fontWeight={700} fontFamily="'Playfair Display', serif">{label}</text>
        <text x={62} y={76} textAnchor="middle" fill={C.muted} fontSize={11} fontFamily="'DM Sans', sans-serif">{sub}</text>
      </svg>
    </div>
  );
}

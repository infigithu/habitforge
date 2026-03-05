// src/components/ProgressReport.jsx
import { C, s } from "../theme";

export default function ProgressReport({ data, goals }) {
  const streakData = data?.streakData || {};
  const allDays    = Object.keys(streakData);
  const totalDone  = allDays.filter(d => streakData[d] === "done").length;
  const totalDays  = allDays.length;
  const successRate = totalDays > 0 ? Math.round((totalDone / totalDays) * 100) : 0;

  const challengeStart    = data?.challengeStart ? new Date(data.challengeStart) : new Date();
  const totalChallengeDays = data?.challengeDays || 30;
  const elapsed = Math.max(1, Math.floor((new Date() - challengeStart) / 86400000) + 1);
  const daysPct = Math.min(100, Math.round((elapsed / totalChallengeDays) * 100));

  const goalsDone  = goals.filter(g => g.done).length;
  const goalsPct   = goals.length > 0 ? Math.round((goalsDone / goals.length) * 100) : 0;

  // Week breakdown
  const weeks = Array.from({ length: Math.ceil(totalChallengeDays / 7) }, (_, w) => {
    const startDay = w * 7 + 1;
    const endDay   = Math.min((w + 1) * 7, totalChallengeDays);
    let doneC = 0, total = 0;
    for (let d = startDay; d <= endDay; d++) {
      const dt = new Date(challengeStart);
      dt.setDate(dt.getDate() + d - 1);
      const key = dt.toISOString().split("T")[0];
      const today = new Date().toISOString().split("T")[0];
      if (key <= today) {
        total++;
        if (streakData[key] === "done") doneC++;
      }
    }
    const isCurrentWeek = elapsed >= startDay && elapsed <= endDay;
    const pct = total > 0 ? Math.round((doneC / total) * 100) : null;
    return { w: w + 1, doneC, total, pct, isCurrentWeek };
  });

  return (
    <div className="animate-in">
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 900, marginBottom: 6 }}>📊 Progress Report</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>A clear picture of your journey so far.</p>

      {/* Circular charts */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: 16, marginBottom: 26 }}>
        <CircleChart pct={daysPct} label={`Day ${elapsed}/${totalChallengeDays}`} sublabel="Challenge Progress" color={C.accent} />
        <CircleChart pct={successRate} label={`${successRate}%`} sublabel="Consistency Rate" color={C.green} />
        <CircleChart pct={goalsPct} label={`${goalsDone}/${goals.length}`} sublabel="Today's Goals" color={C.teal} />
      </div>

      {/* Week-by-week */}
      <div style={{ ...s.card, padding: 28, marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 22 }}>
          Week-by-Week Breakdown
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {weeks.map(({ w, doneC, total, pct, isCurrentWeek }) => (
            <div key={w}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: isCurrentWeek ? C.accent : C.text }}>
                    Week {w}
                  </span>
                  {isCurrentWeek && (
                    <span style={{ ...s.tag("rgba(245,166,35,0.12)", C.accent), fontSize: 10 }}>CURRENT</span>
                  )}
                </div>
                <span style={{ fontSize: 13, color: C.muted }}>
                  {pct !== null ? `${doneC}/${total} days` : "Upcoming"}
                </span>
              </div>
              <div style={{ background: C.card2, borderRadius: 100, height: 8, overflow: "hidden" }}>
                {pct !== null && (
                  <div style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: pct >= 80 ? C.green : pct >= 50 ? C.accent : C.red,
                    borderRadius: 100,
                    transition: "width .6s ease",
                  }} />
                )}
              </div>
              {pct !== null && (
                <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>{pct}% success rate</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Motivational card */}
      <div style={{
        ...s.card, padding: 28,
        background: `linear-gradient(135deg, rgba(245,166,35,0.08), rgba(78,205,196,0.05))`,
        border: `1px solid rgba(245,166,35,0.2)`,
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 10 }}>
          {successRate >= 80 ? "🏆 Excellent work!" : successRate >= 50 ? "💪 Keep pushing!" : "🌱 Every day is a new start!"}
        </div>
        <p style={{ color: C.muted, fontSize: 14, lineHeight: 1.7 }}>
          {successRate >= 80
            ? `You've been consistent ${successRate}% of the time — that's the top tier. Keep that standard.`
            : successRate >= 50
            ? `You're past the halfway mark in consistency. A few more disciplined days and you'll have a real habit.`
            : `You've got ${totalChallengeDays - elapsed} days left. Every single day from here counts. Start a new streak today.`}
        </p>
        <div style={{ marginTop: 16, fontSize: 13, color: C.teal }}>
          {totalChallengeDays - elapsed > 0
            ? `⏳ ${totalChallengeDays - elapsed} days remaining in your challenge`
            : "✅ Challenge complete!"}
        </div>
      </div>
    </div>
  );
}

function CircleChart({ pct, label, sublabel, color }) {
  const r   = 54;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  return (
    <div style={{ ...s.card, padding: 28, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={130} height={130} style={{ overflow: "visible" }}>
        <circle cx={65} cy={65} r={r} fill="none" stroke={C.card2} strokeWidth={10} />
        <circle
          cx={65} cy={65} r={r} fill="none"
          stroke={color} strokeWidth={10}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 65 65)"
          style={{ transition: "stroke-dashoffset .8s ease" }}
        />
        <text x={65} y={61} textAnchor="middle" fill={C.text} fontSize={20} fontWeight={700} fontFamily="'Playfair Display', serif">{label}</text>
        <text x={65} y={79} textAnchor="middle" fill={C.muted} fontSize={11} fontFamily="'DM Sans', sans-serif">{pct}%</text>
      </svg>
      <div style={{ fontSize: 13, color: C.muted, marginTop: 8, textAlign: "center" }}>{sublabel}</div>
    </div>
  );
}

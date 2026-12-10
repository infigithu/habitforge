import { C, F, card, tag, tint, h1, h2, eyebrow, pageSub } from "../theme.js";
import { FiClock, FiCheckCircle } from "react-icons/fi";
import { todayKey, challengeDay, addDays } from "../utils/dates.js";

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

  const headline = rate >= 80 ? "Excellent work." : rate >= 50 ? "Keep pushing." : "Fresh start today.";

  return (
    <div className="fade-up">
      <div style={{ ...eyebrow, marginBottom: 12 }}>Report</div>
      <h1 style={h1}>Progress</h1>
      <p style={pageSub}>Your journey so far.</p>

      {/* Rings */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap: 12, marginBottom: 16,
      }}>
        <Ring pct={dayPct}  label={`Day ${elapsed}`}             sub={`of ${total}`}   color={C.accent} />
        <Ring pct={rate}    label={`${rate}%`}                   sub="consistency"     color={C.ink}    />
        <Ring pct={goalPct} label={`${goalDone}/${goals.length}`} sub="today's goals"  color={C.teal}   />
      </div>

      {/* Week breakdown */}
      <div style={{ ...card, padding: 28, marginBottom: 16 }}>
        <h2 style={{ ...h2, marginBottom: 24 }}>Week by week</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {weeks.map(({ w, doneW, totalW, pct, isCurrent }) => (
            <div key={w}>
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: 8,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ ...h2, fontSize: 20 }}>Week {w}</span>
                  {isCurrent && <span style={tag(C.yellow, C.ink)}>Now</span>}
                </div>
                <span style={{ fontSize: 13, color: C.muted }}>
                  {pct !== null ? `${doneW}/${totalW} days · ${pct}%` : "Upcoming"}
                </span>
              </div>
              <div style={{
                background: C.card2, borderRadius: 999,
                height: 10, overflow: "hidden",
              }}>
                {pct !== null && (
                  <div style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: pct >= 80 ? C.ink : pct >= 50 ? C.accent : C.red,
                    borderRadius: 999, transition: "width .6s",
                  }} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Motivation */}
      <div style={{ ...card, padding: "28px 32px", background: C.lavender, border: "none" }}>
        <div style={{ ...eyebrow, color: tint(C.ink, 0.6), marginBottom: 10 }}>Verdict</div>
        <div style={{ ...h1, fontSize: "clamp(36px, 5vw, 52px)", marginBottom: 10 }}>{headline}</div>
        <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 560 }}>
          {rate >= 80
            ? `${rate}% consistency — that's top tier. Keep that standard.`
            : rate >= 50
            ? "A few more disciplined days and you'll have a real habit forming."
            : `${total - elapsed} days left. Every single day counts. Start fresh today.`}
        </p>
        <div style={{ marginTop: 18 }}>
          <span style={{ ...tag(C.ink, "#fff"), fontSize: 13, padding: "8px 14px" }}>
            {total - elapsed > 0
              ? <><FiClock size={13} />{total - elapsed} days remaining</>
              : <><FiCheckCircle size={13} />Challenge complete!</>}
          </span>
        </div>
      </div>
    </div>
  );
}

function Ring({ pct, label, sub, color }) {
  const r    = 54;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ ...card, padding: 26, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={132} height={132} role="img" aria-label={`${label} ${sub}`}>
        <circle cx={66} cy={66} r={r} fill="none" stroke={C.card2} strokeWidth={9} />
        <circle
          cx={66} cy={66} r={r} fill="none"
          stroke={color} strokeWidth={9}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct / 100)}
          strokeLinecap="round"
          transform="rotate(-90 66 66)"
          style={{ transition: "stroke-dashoffset .8s ease" }}
        />
        <text x={66} y={68} textAnchor="middle" fill={C.ink} fontSize={30} fontWeight={800} fontFamily={F.display}>{label}</text>
        <text x={66} y={86} textAnchor="middle" fill={C.muted} fontSize={11} fontFamily={F.sans}>{sub}</text>
      </svg>
    </div>
  );
}

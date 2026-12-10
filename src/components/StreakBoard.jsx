import { C, card, btnPrimary, btnGhost, tag, tint, h1, h2, eyebrow, num, pageSub } from "../theme.js";
import { FiCheck, FiX, FiCheckCircle } from "react-icons/fi";
import { FaFire } from "react-icons/fa";
import { todayKey, addDays, calcStreak, calcBest } from "../utils/dates.js";

const TODAY = todayKey();

export default function StreakBoard({ streakData, onMarkDay, todayMarked }) {
  const sd      = streakData || {};
  const streak  = calcStreak(sd);
  const longest = calcBest(sd);
  const done    = Object.values(sd).filter(v => v === "done").length;
  const missed  = Object.values(sd).filter(v => v === "missed").length;

  // Last 90 days for contribution graph
  const boxes = Array.from({ length: 90 }, (_, i) => {
    const k = addDays(TODAY, -(89 - i));
    return {
      key: k,
      status: sd[k] || (k === TODAY ? "today" : k > TODAY ? "future" : "empty"),
    };
  });

  const boxBg = {
    done:   C.ink,
    missed: tint(C.red, 0.45),
    today:  C.yellow,
  };

  return (
    <div className="fade-up">
      <div style={{ ...eyebrow, marginBottom: 12 }}>Consistency</div>
      <h1 style={h1}>Streak board</h1>
      <p style={pageSub}>Your consistency, day by day.</p>

      {/* Hero: black panel, giant yellow number */}
      <div style={{
        ...card, background: C.ink, border: "none", color: "#fff",
        padding: "36px clamp(24px, 4vw, 44px)",
        marginBottom: 16,
        display: "flex", flexWrap: "wrap", alignItems: "flex-end",
        justifyContent: "space-between", gap: 28,
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, ...eyebrow, color: "rgba(255,255,255,0.55)" }}>
            <FaFire color={C.yellow} /> Current streak
          </div>
          <div style={{ ...num("clamp(120px, 18vw, 180px)", C.yellow), lineHeight: 0.85, marginTop: 16 }}>
            {streak}
          </div>
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>
            {streak === 1 ? "day" : "days"} in a row
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[
            { v: done,    l: "Done"   },
            { v: missed,  l: "Missed" },
            { v: longest, l: "Best"   },
          ].map((x, i) => (
            <div key={i} style={{
              border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18,
              padding: "14px 20px", minWidth: 96,
            }}>
              <div style={num(40, "#fff")}>{x.v}</div>
              <div style={{ ...eyebrow, color: "rgba(255,255,255,0.5)", marginTop: 6 }}>{x.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Manual mark */}
      <div style={{
        ...card, padding: "24px 28px", marginBottom: 16,
        display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <h2 style={{ ...h2, marginBottom: 6 }}>Mark today</h2>
          <p style={{ color: C.muted, fontSize: 14, lineHeight: 1.5 }}>
            Be honest — the streak only counts if you actually showed up.
          </p>
        </div>
        {!todayMarked ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              style={btnPrimary}
              onClick={() => onMarkDay(TODAY, "done")}
              onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            ><FiCheck size={16} /> Yes, I showed up</button>
            <button
              style={btnGhost}
              onClick={() => onMarkDay(TODAY, "missed")}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = C.red;
                e.currentTarget.style.color = C.red;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = C.line;
                e.currentTarget.style.color = C.ink;
              }}
            ><FiX size={16} /> I missed today</button>
          </div>
        ) : (
          <span style={{ ...tag(C.yellow, C.ink), fontSize: 13, padding: "8px 14px" }}>
            <FiCheckCircle size={15} /> Today is logged
          </span>
        )}
      </div>

      {/* 90-day graph */}
      <div style={{ ...card, padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20 }}>
          <h2 style={h2}>Last 90 days</h2>
          <span style={eyebrow}>{done} done</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {boxes.map(({ key, status }, i) => (
            <div
              key={i}
              title={`${key}: ${status}`}
              style={{
                width: 16, height: 16, borderRadius: 5,
                background: boxBg[status] || C.card2,
                outline: status === "today" ? `1.5px solid ${C.ink}` : "none",
                transition: "transform .12s",
                cursor: "default",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.35)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            />
          ))}
        </div>
        <div style={{ display: "flex", gap: 18, marginTop: 18, flexWrap: "wrap" }}>
          {[
            { c: boxBg.done,   l: "Done"   },
            { c: boxBg.missed, l: "Missed" },
            { c: boxBg.today,  l: "Today"  },
            { c: C.card2,      l: "Empty"  },
          ].map((x, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center",
              gap: 6, fontSize: 12, color: C.muted,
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

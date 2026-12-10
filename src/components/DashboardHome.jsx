import { C, QUOTES, card, btnPrimary, btnGhost, tag, tint, h1, h2, eyebrow, num, pageSub } from "../theme.js";
import { FiCheck, FiArrowRight, FiClock, FiX } from "react-icons/fi";
import { FaFire } from "react-icons/fa";
import { todayKey, challengeDay, addDays, calcStreak } from "../utils/dates.js";
import GoalIcon from "./GoalIcon.jsx";

const TODAY = todayKey();
const HOUR  = new Date().getHours();
const GREETING = HOUR < 12 ? "Good Morning" : HOUR < 17 ? "Good Afternoon" : "Good Evening";
const QUOTE = QUOTES[Math.floor(Math.random() * QUOTES.length)];
const DATE_LABEL = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

export default function DashboardHome({ data, goals, onToggleGoal, onMarkDay, onNavigate, todayMarked }) {
  const sd         = data?.streakData || {};
  const allKeys    = Object.keys(sd);
  const totalDone  = allKeys.filter(k => sd[k] === "done").length;
  const totalDays  = allKeys.length;
  const rate       = totalDays > 0 ? Math.round((totalDone / totalDays) * 100) : 0;
  const streak     = calcStreak(sd);

  const start   = data?.challengeStart || TODAY;
  const elapsed = challengeDay(data?.challengeStart);
  const total   = data?.challengeDays || 30;

  const doneCt = goals.filter(g => g.done).length;
  const pct    = goals.length > 0 ? Math.round((doneCt / goals.length) * 100) : 0;

  const stats = [
    { label: "Today's goals", value: `${doneCt}/${goals.length}`, dot: C.teal   },
    { label: "Success rate",  value: `${rate}%`,                  dot: C.purple },
    { label: "Challenge",     value: `Day ${elapsed}`,            dot: C.accent },
  ];

  // Journey boxes
  const boxes = Array.from({ length: total }, (_, i) => {
    const k = addDays(start, i);
    return {
      day: i + 1,
      isToday: k === TODAY,
      isFuture: k > TODAY,
      status: sd[k],
    };
  });

  return (
    <div className="fade-up">

      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div style={{ ...eyebrow, marginBottom: 12 }}>{DATE_LABEL}</div>
        <h1 style={h1}>{GREETING}</h1>
        <p style={{ ...pageSub, marginBottom: 0 }}>“{QUOTE}”</p>
      </div>

      {/* Stats row — streak gets the black hero tile */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
        gap: 12, marginBottom: 16,
      }}>
        <div style={{ ...card, background: C.ink, border: "none", padding: "20px 22px", color: "#fff" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ ...eyebrow, color: "rgba(255,255,255,0.55)" }}>Current streak</span>
            <FaFire size={16} color={C.yellow} />
          </div>
          <div style={{ ...num(60, C.yellow), marginTop: 18 }}>
            {streak}<span style={{ fontSize: 26, marginLeft: 4 }}>days</span>
          </div>
        </div>
        {stats.map((s, i) => (
          <div key={i} style={{ ...card, padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={eyebrow}>{s.label}</span>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot }} />
            </div>
            <div style={{ ...num(60), marginTop: 18 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Today card — WIP-style yellow call to action */}
      <div style={{
        ...card, background: C.yellow, border: "none",
        padding: "26px 28px", marginBottom: 40,
        display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 24, alignItems: "center",
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 14 }}>
            <span style={h2}>Today's progress</span>
            <span style={num(26)}>{pct}%</span>
          </div>
          <div style={{ background: tint(C.ink, 0.12), borderRadius: 999, height: 10, overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${pct}%`,
              background: C.ink, borderRadius: 999,
              transition: "width .6s ease",
            }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {!todayMarked ? (
            <>
              <button
                style={btnPrimary}
                onClick={() => onMarkDay(TODAY, "done")}
                onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              ><FiCheck size={16} /> Mark day complete</button>
              <button
                style={{ ...btnGhost, borderColor: tint(C.ink, 0.3) }}
                onClick={() => onMarkDay(TODAY, "missed")}
                onMouseEnter={e => { e.currentTarget.style.background = tint(C.ink, 0.08); }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
              ><FiX size={16} /> Missed</button>
            </>
          ) : (
            <span style={{ ...tag(C.ink, "#fff"), fontSize: 13, padding: "8px 14px" }}>
              <FiCheck size={14} /> Day logged
            </span>
          )}
        </div>
      </div>

      {/* Goals mini grid */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "flex-end", marginBottom: 16,
      }}>
        <h2 style={h2}>Today's goals</h2>
        <button
          style={{ ...btnGhost, padding: "7px 14px", fontSize: 13 }}
          onClick={() => onNavigate("goals")}
          onMouseEnter={e => { e.currentTarget.style.background = C.card; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >View all <FiArrowRight size={13} /></button>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 12, marginBottom: 40,
      }}>
        {goals.slice(0, 6).map(g => (
          <MiniGoalCard key={g.id} goal={g} onToggle={() => onToggleGoal(g.id)} />
        ))}
      </div>

      {/* Journey */}
      <div style={{ ...card, padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20, flexWrap: "wrap", gap: 8 }}>
          <h2 style={h2}>{total}-day journey</h2>
          <span style={eyebrow}>{totalDone} done · {Math.max(0, total - elapsed)} to go</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {boxes.map(({ day, isToday, isFuture, status }) => {
            let bg = C.card2, color = C.muted2, border = "1px solid transparent";
            if (isToday)                 { bg = C.yellow; color = C.ink; border = `1.5px solid ${C.ink}`; }
            else if (status === "done")  { bg = C.ink; color = "#fff"; }
            else if (status === "missed"){ bg = tint(C.red, 0.12); color = C.red; }
            else if (isFuture)           { bg = "transparent"; border = `1px dashed ${C.line}`; }
            return (
              <div
                key={day}
                title={`Day ${day}`}
                style={{
                  width: 34, height: 34, borderRadius: 11,
                  background: bg, border, color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 600,
                  transition: "transform .12s",
                  cursor: "default",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.15)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >{day}</div>
            );
          })}
        </div>
        {/* Legend */}
        <div style={{ display: "flex", gap: 18, marginTop: 18, flexWrap: "wrap" }}>
          {[
            { bg: C.ink,              l: "Done"    },
            { bg: tint(C.red, 0.35),  l: "Missed"  },
            { bg: C.yellow,           l: "Today"   },
            { bg: C.card2,            l: "Pending" },
          ].map((x, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center",
              gap: 6, fontSize: 12, color: C.muted,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: x.bg }} />
              {x.l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniGoalCard({ goal, onToggle }) {
  const done = goal.done;
  return (
    <div
      onClick={onToggle}
      style={{
        ...card,
        background: done ? C.ink : C.card,
        border: done ? `1px solid ${C.ink}` : card.border,
        color: done ? "#fff" : C.text,
        padding: 18,
        cursor: "pointer", transition: "transform .2s, background .2s",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <GoalIcon name={goal.icon} inverted={done} />
        <div style={{
          width: 24, height: 24, borderRadius: "50%",
          border: `1.5px solid ${done ? C.yellow : C.line}`,
          background: done ? C.yellow : "transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: C.ink, transition: "all .2s",
        }}>
          {done && <FiCheck size={13} strokeWidth={3} />}
        </div>
      </div>
      <div style={{
        fontWeight: 600, fontSize: 15, marginTop: 14,
        textDecoration: done ? "line-through" : "none",
        textDecorationColor: "rgba(255,255,255,0.4)",
      }}>{goal.title}</div>
      <div style={{ fontSize: 13, color: done ? "rgba(255,255,255,0.55)" : C.muted, marginTop: 4, lineHeight: 1.45 }}>{goal.desc}</div>
      <div style={{ marginTop: 12 }}>
        <span style={tag(done ? "rgba(255,255,255,0.1)" : C.card2, done ? "#fff" : C.ink)}>
          <FiClock size={11} />{goal.time}
        </span>
      </div>
    </div>
  );
}

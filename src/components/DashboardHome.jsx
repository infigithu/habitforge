import { C, QUOTES, card, btnPrimary, btnGhost, tag } from "../theme.js";
import { FiTrendingUp, FiCheck, FiBarChart2, FiCalendar, FiSmile, FiMeh, FiCode, FiBox, FiMonitor, FiBook, FiType, FiEdit, FiStar } from "react-icons/fi";

const TODAY = new Date().toISOString().split("T")[0];
const HOUR  = new Date().getHours();
const GREETING = HOUR < 12 ? "Good Morning" : HOUR < 17 ? "Good Afternoon" : "Good Evening";
const QUOTE = QUOTES[Math.floor(Math.random() * QUOTES.length)];

const iconFor = (key) => {
  switch(key) {
    case "code": return <FiCode size={26} color={C.accent} />;
    case "puzzle": return <FiBox size={26} color={C.accent} />;
    case "monitor": return <FiMonitor size={26} color={C.accent} />;
    case "book": return <FiBook size={26} color={C.accent} />;
    case "keyboard": return <FiType size={26} color={C.accent} />;
    case "edit": return <FiEdit size={26} color={C.accent} />;
    default: return <FiStar size={26} color={C.accent} />;
  }
};

function calcStreak(sd = {}) {
  let count = 0;
  const d = new Date();
  d.setDate(d.getDate() - 1);
  while (true) {
    const k = d.toISOString().split("T")[0];
    if (sd[k] === "done") { count++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return count;
}

export default function DashboardHome({ data, goals, onToggleGoal, onMarkDay, onNavigate, todayMarked }) {
  const sd         = data?.streakData || {};
  const allKeys    = Object.keys(sd);
  const totalDone  = allKeys.filter(k => sd[k] === "done").length;
  const totalDays  = allKeys.length;
  const rate       = totalDays > 0 ? Math.round((totalDone / totalDays) * 100) : 0;
  const streak     = calcStreak(sd);

  const start   = data?.challengeStart ? new Date(data.challengeStart) : new Date();
  const elapsed = Math.max(1, Math.floor((new Date() - start) / 86400000) + 1);
  const total   = data?.challengeDays || 30;

  const doneCt = goals.filter(g => g.done).length;
  const pct    = goals.length > 0 ? Math.round((doneCt / goals.length) * 100) : 0;

  const stats = [
    { label: "Current Streak",  value: `${streak}d`,      icon: <FiTrendingUp size={22} color={C.accent} />, color: C.accent  },
    { label: "Today's Goals",   value: `${doneCt}/${goals.length}`, icon: <FiCheck size={22} color={C.teal} />, color: C.teal   },
    { label: "Success Rate",    value: `${rate}%`,         icon: <FiBarChart2 size={22} color={C.purple} />, color: C.purple  },
    { label: "Challenge Day",   value: `Day ${elapsed}`,  icon: <FiCalendar size={22} color={C.pink} />, color: C.pink    },
  ];

  // 30-day boxes
  const boxes = Array.from({ length: total }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const k = d.toISOString().split("T")[0];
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
      <div style={{ marginBottom: 30 }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 32, fontWeight: 900, marginBottom: 6,
        }}>
          {GREETING} <FiSmile size={24} />
        </h1>
        <p style={{ color: C.muted, fontSize: 14, fontStyle: "italic" }}>"{QUOTE}"</p>
      </div>

      {/* Stats row */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(148px, 1fr))",
        gap: 14, marginBottom: 24,
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{ ...card, padding: "20px 16px" }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 26, fontWeight: 700, color: s.color,
            }}>{s.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress card */}
      <div style={{ ...card, padding: 24, marginBottom: 22 }}>
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 12,
        }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 18, fontWeight: 700,
          }}>Today's Progress</span>
          <span style={{ fontSize: 13, color: C.muted }}>{pct}%</span>
        </div>

        {/* Bar */}
        <div style={{
          background: C.card2, borderRadius: 100,
          height: 10, overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${C.accent}, ${C.teal})`,
            borderRadius: 100,
            transition: "width .6s ease",
          }} />
        </div>

        {/* Mark buttons */}
        <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
          {!todayMarked ? (
            <>
              <button
                style={btnPrimary}
                onClick={() => onMarkDay(TODAY, "done")}
                onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              ><FiTrendingUp size={16} /> Mark Day Complete</button>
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
              ><FiMeh size={16} /> Mark Missed</button>
            </>
          ) : (
            <span style={{ fontSize: 14, color: C.green }}><FiCheck size={14} color={C.green} /> Day logged!</span>
          )}
        </div>
      </div>

      {/* Goals mini grid */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: 14,
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 20, fontWeight: 700,
        }}>Today's Goals</h2>
        <button
          style={{ ...btnGhost, padding: "6px 14px", fontSize: 12 }}
          onClick={() => onNavigate("goals")}
        >View all →</button>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
        gap: 12, marginBottom: 26,
      }}>
        {goals.slice(0, 6).map(g => (
          <MiniGoalCard key={g.id} goal={g} onToggle={() => onToggleGoal(g.id)} />
        ))}
      </div>

      {/* 30-day fill boxes */}
      <div style={{ ...card, padding: 24 }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 18, fontWeight: 700, marginBottom: 16,
        }}>{total}-Day Journey</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {boxes.map(({ day, isToday, isFuture, status }) => {
            const bg = isToday    ? C.accent
              : status === "done"   ? C.green
              : status === "missed" ? C.red
              : isFuture            ? "rgba(255,255,255,0.04)"
              : C.card2;
            return (
              <div
                key={day}
                title={`Day ${day}`}
                style={{
                  width: 30, height: 30, borderRadius: 7,
                  background: bg,
                  border: isToday ? `2px solid ${C.accent}` : "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, color: "rgba(255,255,255,0.5)",
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "transform .12s",
                  cursor: "default",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.25)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >{day}</div>
            );
          })}
        </div>
        {/* Legend */}
        <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
          {[
            { c: C.green,  l: "Done"    },
            { c: C.red,    l: "Missed"  },
            { c: C.accent, l: "Today"   },
            { c: C.card2,  l: "Pending" },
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

function MiniGoalCard({ goal, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: goal.done ? "rgba(34,197,94,0.07)" : C.card,
        border: `1px solid ${goal.done ? "rgba(34,197,94,0.25)" : C.border}`,
        borderRadius: 14, padding: 18,
        cursor: "pointer", transition: "all .2s",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 26 }}>{iconFor(goal.icon)}</span>
        <div style={{
          width: 22, height: 22, borderRadius: "50%",
          border: `2px solid ${goal.done ? C.green : C.muted}`,
          background: goal.done ? C.green : "transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, color: "#fff", transition: "all .2s",
        }}>
          {goal.done && "✓"}
        </div>
      </div>
      <div style={{
        fontWeight: 600, fontSize: 14, marginTop: 10,
        color: goal.done ? C.green : C.text,
      }}>{goal.title}</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{goal.desc}</div>
      <div style={{ marginTop: 10 }}>
        <span style={tag("rgba(245,166,35,0.1)", C.accent)}>⏱ {goal.time}</span>
      </div>
    </div>
  );
}

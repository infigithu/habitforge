// src/components/CalendarView.jsx
import { useState } from "react";
import { C, MONTHS, DAYS_SHORT, s } from "../theme";

const todayStr = new Date().toISOString().split("T")[0];

export default function CalendarView({ streakData, onToggleDay }) {
  const now = new Date();
  const [year,  setYear]  = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay    = new Date(year, month, 1).getDay();

  const doneDays   = Object.keys(streakData).filter(d => streakData[d] === "done"   && d.startsWith(`${year}-${String(month+1).padStart(2,"0")}`)).length;
  const missedDays = Object.keys(streakData).filter(d => streakData[d] === "missed" && d.startsWith(`${year}-${String(month+1).padStart(2,"0")}`)).length;

  return (
    <div className="animate-in">
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 900, marginBottom: 6 }}>📅 Monthly Calendar</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>Click any past day to toggle done / missed.</p>

      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "start" }}>
        {/* Calendar card */}
        <div style={{ ...s.card, padding: 28, width: 360 }}>
          {/* Nav */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
            <button style={{ ...s.btnGhost, padding: "6px 14px" }} onClick={prevMonth}>◀</button>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>
              {MONTHS[month]} {year}
            </span>
            <button style={{ ...s.btnGhost, padding: "6px 14px" }} onClick={nextMonth}>▶</button>
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 6 }}>
            {DAYS_SHORT.map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: 11, color: C.muted, fontWeight: 600, padding: "4px 0" }}>{d}</div>
            ))}
          </div>

          {/* Day cells */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
            {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const dateStr = `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
              const st = streakData[dateStr];
              const isToday  = dateStr === todayStr;
              const isPast   = dateStr <= todayStr;

              let bg = "transparent", color = C.text, border = "none";
              if (isToday)           { border = `2px solid ${C.accent}`; color = C.accent; }
              else if (st === "done")   { bg = `rgba(34,197,94,0.18)`;  color = C.green; border = `1px solid rgba(34,197,94,0.4)`; }
              else if (st === "missed") { bg = `rgba(239,68,68,0.12)`;  color = C.red; }

              return (
                <div
                  key={day}
                  onClick={() => isPast && onToggleDay(dateStr, st)}
                  style={{
                    width: 38, height: 38,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    borderRadius: "50%",
                    background: bg, color, border,
                    fontSize: 13, fontWeight: isToday ? 700 : 400,
                    cursor: isPast ? "pointer" : "default",
                    opacity: isPast ? 1 : 0.3,
                    transition: "all .15s",
                  }}
                  onMouseEnter={e => { if (isPast) e.currentTarget.style.background = bg || C.card2; }}
                  onMouseLeave={e => { e.currentTarget.style.background = bg; }}
                >{day}</div>
              );
            })}
          </div>

          {/* Month summary */}
          <div style={{
            marginTop: 20, display: "flex", gap: 12, justifyContent: "center",
            padding: "12px", background: C.card2, borderRadius: 10,
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.green, fontFamily: "'Playfair Display', serif" }}>{doneDays}</div>
              <div style={{ fontSize: 11, color: C.muted }}>Done</div>
            </div>
            <div style={{ width: 1, background: C.border }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.red, fontFamily: "'Playfair Display', serif" }}>{missedDays}</div>
              <div style={{ fontSize: 11, color: C.muted }}>Missed</div>
            </div>
            <div style={{ width: 1, background: C.border }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.muted2, fontFamily: "'Playfair Display', serif" }}>{daysInMonth - doneDays - missedDays}</div>
              <div style={{ fontSize: 11, color: C.muted }}>Pending</div>
            </div>
          </div>
        </div>

        {/* Legend & tips */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ ...s.card, padding: 22 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Legend</h3>
            {[
              { c: C.green,  bg: "rgba(34,197,94,0.18)",  l: "Done",    d: "You studied this day!" },
              { c: C.red,    bg: "rgba(239,68,68,0.12)",  l: "Missed",  d: "Logged as skipped" },
              { c: C.accent, bg: "transparent",            l: "Today",   d: "Current day" },
              { c: C.muted,  bg: "transparent",            l: "Pending", d: "Future or unmarked" },
            ].map((x, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: x.bg, border: `1px solid ${x.c}`, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: x.c }}>{x.l}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{x.d}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            ...s.card, padding: 22,
            background: `linear-gradient(135deg, rgba(245,166,35,0.08), rgba(78,205,196,0.04))`,
            border: `1px solid rgba(245,166,35,0.2)`,
          }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>💡</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Tip</h3>
            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>
              Missing one day doesn't break the habit. Missing two days in a row does.
              Never skip twice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

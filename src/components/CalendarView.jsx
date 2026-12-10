import { useState } from "react";
import { C, MONTHS, DAY_LABELS, card, btnGhost } from "../theme.js";
import { FiCalendar, FiZap } from "react-icons/fi";
import { todayKey } from "../utils/dates.js";

const TODAY = todayKey();

export default function CalendarView({ streakData, onToggleDay }) {
  const now = new Date();
  const [year,  setYear]  = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const sd = streakData || {};

  function prev() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function next() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay    = new Date(year, month, 1).getDay();
  const prefix      = `${year}-${String(month + 1).padStart(2, "0")}`;

  const doneCt   = Object.keys(sd).filter(k => k.startsWith(prefix) && sd[k] === "done").length;
  const missedCt = Object.keys(sd).filter(k => k.startsWith(prefix) && sd[k] === "missed").length;

  return (
    <div className="fade-up">
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 32, fontWeight: 900, marginBottom: 6,
      }}><FiCalendar size={32} /> Monthly Calendar</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>
        Click any past day to toggle done / missed.
      </p>

      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>

        {/* Calendar */}
        <div style={{ ...card, padding: 28, width: 360, flexShrink: 0 }}>
          {/* Month nav */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: 20,
          }}>
            <button style={{ ...btnGhost, padding: "6px 14px" }} onClick={prev}>◀</button>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20, fontWeight: 700,
            }}>{MONTHS[month]} {year}</span>
            <button style={{ ...btnGhost, padding: "6px 14px" }} onClick={next}>▶</button>
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 6 }}>
            {DAY_LABELS.map(d => (
              <div key={d} style={{
                textAlign: "center", fontSize: 10,
                color: C.muted, fontWeight: 600, padding: "4px 0",
              }}>{d}</div>
            ))}
          </div>

          {/* Days */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 3 }}>
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day     = i + 1;
              const dateStr = `${prefix}-${String(day).padStart(2, "0")}`;
              const st      = sd[dateStr];
              const isToday = dateStr === TODAY;
              const isPast  = dateStr <= TODAY;

              let bg = "transparent", color = C.muted2, border = "none";
              if (isToday) {
                border = `2px solid ${C.accent}`;
                color  = C.accent;
              } else if (st === "done") {
                bg     = "rgba(34,197,94,0.18)";
                color  = C.green;
                border = "1px solid rgba(34,197,94,0.35)";
              } else if (st === "missed") {
                bg    = "rgba(239,68,68,0.12)";
                color = C.red;
              }

              return (
                <div
                  key={day}
                  onClick={() => isPast && onToggleDay(dateStr, st)}
                  style={{
                    width: 38, height: 38,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    borderRadius: "50%",
                    background: bg, color, border,
                    fontSize: 13,
                    fontWeight: isToday ? 700 : 400,
                    cursor: isPast ? "pointer" : "default",
                    opacity: isPast ? 1 : 0.3,
                    transition: "all .12s",
                  }}
                  onMouseEnter={e => { if (isPast) e.currentTarget.style.background = bg || C.card2; }}
                  onMouseLeave={e => { e.currentTarget.style.background = bg; }}
                >{day}</div>
              );
            })}
          </div>

          {/* Month summary */}
          <div style={{
            marginTop: 18,
            display: "flex", gap: 12, justifyContent: "center",
            padding: 12, background: C.card2, borderRadius: 10,
          }}>
            {[
              { v: doneCt,   l: "Done",    c: C.green  },
              { v: missedCt, l: "Missed",  c: C.red    },
              { v: daysInMonth - doneCt - missedCt, l: "Pending", c: C.muted2 },
            ].map((x, i) => (
              <div key={i} style={{ textAlign: "center", flex: 1 }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 22, fontWeight: 700, color: x.c,
                }}>{x.v}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{x.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, minWidth: 240 }}>
          <div style={{ ...card, padding: 22 }}>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 16, fontWeight: 700, marginBottom: 14,
            }}>Legend</h3>
            {[
              { c: C.green,  bg: "rgba(34,197,94,0.18)",  l: "Done",    d: "You studied this day"    },
              { c: C.red,    bg: "rgba(239,68,68,0.12)",  l: "Missed",  d: "Logged as skipped"       },
              { c: C.accent, bg: "transparent",            l: "Today",   d: "Current day"             },
              { c: C.muted2, bg: "transparent",            l: "Pending", d: "Not yet logged / future" },
            ].map((x, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center",
                gap: 10, marginBottom: 10,
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: x.bg,
                  border: `1px solid ${x.c}`,
                  flexShrink: 0,
                }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: x.c }}>{x.l}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{x.d}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            ...card, padding: 22,
            background: "linear-gradient(135deg, rgba(245,166,35,0.08), rgba(78,205,196,0.04))",
            border: "1px solid rgba(245,166,35,0.2)",
          }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}><FiZap /></div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 16, fontWeight: 700, marginBottom: 6,
            }}>Remember</h3>
            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>
              Missing one day doesn't break the habit. Missing two days in a row does.
              <strong style={{ color: C.text }}> Never skip twice.</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

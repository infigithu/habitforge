import { useState } from "react";
import { C, MONTHS, DAY_LABELS, card, btnGhost, tint, h1, h2, eyebrow, num, pageSub } from "../theme.js";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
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

  const navBtn = { ...btnGhost, padding: 0, width: 38, height: 38, justifyContent: "center" };

  return (
    <div className="fade-up">
      <div style={{ ...eyebrow, marginBottom: 12 }}>Month view</div>
      <h1 style={h1}>Calendar</h1>
      <p style={pageSub}>Click any past day to toggle done / missed.</p>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>

        {/* Calendar */}
        <div style={{ ...card, padding: 28, width: 380, maxWidth: "100%", flexShrink: 0 }}>
          {/* Month nav */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: 22,
          }}>
            <button style={navBtn} onClick={prev} aria-label="Previous month"><FiChevronLeft size={16} /></button>
            <span style={h2}>{MONTHS[month]} {year}</span>
            <button style={navBtn} onClick={next} aria-label="Next month"><FiChevronRight size={16} /></button>
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 6 }}>
            {DAY_LABELS.map(d => (
              <div key={d} style={{ ...eyebrow, fontSize: 10, letterSpacing: "0.08em", textAlign: "center", padding: "4px 0" }}>{d}</div>
            ))}
          </div>

          {/* Days */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day     = i + 1;
              const dateStr = `${prefix}-${String(day).padStart(2, "0")}`;
              const st      = sd[dateStr];
              const isToday = dateStr === TODAY;
              const isPast  = dateStr <= TODAY;

              let bg = "transparent", color = C.ink, border = "1.5px solid transparent";
              if (st === "done")        { bg = C.ink; color = "#fff"; }
              else if (st === "missed") { bg = tint(C.red, 0.12); color = C.red; }
              if (isToday) {
                border = `1.5px solid ${C.ink}`;
                if (!st) bg = C.yellow;
                else if (st === "done") color = C.yellow; // keep today distinct from other done days
              }

              return (
                <div
                  key={day}
                  onClick={() => isPast && onToggleDay(dateStr, st)}
                  style={{
                    aspectRatio: "1", width: "100%", maxWidth: 44, margin: "0 auto",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    borderRadius: 12,
                    background: bg, color, border,
                    fontSize: 13,
                    fontWeight: isToday || st ? 600 : 400,
                    cursor: isPast ? "pointer" : "default",
                    opacity: isPast ? 1 : 0.3,
                    transition: "background .12s",
                  }}
                  onMouseEnter={e => { if (isPast && bg === "transparent") e.currentTarget.style.background = C.card2; }}
                  onMouseLeave={e => { e.currentTarget.style.background = bg; }}
                >{day}</div>
              );
            })}
          </div>

          {/* Month summary */}
          <div style={{
            marginTop: 20,
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8,
          }}>
            {[
              { v: doneCt,   l: "Done"    },
              { v: missedCt, l: "Missed"  },
              { v: daysInMonth - doneCt - missedCt, l: "Pending" },
            ].map((x, i) => (
              <div key={i} style={{ background: C.card2, borderRadius: 14, padding: "12px 14px" }}>
                <div style={num(30)}>{x.v}</div>
                <div style={{ ...eyebrow, fontSize: 10, marginTop: 4 }}>{x.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Side panels */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1, minWidth: 240 }}>
          <div style={{ ...card, padding: 24 }}>
            <h3 style={{ ...h2, fontSize: 20, marginBottom: 16 }}>Legend</h3>
            {[
              { bg: C.ink,               fg: "#fff",  b: "none",                  l: "Done",    d: "You studied this day"    },
              { bg: tint(C.red, 0.12),   fg: C.red,   b: "none",                  l: "Missed",  d: "Logged as skipped"       },
              { bg: C.yellow,            fg: C.ink,   b: `1.5px solid ${C.ink}`,  l: "Today",   d: "Current day"             },
              { bg: "transparent",       fg: C.ink,   b: `1px dashed ${C.line}`,  l: "Pending", d: "Not yet logged / future" },
            ].map((x, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center",
                gap: 12, marginBottom: i < 3 ? 12 : 0,
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 10,
                  background: x.bg, border: x.b, color: x.fg,
                  flexShrink: 0,
                }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{x.l}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{x.d}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ ...card, padding: 24, background: C.lavender, border: "none" }}>
            <div style={{ ...eyebrow, color: tint(C.ink, 0.6), marginBottom: 10 }}>Remember</div>
            <p style={{ fontSize: 16, lineHeight: 1.5 }}>
              Missing one day doesn't break the habit. Missing two days in a row does.
            </p>
            <p style={{ ...h2, fontSize: 30, marginTop: 14 }}>Never skip twice.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

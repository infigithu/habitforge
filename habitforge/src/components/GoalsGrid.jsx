// src/components/GoalsGrid.jsx
import { useState } from "react";
import { C, s } from "../theme";

const ICONS = ["🐍","🧩","📺","📖","💻","✍️","🎯","⭐","🚀","🧠","📝","🔬","💡","🏆","🎓"];

export default function GoalsGrid({ goals, onUpdateGoals }) {
  const [showAdd, setShowAdd]   = useState(false);
  const [form, setForm]         = useState({ title: "", desc: "", icon: "⭐", time: "30m" });

  const done  = goals.filter(g => g.done).length;
  const total = goals.length;

  function toggle(id) {
    onUpdateGoals(goals.map(g => g.id === id ? { ...g, done: !g.done } : g));
  }

  function remove(id) {
    onUpdateGoals(goals.filter(g => g.id !== id));
  }

  function addGoal() {
    if (!form.title.trim()) return;
    const newGoal = { ...form, id: `g${Date.now()}`, done: false };
    onUpdateGoals([...goals, newGoal]);
    setForm({ title: "", desc: "", icon: "⭐", time: "30m" });
    setShowAdd(false);
  }

  function resetAll() {
    onUpdateGoals(goals.map(g => ({ ...g, done: false })));
  }

  return (
    <div className="animate-in">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 900, marginBottom: 4 }}>🎯 Daily Goals</h1>
          <p style={{ color: C.muted }}>
            <span style={{ color: C.green, fontWeight: 600 }}>{done}</span>/{total} completed today
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {done > 0 && (
            <button
              style={s.btnGhost}
              onClick={resetAll}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.color = C.accent; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = C.muted; }}
            >↺ Reset</button>
          )}
          <button
            style={s.btnPrimary}
            onClick={() => setShowAdd(p => !p)}
            onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >{showAdd ? "✕ Cancel" : "+ Add Goal"}</button>
        </div>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="animate-in" style={{ ...s.card, padding: 26, marginBottom: 24, border: `1px solid rgba(245,166,35,0.25)` }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 18 }}>New Goal</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Icon picker */}
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>Icon</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {ICONS.map(ic => (
                  <button
                    key={ic}
                    onClick={() => setForm(p => ({ ...p, icon: ic }))}
                    style={{
                      width: 38, height: 38, fontSize: 20, borderRadius: 8,
                      border: `2px solid ${form.icon === ic ? C.accent : "transparent"}`,
                      background: form.icon === ic ? "rgba(245,166,35,0.1)" : C.card2,
                      cursor: "pointer",
                    }}
                  >{ic}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Title *</div>
                <input style={s.input} value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="e.g. DSA Problem" />
              </div>
              <div>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Est. Time</div>
                <input style={s.input} value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} placeholder="e.g. 45m" />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Description</div>
              <input style={s.input} value={form.desc} onChange={e => setForm(p => ({ ...p, desc: e.target.value }))} placeholder="Short description" />
            </div>
            <div>
              <button
                style={s.btnPrimary}
                onClick={addGoal}
                onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >Add Goal</button>
            </div>
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div style={{ background: C.card2, borderRadius: 100, height: 6, marginBottom: 24, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: `${total > 0 ? (done/total)*100 : 0}%`,
          background: `linear-gradient(90deg, ${C.accent}, ${C.teal})`,
          borderRadius: 100, transition: "width .5s",
        }} />
      </div>

      {/* Goals grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))", gap: 14 }}>
        {goals.map(g => (
          <GoalCard key={g.id} goal={g} onToggle={() => toggle(g.id)} onDelete={() => remove(g.id)} />
        ))}
      </div>
    </div>
  );
}

function GoalCard({ goal, onToggle, onDelete }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: goal.done ? "rgba(34,197,94,0.06)" : C.card,
        border: `1px solid ${goal.done ? "rgba(34,197,94,0.25)" : hover ? "rgba(245,166,35,0.25)" : C.border}`,
        borderRadius: 16, padding: 20,
        transition: "all .2s",
        transform: hover ? "translateY(-2px)" : "none",
        position: "relative",
      }}
    >
      {/* Delete */}
      {hover && (
        <button
          onClick={e => { e.stopPropagation(); onDelete(); }}
          style={{
            position: "absolute", top: 10, right: 10,
            background: "rgba(239,68,68,0.15)", border: "none", color: C.red,
            width: 24, height: 24, borderRadius: "50%", fontSize: 12, cursor: "pointer",
          }}
        >✕</button>
      )}

      <div onClick={onToggle} style={{ cursor: "pointer" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span style={{ fontSize: 28 }}>{goal.icon}</span>
          <div style={{
            width: 24, height: 24, borderRadius: "50%",
            border: `2px solid ${goal.done ? C.green : C.muted}`,
            background: goal.done ? C.green : "transparent",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, color: "#fff", transition: "all .2s",
          }}>
            {goal.done && "✓"}
          </div>
        </div>
        <div style={{ fontWeight: 600, fontSize: 15, marginTop: 12, color: goal.done ? C.green : C.text }}>
          {goal.title}
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 4, lineHeight: 1.5 }}>{goal.desc}</div>
        <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span style={s.tag("rgba(245,166,35,0.1)", C.accent)}>⏱ {goal.time}</span>
          {goal.done && <span style={s.tag("rgba(34,197,94,0.1)", C.green)}>✓ Done</span>}
        </div>
      </div>
    </div>
  );
}

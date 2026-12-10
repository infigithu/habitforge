import { useState } from "react";
import { C, card, btnPrimary, btnGhost, input, tag, tint, h1, h2, eyebrow, pageSub } from "../theme.js";
import { FiRotateCcw, FiX, FiPlus, FiCheck, FiClock } from "react-icons/fi";
import GoalIcon, { ICON_KEYS } from "./GoalIcon.jsx";

export default function GoalsGrid({ goals, onUpdateGoals }) {
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState({ title: "", desc: "", icon: "code", time: "30m" });
  const [error,    setError]    = useState(null);

  const doneCt = goals.filter(g => g.done).length;
  const pct    = goals.length > 0 ? Math.round((doneCt / goals.length) * 100) : 0;

  function toggle(id) {
    onUpdateGoals(goals.map(g => g.id === id ? { ...g, done: !g.done } : g));
  }

  function remove(id) {
    onUpdateGoals(goals.filter(g => g.id !== id));
  }

  async function addGoal() {
    if (!form.title.trim()) {
      setError("Please enter a goal title");
      return;
    }
    try {
      setError(null);
      await onUpdateGoals([...goals, { ...form, id: `g${Date.now()}`, done: false }]);
      setForm({ title: "", desc: "", icon: "code", time: "30m" });
      setShowForm(false);
    } catch (e) {
      console.error("[GoalsGrid] Add goal error:", e);
      setError("Failed to add goal: " + e.message);
    }
  }

  function resetAll() {
    onUpdateGoals(goals.map(g => ({ ...g, done: false })));
  }

  const label = { ...eyebrow, marginBottom: 8, display: "block" };

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "flex-end", marginBottom: 28, gap: 16, flexWrap: "wrap",
      }}>
        <div>
          <div style={{ ...eyebrow, marginBottom: 12 }}>{doneCt} of {goals.length} done today</div>
          <h1 style={{ ...h1, marginBottom: 0 }}>Daily goals</h1>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {doneCt > 0 && (
            <button
              style={btnGhost}
              onClick={resetAll}
              onMouseEnter={e => { e.currentTarget.style.background = C.card; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
            ><FiRotateCcw size={14} />Reset</button>
          )}
          <button
            style={btnPrimary}
            onClick={() => setShowForm(p => !p)}
            onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >{showForm ? <><FiX size={14} />Cancel</> : <><FiPlus size={14} />Add goal</>}</button>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
        <div style={{ flex: 1, background: tint(C.ink, 0.08), borderRadius: 999, height: 8, overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${pct}%`,
            background: C.ink,
            borderRadius: 999, transition: "width .5s",
          }} />
        </div>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{pct}%</span>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="fade-up" style={{ ...card, padding: 28, marginBottom: 24 }}>
          <h3 style={{ ...h2, marginBottom: 22 }}>New goal</h3>

          {/* Icon picker */}
          <div style={{ marginBottom: 18 }}>
            <span style={label}>Pick an icon</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {ICON_KEYS.map(key => {
                const selected = form.icon === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={key}
                    aria-pressed={selected}
                    onClick={() => setForm(p => ({ ...p, icon: key }))}
                    style={{
                      padding: 3, borderRadius: 16, background: "transparent",
                      border: `2px solid ${selected ? C.ink : "transparent"}`,
                      display: "flex",
                    }}
                  ><GoalIcon name={key} size={40} /></button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
            <div>
              <span style={label}>Title *</span>
              <input
                style={input}
                value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                placeholder="e.g. DSA Problem"
              />
            </div>
            <div>
              <span style={label}>Est. time</span>
              <input
                style={input}
                value={form.time}
                onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                placeholder="e.g. 45m"
              />
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <span style={label}>Description</span>
            <input
              style={input}
              value={form.desc}
              onChange={e => setForm(p => ({ ...p, desc: e.target.value }))}
              placeholder="Short description"
            />
          </div>
          {error && (
            <div style={{
              padding: "10px 14px", marginBottom: 14,
              background: tint(C.red, 0.1),
              borderRadius: 12,
              fontSize: 13, color: C.red,
            }}>{error}</div>
          )}
          <button
            style={btnPrimary}
            onClick={addGoal}
            onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          ><FiPlus size={14} />Add goal</button>
        </div>
      )}

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
        gap: 12,
      }}>
        {goals.map(g => (
          <GoalCard key={g.id} goal={g} onToggle={() => toggle(g.id)} onDelete={() => remove(g.id)} />
        ))}
      </div>
    </div>
  );
}

function GoalCard({ goal, onToggle, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const done = goal.done;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...card,
        background: done ? C.ink : C.card,
        border: `1px solid ${done ? C.ink : hovered ? C.line : C.border}`,
        color: done ? "#fff" : C.text,
        padding: 22,
        transition: "all .2s",
        transform: hovered ? "translateY(-2px)" : "none",
        position: "relative",
      }}
    >
      {/* Delete button */}
      {hovered && (
        <button
          onClick={e => { e.stopPropagation(); onDelete(); }}
          aria-label="Delete goal"
          style={{
            position: "absolute", top: 14, right: 50,
            background: done ? "rgba(255,255,255,0.12)" : tint(C.red, 0.1),
            border: "none", color: done ? "#fff" : C.red,
            width: 26, height: 26,
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
          }}
        ><FiX size={13} /></button>
      )}

      <div onClick={onToggle} style={{ cursor: "pointer" }}>
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-start",
        }}>
          <GoalIcon name={goal.icon} size={44} inverted={done} />
          <div style={{
            width: 26, height: 26, borderRadius: "50%",
            border: `1.5px solid ${done ? C.yellow : C.line}`,
            background: done ? C.yellow : "transparent",
            display: "flex", alignItems: "center",
            justifyContent: "center",
            color: C.ink,
            transition: "all .2s",
          }}>
            {done && <FiCheck size={14} strokeWidth={3} />}
          </div>
        </div>
        <div style={{
          fontWeight: 600, fontSize: 16, marginTop: 16,
          textDecoration: done ? "line-through" : "none",
          textDecorationColor: "rgba(255,255,255,0.4)",
        }}>{goal.title}</div>
        <div style={{
          fontSize: 13, color: done ? "rgba(255,255,255,0.55)" : C.muted,
          marginTop: 4, lineHeight: 1.5,
        }}>{goal.desc}</div>
        <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span style={tag(done ? "rgba(255,255,255,0.1)" : C.card2, done ? "#fff" : C.ink)}><FiClock size={11} />{goal.time}</span>
          {done && <span style={tag(C.yellow, C.ink)}><FiCheck size={11} />Done</span>}
        </div>
      </div>
    </div>
  );
}

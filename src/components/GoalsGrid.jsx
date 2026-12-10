import { useState } from "react";
import { C, card, btnPrimary, btnGhost, input, tag } from "../theme.js";
import { FiCode, FiBox, FiMonitor, FiBook, FiType, FiEdit, FiTarget, FiStar, FiArrowUp, FiZap, FiFileText, FiAward, FiBookOpen } from "react-icons/fi";

import { FiRotateCcw, FiX, FiPlus, FiCheck, FiClock } from "react-icons/fi";
const ICON_LIST = [
  <FiCode size={36} color={C.accent} />,
  <FiBox size={36} color={C.accent} />,
  <FiMonitor size={36} color={C.accent} />,
  <FiBook size={36} color={C.accent} />,
  <FiType size={36} color={C.accent} />,
  <FiEdit size={36} color={C.accent} />,
  <FiTarget size={36} color={C.accent} />,
  <FiStar size={36} color={C.accent} />,
  <FiArrowUp size={36} color={C.accent} />,
  <FiZap size={36} color={C.accent} />,
  <FiFileText size={36} color={C.accent} />,
  <FiStar size={36} color={C.accent} />,
  <FiAward size={36} color={C.accent} />,
  <FiBookOpen size={36} color={C.accent} />,  // kept one zap entry earlier

];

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

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "flex-end", marginBottom: 30,
      }}>
        <div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 32, fontWeight: 900, marginBottom: 4,
          }}><FiTarget size={30} style={{ marginRight: 10, verticalAlign: "-4px" }} />Daily Goals</h1>
          <p style={{ color: C.muted }}>
            <span style={{ color: C.green, fontWeight: 600 }}>{doneCt}</span>
            /{goals.length} completed today
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {doneCt > 0 && (
            <button
              style={btnGhost}
              onClick={resetAll}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = C.accent;
                e.currentTarget.style.color = C.accent;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = C.muted;
              }}
            ><FiRotateCcw size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} />Reset</button>
          )}
          <button
            style={btnPrimary}
            onClick={() => setShowForm(p => !p)}
            onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >{showForm ? <><FiX size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} />Cancel</> : <><FiPlus size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} />Add Goal</>}</button>
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="fade-up" style={{
          ...card, padding: 26, marginBottom: 22,
          border: "1px solid rgba(245,166,35,0.25)",
        }}>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 18, fontWeight: 700, marginBottom: 16,
          }}>New Goal</h3>

          {/* Icon picker */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>Pick an icon</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {ICON_LIST.map(ic => (
                <button
                  key={ic}
                  onClick={() => setForm(p => ({ ...p, icon: ic }))}
                  style={{
                    width: 36, height: 36, fontSize: 18, borderRadius: 8,
                    border: `2px solid ${form.icon === ic ? C.accent : "transparent"}`,
                    background: form.icon === ic ? "rgba(245,166,35,0.1)" : C.card2,
                    cursor: "pointer",
                  }}
                >{ic}</button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>Title *</div>
              <input
                style={input}
                value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                placeholder="e.g. DSA Problem"
              />
            </div>
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>Est. Time</div>
              <input
                style={input}
                value={form.time}
                onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                placeholder="e.g. 45m"
              />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>Description</div>
            <input
              style={input}
              value={form.desc}
              onChange={e => setForm(p => ({ ...p, desc: e.target.value }))}
              placeholder="Short description"
            />
          </div>
          {error && (
            <div style={{
              padding: 10, marginBottom: 14,
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: 8,
              fontSize: 12, color: "#EF4444",
            }}>{error}</div>
          )}
          <button
            style={btnPrimary}
            onClick={addGoal}
            onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >Add Goal</button>
        </div>
      )}

      {/* Progress bar */}
      <div style={{
        background: C.card2, borderRadius: 100,
        height: 6, marginBottom: 22, overflow: "hidden",
      }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: `linear-gradient(90deg, ${C.accent}, ${C.teal})`,
          borderRadius: 100, transition: "width .5s",
        }} />
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 14,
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

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: goal.done ? "rgba(34,197,94,0.07)" : C.card,
        border: `1px solid ${goal.done
          ? "rgba(34,197,94,0.25)"
          : hovered ? "rgba(245,166,35,0.25)" : C.border}`,
        borderRadius: 16, padding: 20,
        transition: "all .2s",
        transform: hovered ? "translateY(-2px)" : "none",
        position: "relative",
      }}
    >
      {/* Delete button */}
      {hovered && (
        <button
          onClick={e => { e.stopPropagation(); onDelete(); }}
          style={{
            position: "absolute", top: 10, right: 10,
            background: "rgba(239,68,68,0.15)",
            border: "none", color: C.red,
            width: 24, height: 24,
            borderRadius: "50%", fontSize: 12,
            display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
          }}
        ><FiX size={13} /></button>
      )}

      <div onClick={onToggle} style={{ cursor: "pointer" }}>
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-start",
        }}>
          <span style={{ fontSize: 28 }}>{iconFor(goal.icon)}</span>
          <div style={{
            width: 24, height: 24, borderRadius: "50%",
            border: `2px solid ${goal.done ? C.green : C.muted}`,
            background: goal.done ? C.green : "transparent",
            display: "flex", alignItems: "center",
            justifyContent: "center",
            fontSize: 12, color: "#fff",
            transition: "all .2s",
          }}>
            {goal.done && <FiCheck size={14} />}
          </div>
        </div>
        <div style={{
          fontWeight: 600, fontSize: 15, marginTop: 12,
          color: goal.done ? C.green : C.text,
        }}>{goal.title}</div>
        <div style={{
          fontSize: 12, color: C.muted,
          marginTop: 4, lineHeight: 1.5,
        }}>{goal.desc}</div>
        <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span style={tag("rgba(245,166,35,0.1)", C.accent)}><FiClock size={11} style={{ marginRight: 4, verticalAlign: "-1px" }} />{goal.time}</span>
          {goal.done && <span style={tag("rgba(34,197,94,0.1)", C.green)}><FiCheck size={11} style={{ marginRight: 4, verticalAlign: "-1px" }} />Done</span>}
        </div>
      </div>
    </div>
  );
}

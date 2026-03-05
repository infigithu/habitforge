// src/pages/Dashboard.jsx
import { useState } from "react";
import Sidebar        from "../components/Sidebar";
import DashboardHome  from "../components/DashboardHome";
import StreakBoard    from "../components/StreakBoard";
import CalendarView   from "../components/CalendarView";
import GoalsGrid      from "../components/GoalsGrid";
import ProgressReport from "../components/ProgressReport";
import Settings       from "../components/Settings";
import Toast          from "../components/Toast";
import { useUserData } from "../hooks/useFirestore";
import { C }           from "../theme";

const todayStr = new Date().toISOString().split("T")[0];

export default function Dashboard({ user }) {
  const [tab, setTab]     = useState("dashboard");
  const [toast, setToast] = useState(null);

  const { data, loading, updateGoals, markDay, updateChallenge } = useUserData(user);

  function notify(msg, type = "success") {
    setToast({ msg, type });
  }

  // ── Handlers ──────────────────────────────────────────────────────────────

  async function handleToggleGoal(id) {
    if (!data) return;
    const updated = data.goals.map(g => g.id === id ? { ...g, done: !g.done } : g);
    await updateGoals(updated);
  }

  async function handleUpdateGoals(goals) {
    await updateGoals(goals);
    notify("Goals saved!");
  }

  async function handleMarkDay(dateStr, status) {
    await markDay(dateStr, status);
    notify(status === "done" ? "🔥 Day marked complete! Streak updated!" : "Day logged as missed.", status === "done" ? "success" : "warning");
  }

  async function handleToggleCalDay(dateStr, currentStatus) {
    const next = currentStatus === "done" ? "missed" : "done";
    await markDay(dateStr, next);
    notify(next === "done" ? "✅ Marked as done" : "Day marked as missed", next === "done" ? "success" : "warning");
  }

  async function handleUpdateChallenge(fields) {
    await updateChallenge(fields);
    notify("✅ Settings saved!");
  }

  // ── Derived ───────────────────────────────────────────────────────────────

  const goals      = data?.goals      || [];
  const streakData = data?.streakData || {};
  const todayMarked = !!streakData[todayStr];

  const challengeStart = data?.challengeStart ? new Date(data.challengeStart) : new Date();
  const elapsed = Math.max(1, Math.floor((new Date() - challengeStart) / 86400000) + 1);

  // ── Loading ───────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: C.bg }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 14 }}>🔥</div>
          <div style={{ color: C.muted, fontFamily: "'DM Sans', sans-serif" }}>Loading your dashboard…</div>
          <div style={{ width: 28, height: 28, border: `3px solid ${C.card2}`, borderTop: `3px solid ${C.accent}`, borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "16px auto 0" }} />
        </div>
      </div>
    );
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      <Sidebar
        tab={tab}
        setTab={setTab}
        user={user}
        challengeDay={elapsed}
        totalDays={data?.challengeDays || 30}
      />

      <main style={{ flex: 1, overflowY: "auto", padding: "36px 40px", minWidth: 0 }}>
        {/* Challenge title banner */}
        {data?.challengeTitle && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 14px",
            background: "rgba(245,166,35,0.08)",
            border: "1px solid rgba(245,166,35,0.2)",
            borderRadius: 20,
            marginBottom: 28,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: C.accent,
          }}>
            🚀 {data.challengeTitle}
          </div>
        )}

        {tab === "dashboard" && (
          <DashboardHome
            data={data}
            goals={goals}
            onToggleGoal={handleToggleGoal}
            onMarkDay={handleMarkDay}
            onNavigate={setTab}
            todayMarked={todayMarked}
          />
        )}
        {tab === "streak" && (
          <StreakBoard
            streakData={streakData}
            onMarkDay={handleMarkDay}
            todayMarked={todayMarked}
          />
        )}
        {tab === "calendar" && (
          <CalendarView
            streakData={streakData}
            onToggleDay={handleToggleCalDay}
          />
        )}
        {tab === "goals" && (
          <GoalsGrid
            goals={goals}
            onUpdateGoals={handleUpdateGoals}
          />
        )}
        {tab === "progress" && (
          <ProgressReport data={data} goals={goals} />
        )}
        {tab === "settings" && (
          <Settings user={user} data={data} onUpdateChallenge={handleUpdateChallenge} />
        )}
      </main>
    </div>
  );
}

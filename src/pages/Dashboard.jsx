import { useState }          from "react";
import Sidebar                from "../components/Sidebar.jsx";
import DashboardHome          from "../components/DashboardHome.jsx";
import StreakBoard             from "../components/StreakBoard.jsx";
import CalendarView           from "../components/CalendarView.jsx";
import GoalsGrid              from "../components/GoalsGrid.jsx";
import ProgressReport         from "../components/ProgressReport.jsx";
import CommunityBoard         from "../components/CommunityBoard.jsx";
import Settings               from "../components/Settings.jsx";
import Toast                  from "../components/Toast.jsx";
import { useUserData, useCommunityUsers } from "../hooks/useFirestore.js";
import { C, card }            from "../theme.js";

const TODAY = new Date().toISOString().split("T")[0];

export default function Dashboard({ user }) {
  const [tab,   setTab]   = useState("dashboard");
  const [toast, setToast] = useState(null);

  const { data, loading, updateGoals, markDay, updateChallenge } = useUserData(user);
  const { users: communityUsers, loading: communityLoading, error: communityError }     = useCommunityUsers(user?.uid);

  function notify(msg, type = "success") {
    setToast({ msg, type });
  }

  // ── Handlers ──────────────────────────────────────────────────────────────

  async function handleToggleGoal(id) {
    if (!data) return;
    await updateGoals(data.goals.map(g => g.id === id ? { ...g, done: !g.done } : g));
  }

  async function handleUpdateGoals(goals) {
    await updateGoals(goals);
    notify("Goals saved!");
  }

  async function handleMarkDay(dateStr, status) {
    await markDay(dateStr, status);
    notify(
      status === "done" ? "🔥 Day complete! Streak updated!" : "Day logged as missed.",
      status === "done" ? "success" : "warning"
    );
  }

  async function handleToggleCalDay(dateStr, current) {
    const next = current === "done" ? "missed" : "done";
    await markDay(dateStr, next);
    notify(next === "done" ? "✅ Marked as done" : "Marked as missed", next === "done" ? "success" : "warning");
  }

  async function handleUpdateChallenge(fields) {
    await updateChallenge(fields);
    notify("✅ Settings saved!");
  }

  // ── Derived values ─────────────────────────────────────────────────────────

  const goals        = data?.goals      || [];
  const streakData   = data?.streakData || {};
  const todayMarked  = !!streakData[TODAY];
  const start        = data?.challengeStart ? new Date(data.challengeStart) : new Date();
  const elapsed      = Math.max(1, Math.floor((new Date() - start) / 86400000) + 1);
  const totalDays    = data?.challengeDays || 30;

  // ── Loading ────────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div style={{
        height: "100vh", display: "flex",
        alignItems: "center", justifyContent: "center",
        background: C.bg, flexDirection: "column", gap: 14,
      }}>
        <div style={{ fontSize: 40 }}>🔥</div>
        <div style={{ color: C.muted, fontSize: 14 }}>Loading your dashboard…</div>
        <div style={{
          width: 28, height: 28,
          border: `3px solid ${C.card2}`,
          borderTop: `3px solid ${C.accent}`,
          borderRadius: "50%",
          animation: "spin .8s linear infinite",
        }} />
      </div>
    );
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>

      {toast && (
        <Toast
          message={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <Sidebar
        tab={tab}
        setTab={setTab}
        user={user}
        challengeDay={elapsed}
        totalDays={totalDays}
      />

      <main style={{
        flex: 1,
        overflowY: "auto",
        padding: "36px 40px",
        minWidth: 0,
      }}>

        {/* Challenge title pill */}
        {data?.challengeTitle && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "5px 14px",
            background: "rgba(245,166,35,0.08)",
            border: "1px solid rgba(245,166,35,0.2)",
            borderRadius: 20,
            marginBottom: 26,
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

        {tab === "community" && (
          <CommunityBoard
            allUsers={communityUsers}
            currentUid={user.uid}
            loading={communityLoading}
            error={communityError}
          />
        )}

        {tab === "settings" && (
          <Settings
            user={user}
            data={data}
            onUpdateChallenge={handleUpdateChallenge}
          />
        )}

      </main>
    </div>
  );
}

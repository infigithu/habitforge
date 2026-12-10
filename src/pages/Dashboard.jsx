import { useState, lazy, Suspense } from "react";
import Sidebar                from "../components/Sidebar.jsx";
import DashboardHome          from "../components/DashboardHome.jsx";
const StreakBoard = lazy(() => import("../components/StreakBoard.jsx"));
const CalendarView = lazy(() => import("../components/CalendarView.jsx"));
const GoalsGrid = lazy(() => import("../components/GoalsGrid.jsx"));
const ProgressReport = lazy(() => import("../components/ProgressReport.jsx"));
const CommunityBoard = lazy(() => import("../components/CommunityBoard.jsx"));
const Settings = lazy(() => import("../components/Settings.jsx"));
import Toast                  from "../components/Toast.jsx";
import { useUserData, useCommunityUsers } from "../hooks/useFirestore.js";
import { C, card }            from "../theme.js";
import { todayKey, challengeDay } from "../utils/dates.js";

import { FaFire } from "react-icons/fa";
import { FiFlag } from "react-icons/fi";
export default function Dashboard({ user }) {
  const [tab,   setTab]   = useState("dashboard");
  const [toast, setToast] = useState(null);

  const { data, loading, updateGoals, markDay, updateChallenge } = useUserData(user);
  const { users: communityUsers, loading: communityLoading, error: communityError }     = useCommunityUsers(user?.uid);

  function notify(msg, type = "success") {
    setToast({ msg, type });
  }

  // Run a write; on failure show an error toast instead of an unhandled
  // rejection + a misleading success message. Returns true on success.
  async function attempt(fn) {
    try {
      await fn();
      return true;
    } catch (e) {
      console.error(e);
      notify("Couldn't save — check your connection and try again.", "error");
      return false;
    }
  }

  // ── Handlers ──────────────────────────────────────────────────────────────

  async function handleToggleGoal(id) {
    if (!data) return;
    await attempt(() => updateGoals(data.goals.map(g => g.id === id ? { ...g, done: !g.done } : g)));
  }

  async function handleUpdateGoals(goals) {
    if (await attempt(() => updateGoals(goals))) notify("Goals saved!");
  }

  async function handleMarkDay(dateStr, status) {
    if (!(await attempt(() => markDay(dateStr, status)))) return;
    notify(
      status === "done" ? "Day complete! Streak updated!" : "Day logged as missed.",
      status === "done" ? "success" : "warning"
    );
  }

  async function handleToggleCalDay(dateStr, current) {
    const next = current === "done" ? "missed" : "done";
    if (!(await attempt(() => markDay(dateStr, next)))) return;
    notify(next === "done" ? "Marked as done" : "Marked as missed", next === "done" ? "success" : "warning");
  }

  async function handleUpdateChallenge(fields) {
    if (await attempt(() => updateChallenge(fields))) notify("Settings saved!");
  }

  // ── Derived values ─────────────────────────────────────────────────────────

  const goals        = data?.goals      || [];
  const streakData   = data?.streakData || {};
  const todayMarked  = !!streakData[todayKey()];
  const elapsed      = challengeDay(data?.challengeStart);
  const totalDays    = data?.challengeDays || 30;

  // ── Loading ────────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div style={{
        height: "100vh", display: "flex",
        alignItems: "center", justifyContent: "center",
        background: C.bg, flexDirection: "column", gap: 14,
      }}>
        <FaFire size={40} color={C.accent} />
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
        padding: "clamp(16px, 4vw, 40px)",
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
            <FiFlag size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />{data.challengeTitle}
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

        <Suspense fallback={<div style={{ color: C.muted, fontSize: 14 }}>Loading…</div>}>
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

        </Suspense>
      </main>
    </div>
  );
}

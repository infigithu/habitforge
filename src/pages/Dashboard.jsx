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
    const ok = await attempt(() => updateChallenge(fields));
    if (ok) notify("Settings saved!");
    return ok;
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
        <div style={{
          width: 56, height: 56, borderRadius: 18, background: C.yellow,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <FaFire size={28} color={C.ink} />
        </div>
        <div style={{ color: C.muted, fontSize: 14 }}>Loading your dashboard…</div>
        <div style={{
          width: 24, height: 24,
          border: `2.5px solid ${C.line}`,
          borderTop: `2.5px solid ${C.ink}`,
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
        padding: "clamp(20px, 4.2vw, 56px)",
        minWidth: 0,
      }}>
       <div style={{ maxWidth: 1120, margin: "0 auto" }}>

        {/* Challenge title pill */}
        {data?.challengeTitle && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "7px 14px",
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 999,
            marginBottom: 28,
            fontSize: 13, fontWeight: 500, color: C.ink,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.accent }} />
            <FiFlag size={13} />{data.challengeTitle}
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
       </div>
      </main>
    </div>
  );
}

// Demo mode: open the app with `?demo=1` to explore it with sample data and no
// sign-in. Nothing is read from or written to Firebase; edits live in memory
// and reset on reload. All names below are fictional.
import { useState, useCallback } from "react";
import { DEFAULT_GOALS } from "./theme.js";
import { todayKey, addDays } from "./utils/dates.js";

export const isDemo =
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("demo") === "1";

export const exitDemo = () => { window.location.href = window.location.pathname; };

export const DEMO_USER = {
  uid: "demo-user",
  displayName: "Alex Demo",
  email: "alex@example.com",
  photoURL: initialsAvatar("Alex Demo", "#FADC00", "#131313"),
};

function initialsAvatar(name, bg, fg) {
  const letters = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">` +
    `<rect width="80" height="80" fill="${bg}"/>` +
    `<text x="40" y="52" font-family="sans-serif" font-size="32" font-weight="700" ` +
    `text-anchor="middle" fill="${fg}">${letters}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Build streak data: `streak` consecutive done days ending today (or
 * yesterday when `todayDone` is false), a missed day before that, then `older`
 * done days.
 */
export function buildStreak({ streak, todayDone = true, older = 0, gap = 1 }) {
  const today = todayKey();
  const sd = {};
  const end = todayDone ? 0 : -1;
  for (let i = 0; i < streak; i++) sd[addDays(today, end - i)] = "done";
  const afterStreak = end - streak;
  for (let i = 0; i < gap; i++) sd[addDays(today, afterStreak - i)] = "missed";
  for (let i = 0; i < older; i++) sd[addDays(today, afterStreak - gap - i)] = "done";
  return sd;
}

export function makeDemoData() {
  const today = todayKey();
  // Day 18 of 30: 9-day current streak, two earlier misses, today not yet logged.
  const streakData = buildStreak({ streak: 9, todayDone: false, older: 2, gap: 1 });
  streakData[addDays(today, -12)] = "done";
  streakData[addDays(today, -13)] = "done";
  streakData[addDays(today, -14)] = "missed";
  streakData[addDays(today, -15)] = "done";
  streakData[addDays(today, -16)] = "done";
  streakData[addDays(today, -17)] = "done";
  return {
    uid: DEMO_USER.uid,
    displayName: DEMO_USER.displayName,
    photoURL: DEMO_USER.photoURL,
    challengeTitle: "30-Day Python & DSA Challenge",
    challengeStart: addDays(today, -17),
    challengeDays: 30,
    goals: DEFAULT_GOALS.map((g, i) => ({ ...g, done: i < 3 })),
    goalsDate: today,
    streakData,
  };
}

function member(name, bg, fg, startAgo, days, streakOpts) {
  return {
    uid: `demo-${name.split(" ")[0].toLowerCase()}`,
    displayName: name,
    photoURL: initialsAvatar(name, bg, fg),
    challengeTitle: days === 30 ? "30-Day Python & DSA Challenge" : `${days}-Day Study Sprint`,
    challengeStart: addDays(todayKey(), -startAgo),
    challengeDays: days,
    streakData: buildStreak(streakOpts),
  };
}

export function makeDemoCommunity() {
  const me = makeDemoData();
  return [
    {
      uid: me.uid, displayName: me.displayName, photoURL: me.photoURL,
      challengeTitle: me.challengeTitle, challengeStart: me.challengeStart,
      challengeDays: me.challengeDays, streakData: me.streakData,
    },
    member("Maya Chen",    "#C9C6FF", "#131313", 24, 30, { streak: 22, older: 1 }),
    member("Jordan Lee",   "#079C95", "#FFFFFF", 20, 30, { streak: 13, older: 5 }),
    member("Sam Rivera",   "#F1501B", "#FFFFFF", 16, 21, { streak: 6, todayDone: false, older: 8 }),
    member("Priya Nair",   "#5B50D6", "#FFFFFF", 9,  30, { streak: 3, older: 4 }),
    member("Leo Park",     "#131313", "#FADC00", 5,  14, { streak: 0, todayDone: false, older: 3, gap: 2 }),
  ];
}

// ── In-memory stand-ins for the Firestore hooks ────────────────────────────
export function useDemoUserData() {
  const [data, setData] = useState(makeDemoData);
  const patch = (fields) => setData((d) => ({ ...d, ...fields }));

  const updateGoals = useCallback(async (goals) => patch({ goals }), []);
  const markDay = useCallback(async (dateStr, status) =>
    setData((d) => ({ ...d, streakData: { ...d.streakData, [dateStr]: status } })), []);
  const updateChallenge = useCallback(async (fields) => patch(fields), []);

  return { data, loading: false, updateGoals, markDay, updateChallenge };
}

export function useDemoCommunityUsers() {
  const [users] = useState(makeDemoCommunity);
  return { users, loading: false, error: null };
}

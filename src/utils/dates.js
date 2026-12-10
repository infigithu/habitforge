// Shared date + streak helpers.
// All date keys are LOCAL calendar days formatted YYYY-MM-DD, so "today"
// flips at the user's midnight (not UTC midnight).

const pad = (n) => String(n).padStart(2, "0");

/** Local YYYY-MM-DD for a Date. */
export function toKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Parse a YYYY-MM-DD key as a LOCAL date (new Date(str) would parse as UTC). */
export function fromKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Key for `offset` days from `base` (negative = past). */
export function addDays(base, offset) {
  const d = typeof base === "string" ? fromKey(base) : new Date(base);
  d.setDate(d.getDate() + offset);
  return toKey(d);
}

export const todayKey = () => toKey(new Date());

/** Whole calendar days between two keys (b - a). */
export function diffDays(a, b) {
  return Math.round((fromKey(b) - fromKey(a)) / 86400000);
}

/** 1-based challenge day number, never below 1. */
export function challengeDay(startKey) {
  if (!startKey) return 1;
  return Math.max(1, diffDays(startKey, todayKey()) + 1);
}

/**
 * Current streak: consecutive "done" days ending today, or ending yesterday
 * if today hasn't been logged yet (so the streak isn't lost mid-day).
 */
export function calcStreak(sd = {}) {
  const today = todayKey();
  let k = sd[today] === "done" ? today : addDays(today, -1);
  let n = 0;
  while (sd[k] === "done") {
    n++;
    k = addDays(k, -1);
  }
  return n;
}

/** Longest run of consecutive "done" calendar days. */
export function calcBest(sd = {}) {
  let max = 0, cur = 0, prev = null;
  for (const k of Object.keys(sd).sort()) {
    if (sd[k] !== "done") { cur = 0; prev = null; continue; }
    cur = prev && diffDays(prev, k) === 1 ? cur + 1 : 1;
    prev = k;
    max = Math.max(max, cur);
  }
  return max;
}

/** Percentage of logged days that were completed. */
export function calcRate(sd = {}) {
  const keys = Object.keys(sd);
  if (!keys.length) return 0;
  return Math.round((keys.filter((k) => sd[k] === "done").length / keys.length) * 100);
}

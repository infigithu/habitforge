// ── Colours ────────────────────────────────────────────────────────────────
export const C = {
  bg:     "#0D0F14",
  card:   "#161A23",
  card2:  "#1E2330",
  border: "rgba(255,255,255,0.06)",
  accent: "#F5A623",
  teal:   "#4ECDC4",
  purple: "#A78BFA",
  pink:   "#FB7185",
  green:  "#22C55E",
  red:    "#EF4444",
  text:   "#E8E8E8",
  muted:  "#6B7280",
  muted2: "#9CA3AF",
};

// ── Static data ────────────────────────────────────────────────────────────
export const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export const DAY_LABELS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export const QUOTES = [
  "Small steps every day build extraordinary results.",
  "Consistency beats intensity every single time.",
  "Every expert was once a beginner who didn't quit.",
  "The secret of getting ahead is getting started.",
  "Progress, not perfection — just show up.",
  "You don't rise to the level of your goals. You fall to the level of your systems.",
  "A year from now you'll wish you had started today.",
];

export const DEFAULT_GOALS = [
  { id: "g1", title: "Python Concept",  desc: "Study one new Python concept",          icon: "code", time: "1h",   done: false },
  { id: "g2", title: "DSA Problem",     desc: "Solve 1 LeetCode / HackerRank problem", icon: "puzzle", time: "45m",  done: false },
  { id: "g3", title: "Watch Tutorial",  desc: "CS50P or similar video",                icon: "monitor", time: "30m",  done: false },
  { id: "g4", title: "Review Notes",    desc: "Revisit yesterday's notes",             icon: "book", time: "20m",  done: false },
  { id: "g5", title: "Build Something", desc: "Code a small script or mini-project",   icon: "keyboard", time: "1.5h", done: false },
  { id: "g6", title: "Reflect",         desc: "Write 3 things you learned today",      icon: "edit", time: "15m",  done: false },
];

// ── Shared inline-style helpers ────────────────────────────────────────────
export const card = {
  background: C.card,
  border: `1px solid ${C.border}`,
  borderRadius: 16,
};

export const btnPrimary = {
  background: C.accent,
  color: "#000",
  border: "none",
  borderRadius: 10,
  padding: "10px 22px",
  fontWeight: 600,
  fontSize: 14,
};

export const btnGhost = {
  background: "transparent",
  color: C.muted,
  border: `1px solid rgba(255,255,255,0.1)`,
  borderRadius: 10,
  padding: "9px 18px",
  fontSize: 14,
};

export const input = {
  background: C.card2,
  border: `1px solid rgba(255,255,255,0.1)`,
  color: C.text,
  borderRadius: 10,
  padding: "10px 14px",
  fontSize: 14,
  width: "100%",
  outline: "none",
};

export function tag(bg, color) {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "3px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    background: bg,
    color,
  };
}

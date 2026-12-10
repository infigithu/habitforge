// ── Colours ────────────────────────────────────────────────────────────────
// A blend of Tweek (warm cream canvas, black pill actions), WIP (black rail,
// yellow streak energy), Super 8 Studio (ink/stone neutrals, orange + teal +
// lavender accents, condensed display type) and CreatorFlow (crisp ink on
// light, soft 20px+ rounding). Flat: hairline borders instead of shadows.
export const C = {
  bg:       "#EDEAE3",              // Tweek cream canvas
  card:     "#FFFFFF",              // panels
  card2:    "#F4F2ED",              // wells, tracks, inputs (Super 8 stone)
  border:   "rgba(19,19,19,0.08)",  // hairline
  line:     "rgba(19,19,19,0.18)",  // stronger outline (ghost buttons)
  ink:      "#131313",              // text, primary buttons, sidebar
  yellow:   "#FADC00",              // WIP — fills only (today, active, CTA)
  lavender: "#C9C6FF",              // Super 8 — soft highlight surfaces
  accent:   "#F1501B",              // Super 8 orange — streak / fire
  teal:     "#079C95",              // Super 8 teal, deepened for text contrast
  purple:   "#5B50D6",
  navy:     "#2C3D86",
  green:    "#1E9E58",
  red:      "#E5484D",
  text:     "#131313",
  muted:    "#6F6C66",
  muted2:   "#8F8B83",
};

// ── Type ───────────────────────────────────────────────────────────────────
export const F = {
  display: "'Big Shoulders Display', Impact, sans-serif",
  sans:    "'Instrument Sans', system-ui, -apple-system, sans-serif",
};

/** Hex colour → rgba() with the given alpha. */
export function tint(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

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
  borderRadius: 22,
};

export const btnPrimary = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: C.ink,
  color: "#FFFFFF",
  border: `1.5px solid ${C.ink}`,
  borderRadius: 999,
  padding: "11px 22px",
  fontWeight: 600,
  fontSize: 14,
  transition: "opacity .15s",
};

export const btnGhost = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "transparent",
  color: C.ink,
  border: `1.5px solid ${C.line}`,
  borderRadius: 999,
  padding: "11px 20px",
  fontWeight: 500,
  fontSize: 14,
  transition: "all .15s",
};

export const input = {
  background: C.card2,
  border: `1px solid ${C.border}`,
  color: C.text,
  borderRadius: 14,
  padding: "12px 14px",
  fontSize: 14,
  width: "100%",
  outline: "none",
};

export function tag(bg, color) {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 600,
    background: bg,
    color,
  };
}

// Page title: big condensed uppercase (Super 8)
export const h1 = {
  fontFamily: F.display,
  fontSize: "clamp(44px, 6vw, 68px)",
  fontWeight: 800,
  textTransform: "uppercase",
  lineHeight: 0.92,
  letterSpacing: "0.005em",
  marginBottom: 12,
};

// Section heading
export const h2 = {
  fontFamily: F.display,
  fontSize: 26,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.02em",
  lineHeight: 1,
};

// Small tracked label above titles / stats
export const eyebrow = {
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: C.muted,
};

// Big stat numbers
export function num(size, color = C.ink) {
  return { fontFamily: F.display, fontSize: size, fontWeight: 800, lineHeight: 1, color };
}

// Reusable page header: eyebrow + title + subtitle
export const pageSub = { color: C.muted, fontSize: 15, marginBottom: 36, maxWidth: 520, lineHeight: 1.5 };

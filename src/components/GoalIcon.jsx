import { C, tint } from "../theme.js";
import { FiCode, FiBox, FiMonitor, FiBook, FiType, FiEdit, FiStar } from "react-icons/fi";

// Each goal icon sits on its own soft colour tile (Super 8-style accents).
const MAP = {
  code:     { Icon: FiCode,    bg: C.lavender },
  puzzle:   { Icon: FiBox,     bg: C.yellow },
  monitor:  { Icon: FiMonitor, bg: tint(C.teal, 0.22) },
  book:     { Icon: FiBook,    bg: tint(C.accent, 0.18) },
  keyboard: { Icon: FiType,    bg: tint(C.navy, 0.14) },
  edit:     { Icon: FiEdit,    bg: tint(C.green, 0.18) },
};
const FALLBACK = { Icon: FiStar, bg: C.card2 };

export const ICON_KEYS = Object.keys(MAP);

export default function GoalIcon({ name, size = 40, inverted = false }) {
  const { Icon, bg } = MAP[name] || FALLBACK;
  return (
    <span style={{
      width: size, height: size, borderRadius: size * 0.32, flexShrink: 0,
      background: inverted ? "rgba(255,255,255,0.12)" : bg,
      color: inverted ? "#fff" : C.ink,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
    }}>
      <Icon size={size * 0.45} />
    </span>
  );
}

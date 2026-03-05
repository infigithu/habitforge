// src/components/Settings.jsx
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { C, s } from "../theme";

export default function Settings({ user, data, onUpdateChallenge }) {
  const [title, setTitle] = useState(data?.challengeTitle || "");
  const [days,  setDays]  = useState(data?.challengeDays  || 30);
  const [start, setStart] = useState(data?.challengeStart || "");
  const [saved, setSaved] = useState(false);

  async function save() {
    await onUpdateChallenge({ challengeTitle: title, challengeDays: Number(days), challengeStart: start });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="animate-in">
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 900, marginBottom: 6 }}>⚙️ Settings</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>Customise your challenge.</p>

      {/* Profile */}
      <div style={{ ...s.card, padding: 26, marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 18 }}>Profile</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img
            src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName||"U")}&background=F5A623&color=000`}
            alt="avatar"
            style={{ width: 60, height: 60, borderRadius: "50%", border: `2px solid ${C.accent}` }}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{user.displayName}</div>
            <div style={{ color: C.muted, fontSize: 13 }}>{user.email}</div>
          </div>
        </div>
      </div>

      {/* Challenge config */}
      <div style={{ ...s.card, padding: 26, marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 18 }}>Challenge Details</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Challenge Title</div>
            <input style={s.input} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. 30-Day Python & DSA" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Total Days</div>
              <input style={s.input} type="number" min={1} max={365} value={days} onChange={e => setDays(e.target.value)} />
            </div>
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Start Date</div>
              <input style={s.input} type="date" value={start} onChange={e => setStart(e.target.value)} />
            </div>
          </div>
          <div>
            <button
              style={s.btnPrimary}
              onClick={save}
              onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {saved ? "✅ Saved!" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div style={{ ...s.card, padding: 26, border: `1px solid rgba(239,68,68,0.2)` }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Account</h2>
        <p style={{ color: C.muted, fontSize: 13, marginBottom: 16 }}>
          Your data is stored in Firebase under your Google account. Signing out will not delete your progress.
        </p>
        <button
          style={{ ...s.btnGhost, color: C.red, borderColor: "rgba(239,68,68,0.3)" }}
          onClick={() => signOut(auth)}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >🚪 Sign Out</button>
      </div>
    </div>
  );
}

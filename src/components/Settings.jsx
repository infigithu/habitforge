import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.js";
import { isDemo, exitDemo } from "../demo.js";
import { C, card, btnPrimary, btnGhost, input, tint, h1, h2, eyebrow, pageSub } from "../theme.js";
import { FiCheckCircle, FiLogOut } from "react-icons/fi";

export default function Settings({ user, data, onUpdateChallenge }) {
  const [title, setTitle] = useState(data?.challengeTitle || "");
  const [days,  setDays]  = useState(data?.challengeDays  || 30);
  const [start, setStart] = useState(data?.challengeStart || "");
  const [saved,  setSaved]  = useState(false);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    const ok = await onUpdateChallenge({
      challengeTitle: title,
      challengeDays:  Number(days),
      challengeStart: start,
    });
    setSaving(false);
    if (!ok) return; // Dashboard already showed an error toast
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const avatar = user?.photoURL
    || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || "U")}&background=FADC00&color=131313&size=80`;

  const label = { ...eyebrow, marginBottom: 8, display: "block" };

  return (
    <div className="fade-up" style={{ maxWidth: 720 }}>
      <div style={{ ...eyebrow, marginBottom: 12 }}>Preferences</div>
      <h1 style={h1}>Settings</h1>
      <p style={pageSub}>Customise your challenge.</p>

      {/* Profile */}
      <div style={{ ...card, padding: 26, marginBottom: 16, display: "flex", alignItems: "center", gap: 16 }}>
        <img
          src={avatar}
          alt="avatar"
          style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover" }}
        />
        <div>
          <div style={{ fontWeight: 600, fontSize: 18 }}>{user?.displayName}</div>
          <div style={{ color: C.muted, fontSize: 13 }}>{user?.email}</div>
        </div>
      </div>

      {/* Challenge config */}
      <div style={{ ...card, padding: 28, marginBottom: 16 }}>
        <h2 style={{ ...h2, marginBottom: 22 }}>Challenge details</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <span style={label}>Challenge title</span>
            <input
              style={input}
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. 30-Day Python & DSA"
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <span style={label}>Total days</span>
              <input
                style={input}
                type="number"
                min={1} max={365}
                value={days}
                onChange={e => setDays(e.target.value)}
              />
            </div>
            <div>
              <span style={label}>Start date</span>
              <input
                style={input}
                type="date"
                value={start}
                onChange={e => setStart(e.target.value)}
              />
            </div>
          </div>
          <div>
            <button
              style={{ ...btnPrimary, opacity: saving ? 0.6 : 1 }}
              onClick={save}
              disabled={saving}
              onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >{saving ? "Saving…" : saved ? <><FiCheckCircle size={14} />Saved</> : "Save changes"}</button>
          </div>
        </div>
      </div>

      {/* Sign out */}
      <div style={{ ...card, padding: 28 }}>
        <h2 style={{ ...h2, marginBottom: 8 }}>Account</h2>
        <p style={{ color: C.muted, fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
          Your data is stored in Firebase under your Google account.
          Signing out will not delete your progress.
        </p>
        <button
          style={{ ...btnGhost, color: C.red, borderColor: tint(C.red, 0.35) }}
          onClick={() => (isDemo ? exitDemo() : signOut(auth))}
          onMouseEnter={e => e.currentTarget.style.background = tint(C.red, 0.08)}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        ><FiLogOut size={14} />Sign out</button>
      </div>
    </div>
  );
}

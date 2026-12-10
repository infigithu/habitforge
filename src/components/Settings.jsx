import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.js";
import { C, card, btnPrimary, btnGhost, input } from "../theme.js";
import { FiSettings } from "react-icons/fi";

import { FiCheckCircle, FiLogOut } from "react-icons/fi";
export default function Settings({ user, data, onUpdateChallenge }) {
  const [title, setTitle] = useState(data?.challengeTitle || "");
  const [days,  setDays]  = useState(data?.challengeDays  || 30);
  const [start, setStart] = useState(data?.challengeStart || "");
  const [saved, setSaved] = useState(false);

  async function save() {
    await onUpdateChallenge({
      challengeTitle: title,
      challengeDays:  Number(days),
      challengeStart: start,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const avatar = user?.photoURL
    || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || "U")}&background=F5A623&color=000&size=80`;

  return (
    <div className="fade-up">
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 32, fontWeight: 900, marginBottom: 6,
      }}><FiSettings size={32} /> Settings</h1>
      <p style={{ color: C.muted, marginBottom: 32 }}>Customise your challenge.</p>

      {/* Profile */}
      <div style={{ ...card, padding: 26, marginBottom: 20 }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 18, fontWeight: 700, marginBottom: 18,
        }}>Profile</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img
            src={avatar}
            alt="avatar"
            style={{
              width: 60, height: 60, borderRadius: "50%",
              border: `2px solid ${C.accent}`,
            }}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{user?.displayName}</div>
            <div style={{ color: C.muted, fontSize: 13 }}>{user?.email}</div>
          </div>
        </div>
      </div>

      {/* Challenge config */}
      <div style={{ ...card, padding: 26, marginBottom: 20 }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 18, fontWeight: 700, marginBottom: 18,
        }}>Challenge Details</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Challenge Title</div>
            <input
              style={input}
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. 30-Day Python & DSA"
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Total Days</div>
              <input
                style={input}
                type="number"
                min={1} max={365}
                value={days}
                onChange={e => setDays(e.target.value)}
              />
            </div>
            <div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Start Date</div>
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
              style={btnPrimary}
              onClick={save}
              onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >{saved ? <><FiCheckCircle size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} />Saved!</> : "Save Changes"}</button>
          </div>
        </div>
      </div>

      {/* Sign out */}
      <div style={{
        ...card, padding: 26,
        border: "1px solid rgba(239,68,68,0.2)",
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 18, fontWeight: 700, marginBottom: 6,
        }}>Account</h2>
        <p style={{ color: C.muted, fontSize: 13, marginBottom: 18, lineHeight: 1.6 }}>
          Your data is stored in Firebase under your Google account.
          Signing out will not delete your progress.
        </p>
        <button
          style={{ ...btnGhost, color: C.red, borderColor: "rgba(239,68,68,0.3)" }}
          onClick={() => signOut(auth)}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.08)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        ><FiLogOut size={14} style={{ marginRight: 6, verticalAlign: "-2px" }} />Sign Out</button>
      </div>
    </div>
  );
}

import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase.js";
import { C, F, QUOTES, card, eyebrow } from "../theme.js";

import { FaFire } from "react-icons/fa";
function getSignInErrorMessage(err) {
  const code = err?.code;
  switch (code) {
    case "auth/unauthorized-domain":
      return "This domain isn't authorized for sign-in. Add it under Firebase Console → Authentication → Settings → Authorized domains.";
    case "auth/popup-closed-by-user":
      return "Sign-in was cancelled. Please try again.";
    case "auth/popup-blocked":
      return "Pop-up was blocked by your browser. Please allow pop-ups and try again.";
    case "auth/invalid-api-key":
    case "auth/configuration-not-found":
      return "Firebase is not configured. Check your VITE_FIREBASE_* environment variables.";
    default:
      return code ? `Sign-in failed (${code}). Please try again.` : "Sign-in failed. Please try again.";
  }
}

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [quote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  async function signIn() {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, provider);
    } catch (e) {
      console.error(e);
      setError(getSignInErrorMessage(e));
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    }}>
      <div className="fade-up" style={{ width: "100%", maxWidth: 460 }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 13, background: C.ink,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <FaFire size={19} color={C.yellow} />
          </div>
          <span style={{
            fontFamily: F.display, fontSize: 24, fontWeight: 800,
            textTransform: "uppercase", letterSpacing: "0.02em",
          }}>HabitForge</span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: F.display,
          fontSize: "clamp(56px, 12vw, 88px)", fontWeight: 900,
          textTransform: "uppercase", lineHeight: 0.98,
          margin: "0 0 18px",
        }}>
          Build the habit.<br />
          <span style={{
            background: C.yellow, padding: "0 10px", borderRadius: 14,
            boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone",
          }}>Show up daily.</span>
        </h1>
        <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.5, marginBottom: 32, maxWidth: 380 }}>
          A calm little tracker for any habit or goal. Log your days, keep your streak, see your friends.
        </p>

        {/* Card */}
        <div style={{ ...card, padding: 28 }}>
          <button
            onClick={signIn}
            disabled={loading}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              background: C.ink,
              color: "#fff",
              border: "none",
              borderRadius: 999,
              padding: "15px 20px",
              fontSize: 15,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              transition: "opacity .15s",
            }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = ".88"; }}
            onMouseLeave={e => { if (!loading) e.currentTarget.style.opacity = "1"; }}
          >
            {loading ? (
              <div style={{
                width: 18, height: 18,
                border: "2px solid rgba(255,255,255,0.3)",
                borderTop: "2px solid #fff",
                borderRadius: "50%",
                animation: "spin .7s linear infinite",
              }} />
            ) : (
              <span style={{
                width: 26, height: 26, borderRadius: "50%", background: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </span>
            )}
            {loading ? "Signing in…" : "Continue with Google"}
          </button>

          {error && (
            <p style={{ color: C.red, fontSize: 13, marginTop: 12, textAlign: "center" }}>
              {error}
            </p>
          )}

          {/* Quote */}
          <div style={{
            marginTop: 22,
            padding: "16px 18px",
            background: C.card2,
            borderRadius: 16,
          }}>
            <div style={{ ...eyebrow, marginBottom: 6 }}>Today's thought</div>
            <p style={{ fontSize: 14, color: C.ink, lineHeight: 1.55 }}>
              “{quote}”
            </p>
          </div>
        </div>

        <p style={{ color: C.muted, fontSize: 12, marginTop: 18 }}>
          Free forever · Your data stays private
        </p>
      </div>
    </div>
  );
}

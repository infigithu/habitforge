// src/pages/Login.jsx
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { C, QUOTES } from "../theme";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  async function handleGoogle() {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      // App.jsx listener will redirect automatically
    } catch (e) {
      setError("Sign-in failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh", background: C.bg, display: "flex",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Background decoration */}
      <div style={{
        position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none",
      }}>
        <div style={{
          position: "absolute", top: -120, right: -120,
          width: 500, height: 500, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)`,
        }} />
        <div style={{
          position: "absolute", bottom: -100, left: -100,
          width: 400, height: 400, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(78,205,196,0.06) 0%, transparent 70%)`,
        }} />
      </div>

      <div className="animate-in" style={{
        width: "100%", maxWidth: 420, padding: "0 24px",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>🔥</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 40, fontWeight: 900, color: C.accent,
            letterSpacing: "-1px",
          }}>
            HabitForge
          </h1>
          <p style={{ color: C.muted, marginTop: 8, fontSize: 15 }}>
            Build the habit. Crush the 30 days.
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: C.card, border: `1px solid rgba(255,255,255,0.07)`,
          borderRadius: 20, padding: 36,
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 22, fontWeight: 700, marginBottom: 8,
          }}>
            Welcome back
          </h2>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 28, lineHeight: 1.6 }}>
            Sign in to track your progress, maintain streaks, and stay accountable.
          </p>

          {/* Google Button */}
          <button
            onClick={handleGoogle}
            disabled={loading}
            style={{
              width: "100%",
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: 12,
              background: loading ? C.card2 : "#fff",
              color: "#1a1a1a",
              border: "none",
              borderRadius: 12,
              padding: "14px 20px",
              fontSize: 15,
              fontWeight: 600,
              transition: "all .2s",
              opacity: loading ? 0.7 : 1,
            }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {loading ? (
              <div style={{ width: 20, height: 20, border: "2px solid #ccc", borderTop: "2px solid #333", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            )}
            {loading ? "Signing in…" : "Continue with Google"}
          </button>

          {error && (
            <p style={{ color: C.red, fontSize: 13, marginTop: 12, textAlign: "center" }}>
              {error}
            </p>
          )}

          <div style={{
            marginTop: 28, padding: "16px 20px",
            background: C.card2, borderRadius: 12,
            borderLeft: `3px solid ${C.accent}`,
          }}>
            <p style={{ fontSize: 13, color: C.muted2, fontStyle: "italic", lineHeight: 1.6 }}>
              "{quote}"
            </p>
          </div>
        </div>

        <p style={{ textAlign: "center", color: C.muted, fontSize: 12, marginTop: 20 }}>
          Your data is saved per Google account. Free & private.
        </p>
      </div>
    </div>
  );
}

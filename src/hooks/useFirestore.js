import { useState, useEffect, useCallback } from "react";
import {
  doc, setDoc, updateDoc, onSnapshot,
  collection, getDocs, serverTimestamp,
} from "firebase/firestore";
import { db }            from "../firebase.js";
import { DEFAULT_GOALS } from "../theme.js";

function today() {
  return new Date().toISOString().split("T")[0];
}

// ── Own user data (real-time) ──────────────────────────────────────────────
export function useUserData(user) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }

    const ref = doc(db, "users", user.uid);

    const unsub = onSnapshot(ref, async (snap) => {
      if (snap.exists()) {
        setData(snap.data());
      } else {
        // First login — create their document
        const initial = {
          uid:            user.uid,
          displayName:    user.displayName  || "Anonymous",
          email:          user.email        || "",
          photoURL:       user.photoURL     || "",
          challengeTitle: "30-Day Python & DSA Challenge",
          challengeStart: today(),
          challengeDays:  30,
          goals:          DEFAULT_GOALS,
          streakData:     {},
          createdAt:      serverTimestamp(),
        };
        await setDoc(ref, initial);
        setData(initial);
      }
      setLoading(false);
    });

    return unsub;
  }, [user?.uid]);

  const ref = user ? doc(db, "users", user.uid) : null;

  const updateGoals = useCallback(async (goals) => {
    if (!ref) return;
    await updateDoc(ref, { goals });
  }, [user?.uid]);

  const markDay = useCallback(async (dateStr, status) => {
    if (!ref) return;
    await updateDoc(ref, { [`streakData.${dateStr}`]: status });
  }, [user?.uid]);

  const updateChallenge = useCallback(async (fields) => {
    if (!ref) return;
    await updateDoc(ref, fields);
  }, [user?.uid]);

  return { data, loading, updateGoals, markDay, updateChallenge };
}

// ── Community: all users (read-only) ──────────────────────────────────────
export function useCommunityUsers(uid) {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!uid) {
      console.log("[Community] No UID, skipping fetch");
      setUsers([]);
      setLoading(false);
      return;
    }

    console.log("[Community] Setting up listener for uid:", uid);
    try {
      const q = collection(db, "users");
      const unsub = onSnapshot(q, (snap) => {
        console.log("[Community] Snapshot received with", snap.docs.length, "docs");
        const list = snap.docs.map((d) => {
          const u = d.data();
          return {
            uid:            u.uid            || d.id,
            displayName:    u.displayName    || "Anonymous",
            photoURL:       u.photoURL       || "",
            challengeTitle: u.challengeTitle || "30-Day Challenge",
            challengeStart: u.challengeStart || null,
            challengeDays:  u.challengeDays  || 30,
            streakData:     u.streakData     || {},
          };
        });
        console.log("[Community] Normalized list:", list);
        setUsers(list);
        setLoading(false);
        setError(null);
      }, (e) => {
        console.error("[Community] Snapshot error:", e.code, e.message);
        setError(e.message);
        setUsers([]);
        setLoading(false);
      });
      
      return unsub;
    } catch (err) {
      console.error("[Community] Setup error:", err);
      setError(err.message);
      setLoading(false);
      return;
    }
  }, [uid]);

  return { users, loading, error };
}

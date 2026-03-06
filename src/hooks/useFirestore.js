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

  async function fetchAll() {
    try {
      const snap = await getDocs(collection(db, "users"));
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
      setUsers(list);
    } catch (e) {
      console.error("Community fetch:", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // if there's no user id we have nothing to load – make sure we
    // reset state so consuming components (dashboard) don't spin
    if (!uid) {
      setUsers([]);
      setLoading(false);
      return;
    }

    fetchAll();
    const timer = setInterval(fetchAll, 60000);
    return () => clearInterval(timer);
  }, [uid]);

  return { users, loading };
}

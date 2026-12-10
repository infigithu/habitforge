import { useState, useEffect, useCallback } from "react";
import {
  doc, setDoc, updateDoc, onSnapshot,
  collection, getDocs, serverTimestamp,
} from "firebase/firestore";
import { db }            from "../firebase.js";
import { DEFAULT_GOALS } from "../theme.js";
import { todayKey } from "../utils/dates.js";
import { isDemo, useDemoUserData, useDemoCommunityUsers } from "../demo.js";

// ── Own user data (real-time) ──────────────────────────────────────────────
function useFirebaseUserData(user) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }

    const ref = doc(db, "users", user.uid);

    const unsub = onSnapshot(ref, async (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        const today = todayKey();
        if (d.goalsDate !== today) {
          // New day: "Today's Goals" start unchecked again. The write re-fires
          // the snapshot with goalsDate === today, so this runs once per day.
          const goals = (d.goals || []).map((g) => ({ ...g, done: false }));
          setData({ ...d, goals, goalsDate: today });
          updateDoc(ref, { goals, goalsDate: today }).catch((e) =>
            console.error("Daily goal reset failed:", e));
        } else {
          setData(d);
        }
      } else {
        // First login — create their document
        const initial = {
          uid:            user.uid,
          displayName:    user.displayName  || "Anonymous",
          photoURL:       user.photoURL     || "",
          challengeTitle: "30-Day Python & DSA Challenge",
          challengeStart: todayKey(),
          challengeDays:  30,
          goals:          DEFAULT_GOALS,
          goalsDate:      todayKey(),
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
function useFirebaseCommunityUsers(uid) {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!uid) {
      setUsers([]);
      setLoading(false);
      return;
    }
    try {
      const q = collection(db, "users");
      const unsub = onSnapshot(q, (snap) => {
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

// `isDemo` is fixed for the page's lifetime, so the same hook runs every render.
export const useUserData       = isDemo ? useDemoUserData       : useFirebaseUserData;
export const useCommunityUsers = isDemo ? useDemoCommunityUsers : useFirebaseCommunityUsers;

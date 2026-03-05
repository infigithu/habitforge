// src/hooks/useFirestore.js
// Handles all reads & writes to Firestore for a given user.

import { useState, useEffect, useCallback } from "react";
import {
  doc, getDoc, setDoc, updateDoc, onSnapshot, serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { DEFAULT_GOALS } from "../theme";

const todayStr = () => new Date().toISOString().split("T")[0];

export function useUserData(user) {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);

  // Doc path: users/{uid}
  const ref = user ? doc(db, "users", user.uid) : null;

  // Real-time listener
  useEffect(() => {
    if (!ref) { setLoading(false); return; }

    const unsub = onSnapshot(ref, async (snap) => {
      if (snap.exists()) {
        setData(snap.data());
      } else {
        // First-time user — create default document
        const initial = {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          challengeTitle: "30-Day Python & DSA Challenge",
          challengeStart: todayStr(),
          challengeDays: 30,
          goals: DEFAULT_GOALS,
          streakData: {},     // { "2024-06-01": "done" | "missed" }
          createdAt: serverTimestamp(),
        };
        await setDoc(ref, initial);
        setData(initial);
      }
      setLoading(false);
    });

    return unsub;
  }, [user?.uid]);

  // ── Writers ────────────────────────────────────────────────────────────────

  const updateGoals = useCallback(async (goals) => {
    if (!ref) return;
    await updateDoc(ref, { goals });
  }, [ref]);

  const markDay = useCallback(async (dateStr, status) => {
    if (!ref) return;
    await updateDoc(ref, { [`streakData.${dateStr}`]: status });
  }, [ref]);

  const updateChallenge = useCallback(async (fields) => {
    if (!ref) return;
    await updateDoc(ref, fields);
  }, [ref]);

  return { data, loading, updateGoals, markDay, updateChallenge };
}

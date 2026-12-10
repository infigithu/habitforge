import { describe, it, expect } from "vitest";
import { makeDemoData, makeDemoCommunity, buildStreak } from "./demo.js";
import { calcStreak, calcBest, calcRate, challengeDay } from "./utils/dates.js";

describe("demo data", () => {
  it("buildStreak yields the requested current streak", () => {
    expect(calcStreak(buildStreak({ streak: 5 }))).toBe(5);
    expect(calcStreak(buildStreak({ streak: 5, todayDone: false }))).toBe(5);
    expect(calcStreak(buildStreak({ streak: 0, todayDone: false }))).toBe(0);
  });
  it("demo user is on day 18 with a 9-day streak", () => {
    const d = makeDemoData();
    expect(challengeDay(d.challengeStart)).toBe(18);
    expect(calcStreak(d.streakData)).toBe(9);
    expect(calcBest(d.streakData)).toBe(9);
    expect(calcRate(d.streakData)).toBeGreaterThan(70);
  });
  it("community includes the demo user and several members", () => {
    const users = makeDemoCommunity();
    expect(users.length).toBeGreaterThanOrEqual(5);
    expect(users[0].uid).toBe("demo-user");
  });
});

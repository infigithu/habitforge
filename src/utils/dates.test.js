import { describe, it, expect, vi, afterEach } from "vitest";
import { toKey, fromKey, addDays, diffDays, calcStreak, calcBest, calcRate, challengeDay } from "./dates.js";

afterEach(() => vi.useRealTimers());
const at = (iso) => vi.useFakeTimers().setSystemTime(new Date(iso));

describe("dates", () => {
  it("round-trips keys in local time", () => {
    expect(toKey(fromKey("2026-03-01"))).toBe("2026-03-01");
  });
  it("addDays crosses month and year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });
  it("diffDays", () => expect(diffDays("2026-01-01", "2026-01-31")).toBe(30));
  it("challengeDay is 1-based and clamped", () => {
    at("2026-05-10T12:00:00");
    expect(challengeDay("2026-05-10")).toBe(1);
    expect(challengeDay("2026-05-01")).toBe(10);
    expect(challengeDay("2026-06-01")).toBe(1);
  });
});

describe("streaks", () => {
  it("counts today when done", () => {
    at("2026-05-10T12:00:00");
    expect(calcStreak({ "2026-05-10": "done", "2026-05-09": "done" })).toBe(2);
  });
  it("keeps streak alive when today not yet logged", () => {
    at("2026-05-10T12:00:00");
    expect(calcStreak({ "2026-05-09": "done", "2026-05-08": "done" })).toBe(2);
  });
  it("breaks on a missed or skipped day", () => {
    at("2026-05-10T12:00:00");
    expect(calcStreak({ "2026-05-10": "done", "2026-05-09": "missed", "2026-05-08": "done" })).toBe(1);
    expect(calcStreak({ "2026-05-10": "done", "2026-05-08": "done" })).toBe(1);
  });
  it("calcBest requires consecutive calendar days", () => {
    expect(calcBest({ "2026-05-01": "done", "2026-05-02": "done", "2026-05-04": "done" })).toBe(2);
  });
  it("calcRate", () => {
    expect(calcRate({})).toBe(0);
    expect(calcRate({ a: "done", b: "missed" })).toBe(50);
  });
});

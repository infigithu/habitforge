# Submission kit: Claude Student Builds

Copy-paste material for the submission form, plus a checklist. **Check the challenge's official rules page**; the fields below are the ones student Claude build challenges usually ask for.

## Checklist

- [ ] Repo is **public** on GitHub
- [ ] App is deployed and the live URL works in an incognito window
- [ ] Live URL added to Firebase → Authentication → Settings → **Authorized domains**
- [ ] Live URL filled into `README.md` (top links) and `docs/presentation.html` (`#live-link`)
- [ ] 3 screenshots saved in `docs/screenshots/` as `dashboard.png`, `streak.png`, `community.png`
- [ ] Demo video recorded (script below), uploaded (YouTube unlisted / Loom), and linked in the README
- [ ] Your college added on the title slide of `docs/presentation.html`
- [ ] `npm test` and `npm run build` pass

## Project name
HabitForge

## Tagline (one line)
A 30-day challenge tracker that turns study plans into streaks, with a live community board to keep you honest.

## Short description (~150 words)
Most students start a "30 days of DSA" plan and quit by day 4, because progress is invisible, missed days go unnoticed, and they're studying alone. HabitForge turns a learning goal into a time-boxed challenge. Each day you get a customizable checklist that resets every morning, a streak to protect (with a 90-day heatmap and a best-streak record), a calendar and progress view, and a real-time community board. Friends can see each other's streaks, badges and whether they studied today. It's built with React, Vite and Firebase (Google sign-in plus Firestore real-time listeners), needs no backend, and runs on free tiers. I built it with Claude Code as a pair programmer. Claude moved the streak math into a unit-tested module, found and fixed silent save failures, and helped me redesign the UI. I reviewed and committed every change myself.

## How I used Claude
- **Claude Code** in my terminal, working directly on the repo.
- **Refactoring:** the duplicated date and streak calculations were spread across components. Claude pulled them into `src/utils/dates.js` and wrote a Vitest suite for them.
- **Bug fixing:** writes to Firestore could fail silently while the UI still said "Saved!". All writes now go through one error-handling path that shows an error toast, and Settings only confirms after a successful save.
- **Design:** a full visual redesign (tokens in `src/theme.js`) and mobile layout fixes.
- Claude-assisted commits have a `Co-Authored-By: Claude` trailer in the git log.

## Tech stack
React 18, Vite 5, React Router 6, Firebase Auth (Google), Cloud Firestore, react-icons, Vitest.

## Challenges
- **Streak correctness:** deciding whether "today" counts before it's logged, and handling local dates rather than UTC. Solved with pure functions and unit tests.
- **Live community data:** the board first loaded once and went stale. Switching to `onSnapshot` made it real-time.
- **Privacy:** the community board needs to read other users' data, so the Firestore rules allow reads to any signed-in user but writes only by the owner, and emails are never stored.

## Demo video script (≈90 seconds)
1. **(0–10s)** Hook: "Most 30-day study plans die on day 4. HabitForge is built to stop that."
2. **(10–20s)** Sign in with Google and land on the dashboard. Point out the challenge day, success rate and journey strip.
3. **(20–35s)** Tick off a few of today's goals, then add a custom goal on the Goals tab.
4. **(35–50s)** Streak board: mark today as done, and the streak and heatmap update.
5. **(50–60s)** Calendar: fix a past day. Progress: show the rings.
6. **(60–75s)** Community: show the live leaderboard. If you can, show a second browser marking a day so it updates live.
7. **(75–90s)** Built with Claude: show the git log co-author lines and `dates.test.js` passing, then close with the live URL.

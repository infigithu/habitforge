<div align="center">

<img src="public/favicon.svg" width="72" alt="HabitForge logo" />

# HabitForge

**A 30-day challenge tracker for students who want to stay consistent, with friends keeping them honest.**

[Presentation](docs/presentation.html) · [Setup guide](docs/SETUP.md)
<!-- Add when ready: [Live demo](URL) · [Demo video](URL) · -->

![React](https://img.shields.io/badge/React-18-131313?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-131313?logo=vite)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-131313?logo=firebase)
![Tests](https://img.shields.io/badge/tests-vitest-131313?logo=vitest)
![License](https://img.shields.io/badge/license-MIT-131313)

</div>

---

## The problem

Every student has started a "30 days of DSA" or "learn Python this month" plan. Most of those plans end around day 4. The hard part is keeping going after the first few days. Notes apps and to-do lists don't help with that because:

- nothing shows you the days you've already put in,
- a missed day goes by without anyone noticing,
- you're doing it alone.

## The solution

HabitForge turns a learning goal into a **time-boxed challenge**. You get a daily checklist, a streak to protect, and a community board where your friends can see whether you showed up today.

<!-- Add screenshots to docs/screenshots/, then uncomment:
| Dashboard | Streak board | Community |
|---|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Streak board](docs/screenshots/streak.png) | ![Community](docs/screenshots/community.png) |
-->

## Features

| | Feature | What it does |
|---|---|---|
| 🏠 | **Dashboard** | Today's goals, success rate, current day of the challenge, and a strip showing the whole journey |
| ✅ | **Daily goals** | A customizable checklist with icons and time estimates. It resets every morning on its own |
| 🔥 | **Streak board** | Mark today done or missed. Shows the current streak (still counted mid-day if you haven't logged yet), your best streak, and a 90-day heatmap |
| 📅 | **Calendar** | A month view of every logged day. Click a past day to fix it |
| 📈 | **Progress** | Rings for challenge completion, consistency and today's goals, plus a week-by-week breakdown |
| 👥 | **Community** | A **real-time** leaderboard of everyone's streaks, with badges (Starting → Building → On fire → Legend) and a "studied today?" indicator |
| ⚙️ | **Settings** | Rename your challenge and change its length or start date |
| 🔐 | **Google sign-in** | One click to sign in. Your data syncs across devices |

## How it works

```
 Browser (React 18 + Vite)                     Firebase
┌──────────────────────────────┐        ┌──────────────────────────┐
│ App.jsx  ── auth gate ───────┼──────► │ Auth (Google provider)   │
│ Dashboard.jsx (tabs, lazy)   │        │                          │
│   └ useUserData()  ◄─────────┼─ live ─┤ Firestore /users/{uid}   │
│   └ useCommunityUsers() ◄────┼─ live ─┤  goals, streakData,      │
│ utils/dates.js (pure, tested)│        │  challenge settings      │
└──────────────────────────────┘        └──────────────────────────┘
```

- **No backend to run.** Everything is static hosting plus Firebase, so it costs nothing to run.
- **Real-time everywhere.** Both your own data and the community board use Firestore `onSnapshot`, so changes show up instantly on every device.
- **Locked-down data.** The rules in [`firestore.rules`](firestore.rules) let signed-in users *read* profiles for the community board, but only the owner can *write* to theirs. Emails are never stored.
- **Streak logic is pure and unit-tested.** `src/utils/dates.js` has no Firebase or React dependency and is covered by `src/utils/dates.test.js`.
- **Fast first load.** Each tab is lazy-loaded and Firebase is split into its own chunk.

## Tech stack

React 18 · Vite 5 · React Router 6 · Firebase Auth + Firestore · react-icons · Vitest

## Run it locally

```bash
git clone https://github.com/infigithu/habitforge.git
cd habitforge
npm install
cp .env.example .env      # fill in your Firebase web config
npm run dev               # http://localhost:5173
npm test                  # run the unit tests
```

Setting up a Firebase project takes about 10 minutes and is covered step by step in **[docs/SETUP.md](docs/SETUP.md)**.

## Built with Claude

I built HabitForge alongside **Claude** (Anthropic), mostly through Claude Code. Claude helped me:

- **Refactor safely:** it pulled the duplicated date and streak math out of the components into `utils/dates.js` and wrote the Vitest suite that now protects it.
- **Fix real bugs:** silent write failures now show an error toast, and Settings only says "Saved" when the save actually succeeds.
- **Redesign the UI:** cream canvas, black navigation rail, condensed display type, and a mobile-friendly layout.

Every change was reviewed and committed by me. Claude-assisted commits carry a `Co-Authored-By: Claude` trailer in the git history.

## Project structure

```
src/
├── App.jsx                 # auth gate + routes
├── firebase.js             # Firebase init from env vars
├── hooks/useFirestore.js   # real-time user + community data
├── pages/                  # Login, Dashboard (tab shell)
├── components/             # one file per tab + Sidebar, Toast, GoalIcon
├── utils/dates.js          # streak / rate / calendar math (+ tests)
└── theme.js                # design tokens and default goals
```

## Roadmap

- [ ] Friend groups instead of one global board
- [ ] Reminder notifications before the day ends
- [ ] Weekly AI reflection: Claude summarizes your notes and suggests what to focus on next
- [ ] Offline support (PWA)

## License

[MIT](LICENSE) © Ritik Sharma

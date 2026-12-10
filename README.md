<div align="center">

<img src="public/favicon.svg" width="72" alt="HabitForge logo" />

# HabitForge

**A habit and goal tracker for building consistency: daily goals, streaks, and friends to keep you honest.**

[Setup guide](docs/SETUP.md)

![React](https://img.shields.io/badge/React-18-131313?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-131313?logo=vite)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-131313?logo=firebase)
![Tests](https://img.shields.io/badge/tests-vitest-131313?logo=vitest)
![License](https://img.shields.io/badge/license-MIT-131313)

</div>

---

## The problem

Everyone has started a new habit or goal, like studying daily, working out, or learning a skill, and watched it fade after the first few days. The hard part is keeping going. Notes apps and to-do lists don't help with that because:

- nothing shows you the days you've already put in,
- a missed day goes by without anyone noticing,
- you're doing it alone.

## The solution

HabitForge turns any goal into a **challenge you set yourself**, whether it's 7 days, 30 days or 100. You get a daily checklist, a streak to protect, and a community board where your friends can see whether you showed up today.

| Dashboard | Streak board |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Streak board](docs/screenshots/streak.png) |

| Calendar | Progress | Community |
|---|---|---|
| ![Calendar](docs/screenshots/calendar.png) | ![Progress](docs/screenshots/progress.png) | ![Community](docs/screenshots/community.png) |

<sub>Screenshots use the built-in [demo mode](#demo-mode) with fictional sample data.</sub>

## Features

| | Feature | What it does |
|---|---|---|
| 🏠 | **Dashboard** | Today's goals, success rate, current day of the challenge, and a strip showing the whole journey |
| ✅ | **Daily goals** | A customizable checklist with icons and time estimates. It resets every morning on its own |
| 🔥 | **Streak board** | Mark today done or missed. Shows the current streak (still counted mid-day if you haven't logged yet), your best streak, and a 90-day heatmap |
| 📅 | **Calendar** | A month view of every logged day. Click a past day to fix it |
| 📈 | **Progress** | Rings for challenge completion, consistency and today's goals, plus a week-by-week breakdown |
| 👥 | **Community** | A **real-time** leaderboard of everyone's streaks, with badges (Starting → Building → On fire → Legend) and a "studied today?" indicator |
| ⚙️ | **Settings** | Name your challenge, and set how long it runs and when it starts |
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

## Demo mode

Want to look around without signing in? Run the app and open **`/?demo=1`** (for example `http://localhost:5173/?demo=1`). You get a fully working app with sample data: tick goals, log days, browse the community board. Nothing is read from or written to Firebase, and changes reset when you reload.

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

## Project structure

```
src/
├── App.jsx                 # auth gate + routes
├── firebase.js             # Firebase init from env vars
├── demo.js                 # ?demo=1 sample data + in-memory hooks
├── hooks/useFirestore.js   # real-time user + community data
├── pages/                  # Login, Dashboard (tab shell)
├── components/             # one file per tab + Sidebar, Toast, GoalIcon
├── utils/dates.js          # streak / rate / calendar math (+ tests)
└── theme.js                # design tokens and default goals
```

## Roadmap

- [ ] Friend groups instead of one global board
- [ ] Reminder notifications before the day ends
- [ ] Weekly reflection that summarizes your notes and suggests what to focus on next
- [ ] Offline support (PWA)

## License

[MIT](LICENSE)

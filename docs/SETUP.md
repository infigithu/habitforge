# HabitForge — Setup & Deployment Guide

← Back to the [README](../README.md)

> **Stack**: React (Vite) + Firebase (Auth + Firestore) + Vercel  
> **Cost**: 100% FREE forever for personal use

---

## 📋 What You'll Need
- A Google account (for Firebase)
- A GitHub account (for Vercel deployment)
- Node.js installed on your computer ([nodejs.org](https://nodejs.org))

---

## STEP 1 — Set Up Firebase (10 minutes)

### 1.1 Create a Firebase Project
1. Go to **[console.firebase.google.com](https://console.firebase.google.com)**
2. Click **"Add project"**
3. Name it `habitforge` (or anything you like)
4. Disable Google Analytics (not needed) → Click **"Create project"**

### 1.2 Enable Google Authentication
1. In the left sidebar → **Build → Authentication**
2. Click **"Get started"**
3. Click **"Google"** under Sign-in providers
4. Toggle it **Enabled**
5. Add your **Project support email** (your Gmail)
6. Click **"Save"**

### 1.3 Create Firestore Database
1. In left sidebar → **Build → Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in production mode"** → Next
4. Select any location (e.g. `asia-south1` for India) → **Enable**

### 1.4 Set Firestore Security Rules
1. In Firestore → **Rules** tab
2. Replace all content with the contents of [`firestore.rules`](../firestore.rules):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Anyone logged in can READ any user (for Community tab)
      allow read: if request.auth != null;
      // But only YOU can WRITE your own data
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **"Publish"**

> ✅ This lets the Community tab show all users, while keeping writes private.
> Emails are never exposed — only name, photo, streak, and challenge title are shown.

### 1.5 Get Your Firebase Config
1. In Firebase → **Project Settings** (gear icon top-left)
2. Scroll down to **"Your apps"** section
3. Click **"</ >"** (Web app icon)
4. Register app name: `habitforge-web` → **Register app**
5. Copy the `firebaseConfig` object — you'll need these values

---

## STEP 2 — Configure Your Project

### 2.1 Create your `.env` file
In the project root folder, create a file called `.env` (copy from `.env.example`):

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=habitforge-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=habitforge-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=habitforge-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

Fill in the values from your Firebase config.

### 2.2 Install dependencies & run locally
```bash
npm install
npm run dev
```

Open `http://localhost:5173` — your app should load! Test Google login.

---

## STEP 3 — Fork or clone on GitHub

Fork this repo (or push your clone to a new GitHub repo) so Vercel can import it.

---

## STEP 4 — Deploy to Vercel (5 minutes)

1. Go to **[vercel.com](https://vercel.com)** → Sign up with GitHub
2. Click **"New Project"**
3. Import your `habitforge` GitHub repo
4. **IMPORTANT**: Add Environment Variables:
   - Click "Environment Variables" before deploying
   - Add each variable from your `.env` file
5. Click **"Deploy"**

✅ Vercel gives you a free URL like: `habitforge-xyz.vercel.app`

---

## STEP 5 — Add Your Vercel Domain to Firebase

After deployment, you must whitelist your Vercel URL in Firebase:

1. Firebase Console → **Authentication → Settings**
2. Under **"Authorized domains"** → **"Add domain"**
3. Add your Vercel URL: `habitforge-xyz.vercel.app`
4. Click **"Add"**

---

## ✅ Done! Share Your Link

Your app is now live at your Vercel URL. Share it with friends — everyone who visits can log in with their Google account and their data is saved separately.

---

## 🔄 Future Updates

Whenever you make changes:
```bash
git add .
git commit -m "update"
git push
```

Vercel auto-deploys on every push! ✨

---

## 💡 Firebase Free Tier Limits (Spark Plan)

| Resource         | Free Limit          | Your usage           |
|-----------------|---------------------|----------------------|
| Auth users      | Unlimited           | ✅ Fine               |
| Firestore reads | 50,000/day          | ✅ Way more than enough |
| Firestore writes| 20,000/day          | ✅ Fine               |
| Hosting         | 10 GB/month         | Using Vercel instead |

You would need **thousands of daily active users** to hit these limits.

#### Testing the community tab

After you have at least two users signed up in the app you can exercise the
community feature:

1. log in with one account and open the **Community** tab on the dashboard.
   you should see your own card at the top and the other user(s) below.
2. switch to the second account (either in another browser or by logging out
   then logging in again) and verify the first user appears there as well.
3. create / update streaks for either user and watch — the board now
   updates in real time via an `onSnapshot` listener, so changes appear
   immediately without needing to wait or refresh.

If the tab stays stuck on "Loading…" make sure your auth state is being
passed through; the hook resets when there is no user id and uses a
real-time listener once you are logged in.

The Firestore security rules already allow any authenticated client to
read `/users/*` which is what the community board relies on.  (Writes are
restricted to the owner.)

---

## 🛠 Troubleshooting

**"auth/unauthorized-domain" error?**  
→ Add your Vercel URL to Firebase Authorized Domains (Step 5)

**"Missing .env variables"?**  
→ Make sure all the VITE_FIREBASE_* variables are set in Vercel project settings

**Blank page after login?**  
→ Check browser console for errors. Usually a Firestore rules issue.

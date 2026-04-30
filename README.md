# AP Stats — A Study Arcade

A practice app for AP Statistics built like an arcade cabinet. Watch a video, study flashcards, drill MCQs with a confidence dial, fight unit bosses, work FRQs against the rubric, take the full timed exam.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind v4 · Supabase (auth + sync, optional)

## Features

- **9 units** — each with its own color, boss, and 5-step path: Watch · Study · Drill · FRQ · Boss
- **63 original MCQs** with confidence-weighted scoring (right + sure scores big; wrong + sure stings)
- **18 FRQs** with rubric reveal and honest-grade pledge
- **80 flashcards** (terms / formulas / conditions / interpret / traps) with spaced repetition (1d → 3d → 7d → 21d)
- **Boss rounds** — 5-question gauntlet, no retries, win 80%+ for the unit pin
- **Daily challenge** — one MCQ per day, deterministic per date, tracks streak
- **Exam simulator** — full timed run with self-graded FRQs, lands on the report card
- **Mistake queue** — every wrong answer comes back at +1d / +3d / +7d / +14d until you nail it twice
- **Results page** — Spotify-Wrapped-style with Brier-score calibration grade, per-unit accuracy, mastery medals
- **Continue hero** — picks up where you left off across all 9 units
- **Optional Supabase backend** — magic-link sign-in, progress syncs across devices. App works offline-first via localStorage.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Everything works without a backend — progress is saved to localStorage.

## Enable sign-in (optional)

Follow `SETUP_BACKEND.md`. Short version:

1. Create a Supabase project at https://supabase.com
2. SQL editor → run `supabase/migrations/0001_progress.sql`
3. Auth → URL Configuration → add `http://localhost:3000/auth/callback` (and your prod URL when deployed)
4. Copy `.env.example` to `.env.local`, paste in your project URL + anon key
5. Restart `npm run dev` — the SIGN IN button appears in the navbar

Sync behavior:

- Local-first writes (every action lands in localStorage immediately)
- Debounce-pushed to Supabase ~1.5s after the latest change while signed in
- On sign-in: server's `updated_at` is compared to local timestamp; newer wins
- Sign-out keeps localStorage; sign back in to push changes

## Project layout

```
app/                  Next.js App Router routes
  page.tsx            Landing (hero + unit grid + continue tile)
  unit/[id]/          Per-unit page with the linear stepper
  study/[unit]/       Flashcard deck
  mcq/                MCQ drill (confidence betting)
  frq/[unit]/         FRQ with rubric + honor pledge
  boss/[unit]/        Boss-round gauntlet
  exam/               Full timed exam simulator
  daily/              Daily challenge
  review/             Mistake-queue spaced repetition
  results/            Stats Unwrapped report card
  login/              Magic-link sign-in
  auth/{callback,signout}/  Auth route handlers
components/           UnitStepper · ContinueHero · DailyTile · AuthButton · ProgressSync · ...
data/
  units.json          9-unit metadata + curated YouTube/Khan resources
  questions.ts        63 MCQs + 18 FRQs (original AP-style content)
  flashcards.ts       80 spaced-repetition cards
lib/
  storage.ts          localStorage hooks + path helpers
  path.ts             Step-status + mastery-tier computation
  cohort.ts           Deterministic fake "cohort histogram" per question
  supabase/           Browser/server SSR clients
proxy.ts              Next 16 proxy (formerly middleware) for session cookies
supabase/
  migrations/         Schema — single user_progress JSONB row per user, RLS-locked
```

## Deploy

The app is a stock Next 16 build — push to Vercel, Cloudflare Pages, or any host that supports Next App Router with middleware/proxy. Set the same two env vars in your hosting dashboard:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

After deploying, add your production callback URL to Supabase → Auth → URL Configuration → Redirect URLs (e.g. `https://yourdomain.com/auth/callback`).

## License

MIT — questions, flashcards, and code all original.

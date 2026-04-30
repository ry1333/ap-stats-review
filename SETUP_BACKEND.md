# Backend setup — Supabase

Sign-in is **optional**. If env vars are unset the app keeps working with localStorage only. When configured, students get magic-link sign-in and their progress syncs across devices.

## 1. Create a Supabase project

1. Go to https://supabase.com → New project
2. Pick a region close to your users
3. Wait ~2 min for provisioning

## 2. Run the schema

In the project's SQL editor (left sidebar → SQL → New query), paste the contents of `supabase/migrations/0001_progress.sql` and run it. This creates a single `user_progress` table with row-level security so each user only sees their own row.

## 3. Configure email auth

1. Authentication → Providers → make sure **Email** is enabled
2. Authentication → URL Configuration:
   - Site URL: `http://localhost:3000` (dev) or your production URL
   - Redirect URLs: add `http://localhost:3000/auth/callback` and any production callback URL
3. (Optional but recommended) Authentication → Email Templates → customize the magic-link email subject/body

## 4. Add env vars

Copy the values from Supabase → Project Settings → API:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh...
```

Restart the dev server after saving. The "SIGN IN" button will appear in the navbar.

## 5. Test the flow

1. Click SIGN IN → enter your email → check inbox
2. Click the magic link → you land back on the site signed in
3. The avatar pip in the top-right shows "progress synced"
4. Drill a question, then sign in from another browser/device — your progress should appear

## How sync behaves

- **Local-first writes.** Every recordX() writes localStorage immediately, then debounces a push to Supabase (~1.5s).
- **First sign-in:** if your local progress is non-empty, it gets pushed up. Otherwise the server seed is empty.
- **Returning sign-in:** server's `updated_at` is compared to local `updatedAt`. The newer one wins.
- **Sign-out:** keeps localStorage intact. Sign back in to push.
- **Offline:** keep using the app. Changes flush to the cloud the next time you're online and signed in.

## Troubleshooting

- **"could_not_sign_in" after clicking the link:** redirect URL not whitelisted in Supabase. Add `${origin}/auth/callback` under URL Configuration.
- **Sign-in works but progress isn't appearing:** check browser console for `[sync]` messages. Most often this means the SQL migration didn't run, or RLS is blocking inserts (re-run the migration to recreate policies).
- **Multiple devices, conflicting edits:** the most recent write wins. There's no field-level merge — the JSONB blob is replaced wholesale on each push.

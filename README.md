# Lectern · Security+ Hub

A CompTIA Security+ (SY0-701) study hub: notes synced live from Notion, section quizzes that unlock
the next section, and a timed, camera-proctored practice exam with a CompTIA-style score report.

- **Hosting:** GitHub Pages (static files in this repo)
- **Accounts + saved data:** Supabase Auth and Postgres (`supabase/migrations`), protected by Row Level Security
- **Notes:** a Supabase Edge Function (`supabase/functions/notion-notes`) reads the Notion notebook for signed-in users only. Notes are not stored in this repo.
- **Questions:** `questions*.js` and `pbq.js` hold original practice questions; `notes-meta.js` links Notion sections to them

## Adding a new day
1. Add the day's page in Notion under the notebook, as usual. It shows up on the site automatically.
2. To give its sections quizzes: add questions with `d: <day>` and new topic names, then map each `"<day>:<section number>"` to those topics in `notes-meta.js`.

## Profile, themes, and security
- **Profile** (`#/profile`): 12 illustrated avatars (`avatars.js`) or an uploaded photo (cropped and re-encoded to a 256px JPEG on the device), XP, levels, streaks, and badges.
- **Themes** (`#/settings`): 14 themes, each with a three-color accent palette (`THEMES` in `app.js`).
- **Icons**: original SVG line icons in `icons.js` (no emoji).
- **Security**: strict Content-Security-Policy, vendored + integrity-checked `supabase-js`, anti-framing, Row Level Security with size limits (`supabase/migrations/002_*`), and the notes function only answers real signed-in users. `vercel.json` adds HTTP security headers when hosted on Vercel.

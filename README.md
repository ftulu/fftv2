# Fethi Fırat Tülü · Portfolio v2

Next.js (App Router) + Tailwind, deployed on Vercel: https://fftulu-digital.vercel.app
The v1 Jekyll site lives on, unchanged, in the separate `ftulu/FFT` repo (https://ftulu.github.io/FFT/).

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev                  # http://localhost:3000
npm test                     # parser tests
npm run check:apis           # which live cards will show with your keys
npm run build && npx eslint . && npx tsc --noEmit
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/*.ts` | All text: profile, KPIs, certs, experience, projects, reading list, photos |
| `src/components/` | Sections. `LiveSections.tsx` holds the cached API sections |
| `src/lib/` | Spotify, Letterboxd and GitHub clients (server only, no keys reach the browser) |
| `public/assets/` | CV PDF, project PDFs, photos, icons (same layout as v1) |
| `scripts/` | `spotify-token.mjs` (one-time), `check-apis.ts` |

Shortcuts: `R` downloads the CV PDF, `⌘K` / `Ctrl+K` opens the command menu. To swap the CV, replace `public/assets/Fethi-Firat-Tulu-CV.pdf`.

## Live data setup

A missing or failing key only hides its card. Env var names:
`SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`, `LETTERBOXD_USERNAME`, `GITHUB_USERNAME`, `GITHUB_TOKEN`.

### Spotify (Off-shift card)
1. https://developer.spotify.com/dashboard → Create app. Redirect URI: `http://127.0.0.1:8888/callback` (exactly), API: Web API.
2. Put Client ID and Client Secret in `.env.local`.
3. `node --env-file=.env.local scripts/spotify-token.mjs`, open the printed URL, approve.
4. Copy the printed `SPOTIFY_REFRESH_TOKEN=...` into `.env.local` and Vercel. If the card disappears later, run step 3 again.

### Letterboxd (films from 2026 on)
1. Profile must be public. Set `LETTERBOXD_USERNAME`.
2. Only **diary entries with a watched date** appear in the RSS feed. Log every film to the diary.
3. The feed keeps the last ~50 entries. At year end, copy that year's films into `src/content/reading.ts`.

### GitHub (Activity grid)
1. GitHub → Settings → Developer settings → Fine-grained tokens → Generate. Access: public repositories (read-only), no extra permissions.
2. Set `GITHUB_USERNAME=ftulu` and `GITHUB_TOKEN`. Renew before the token expires (the grid hides when it does).

### Vercel
1. Import `ftulu/fftv2` at vercel.com, project name `fftulu-digital`.
2. Settings → Node.js Version = 24.x (Production Branch stays `main`).
3. Add the env vars above (Production + Preview, mark secrets Sensitive).
4. Analytics tab → enable Web Analytics.

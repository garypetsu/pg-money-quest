# PG Money Quest: Master Your Money. Design Your Life.

A gamified, self-directed financial literacy curriculum. It has 4 domains, 12 missions and a capstone Life Run, and produces a printable personal blueprint. It needs no sign-up and keeps no profile.

## Deploy to Netlify (about 5 minutes)

**Option A: Git (recommended, so the leaderboard works)**
1. Push this folder to a GitHub repo.
2. In Netlify, go to *Add new site → Import from Git* and pick the repo.
3. Netlify reads `netlify.toml` (publish `public/`, functions in `netlify/functions/`). Deploy.
4. Netlify Blobs is built in, so the leaderboard needs no database or extra setup.

**Option B: Netlify CLI**
```
npm install
npx netlify-cli deploy --prod
```

> Drag-and-drop deploys of only the `public/` folder also work, but without the function. The leaderboard then falls back to scores saved on each player's own device.

## Structure
```
public/            static app (no build step)
  index.html       shell + footer disclaimers
  styles.css
  charts.js        SVG chart helpers + generic simulation engine
  activities.js    curriculum content: 12 missions, risk matrix, Life Run
  app.js           router, scoring, blueprint, leaderboard, curriculum page
netlify/functions/leaderboard.mjs   GET/POST /api/leaderboard (Netlify Blobs)
netlify.toml       build config + security headers (CSP, no-referrer)
```

## Scoring (1,600 points)
- Each mission is worth up to 100 points: Experiment 70 (best locked result counts), Reflect 20 (first answer counts), Apply 10.
- 13 missions × 100 points, plus the Life Run capstone worth 300 points (scaled against the best possible path).
- Stars: ★ for any score, ★★ for 60+, ★★★ for 85+.

## Privacy and compliance by design (PDPA / MAS)
- No personal data is collected. Progress lives in the browser's localStorage only.
- The leaderboard is opt-in. It stores only 2–3 letters (A–Z), the score and the date, with no IP or device ID. The server validates input and has a basic profanity block and a rate limit.
- There are no cookies, analytics or third-party scripts, and a strict CSP is set in `netlify.toml`.
- All numbers are illustrative. No products or providers are named. A general-education disclaimer appears on every page. Apply actions are learning steps, not product recommendations.
- To clear the leaderboard, delete the `top` key in the `leaderboard` blob store from the Netlify UI (Blobs) or the CLI.

## Editing content
All curriculum text, numbers and questions are in `public/activities.js`. Each mission has `discover`, `sim.controls`, `sim.render` (which returns a score out of 70 plus a summary), `reflect` (2 questions, one of them a Bias Trap) and `apply` (4 actions).

# Lighthouse Risk & Readiness Assessment

A child-safeguarding risk assessment tool for The Lighthouse Risk and Readiness
Consulting Group. Staff take a 13-category assessment, results are saved to a
Google Sheet you control, and organization leadership can view a combined
dashboard across every staff member who's taken it.

## What's included

- `src/` — the React app (Vite)
- `apps-script/Code.gs` — the Google Apps Script backend that reads/writes your
  Google Sheet
- `apps-script/SETUP.md` — step-by-step guide to connecting the Sheet

## 1. Connect your Google Sheet

Follow `apps-script/SETUP.md` first — you need the Web App URL from that guide
before the app can save anything. Paste it into `src/config.js`.

## 2. Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## 3. Build for production

```bash
npm run build
```

This outputs a static site to `dist/` — that folder is your entire deployable app.

## 4. Deploy

**Netlify (drag-and-drop, easiest):**
1. Run `npm run build`.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist`
   folder in.
3. Done — you'll get a live URL immediately. You can rename the site and add a
   custom domain from the Netlify dashboard.

**Netlify (connected to GitHub, auto-deploys on push):**
1. Push this project to a GitHub repo.
2. In Netlify: **Add new site > Import an existing project** and pick the repo.
3. Build command: `npm run build`. Publish directory: `dist`.

**GitHub Pages:**
1. Push this project to a GitHub repo.
2. Add `base: "/your-repo-name/"` to `vite.config.js` inside `defineConfig({...})`.
3. Run `npm run build`, then deploy the `dist` folder to a `gh-pages` branch
   (the `gh-pages` npm package or GitHub Actions both work well for this).

## How the codes work

- **Access code** — given to staff at an organization. Entering an unrecognized
  code walks the first person through naming their org and generates a separate
  **leadership code**.
- **Leadership code** — unlocks that org's dashboard, showing every staff
  member's individual results plus a combined organization-wide score. Keep this
  one restricted to senior leadership.

## Editing the assessment content

All 13 categories, their questions, and recommendations live in one place:
`src/content.js`. The risk-exposure gating questions (which decide whether a
category like Youth Transportation applies to a given org) are in the same file.

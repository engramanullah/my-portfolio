# Deployment & Release Plan (`my-portfolio`)

## 1. Environment Variables

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `VITE_FORMSPREE_ID` | Optional | Formspree form ID used by `Contact.jsx` (`https://formspree.io/f/${VITE_FORMSPREE_ID}`). See `.env.example`. Never commit `.env`. |

If `VITE_FORMSPREE_ID` is empty at build time, the contact form still works via pre-filled Email Draft (`mailto:amanullah310ab@gmail.com`) and WhatsApp (`+92 349 8673236`) dispatch actions.

## 2. Build Pipeline (static prerender)

`npm run build` runs, in order:

1. `npm run sitemap` — `scripts/generate-sitemap.mjs` writes `public/sitemap.xml` from `src/data/seo.js` (19 URLs, no faked lastmod data).
2. `vite build` — app bundle to `dist/`.
3. `npm run prerender` — `scripts/prerender.mjs` boots a static server on `127.0.0.1:4178`, opens every route in headless Chromium, waits for the real `<title>`, settles fonts/lazy sections, and writes fully rendered HTML to `dist/index.html`, `dist/<route>.html`, `dist/projects/<slug>.html`, and `dist/404.html`. It also asserts exactly one `<h1>`, a filled `#root`, and the correct canonical per route.
4. `npm run seo:verify` — audits all 20 prerendered files (title 50–63 chars, description 140–163 chars, canonical host match, JSON-LD presence). Exits non-zero on any failure.

**Important:** Playwright launches a real Chromium during the build. Vercel's build image does not provide the required Chromium system libraries, so cloud builds that call `npm run build` fail. Therefore `dist/` is committed and Vercel serves it directly as a static deployment.

## 3. Vercel Project Settings

| Setting | Value |
| :--- | :--- |
| Framework Preset | Vite |
| Install Command | no-op (set in `vercel.json`) |
| Build Command | no-op (set in `vercel.json`) |
| Output Directory | `dist` (committed) |
| Node.js Version | 22.x |
| Routing | None needed. `vercel.json` sets `cleanUrls: true`, `trailingSlash: false`. Each route is served as its own prerendered file; only `/index.html` → `/` and `/home` → `/` redirects exist. No SPA catch-all rewrite — unknown paths hit `404.html` with a real 404 status. |

Release workflow (every update):

```bash
npm ci --ignore-scripts   # only when dependencies changed
npm run build             # sitemap -> vite build -> prerender -> SEO verification
git add dist && git commit -m "build: refresh prerendered output"
git push                  # Vercel redeploys the committed dist automatically
```

`vercel.json` also defines security headers (HSTS, CSP with Formspree + GitHub API allowances, nosniff, DENY framing, Permissions-Policy) and immutable caching for `/assets`, `/fonts`, and 30-day caching for `/images`, `/og`.

## 4. Pre-Deploy Security Gate

Run and confirm all of the following before any deploy:

- [ ] Malware scan returns 0 matches in `src/`, `public/`, scripts, and configs (`global.i`, `.npm-ws`, `eval(`, `spawn(`, `atob(`, `child_process`, `blockscout`, base64 blob imports). The only acceptable `execSync` hit is the legitimate import in `scripts/generate-sitemap.mjs`.
- [ ] `npm ci --ignore-scripts` completes cleanly.
- [ ] `npm audit` reports 0 vulnerabilities.
- [ ] `npm run lint` reports 0 errors.
- [ ] `npm run build` completes with 20/20 routes prerendered and "SEO verification passed".
- [ ] Rotate GitHub PATs / SSH keys, Vercel tokens, npm tokens, and any credential that existed while commit `6acf580` was in the machine's history — do this from a different, clean device.
- [ ] Block the C2 IP from an elevated shell: `netsh advfirewall firewall add rule name="Block C2 95.135.181.84" dir=out action=block remoteip=95.135.181.84`
- [ ] Delete the quarantine folder (`~/.node_modules.quarantine-20261208`) only after reviewing/archiving what you need.

## 5. Post-Deploy Verification

1. Open `/`, `/about`, `/services`, `/projects`, `/projects/hospital-management`, `/experience`, `/contact`, `/resume` directly (hard refresh each).
2. Confirm an unknown URL (e.g. `/does-not-exist`) returns **404** with the styled 404 page — not a 200.
3. View source on `/services`: the HTML must already contain the service headings, one `<h1>`, canonical tag, and JSON-LD (proof of prerender).
4. Disable JavaScript and reload `/` and `/projects` — content and navigation must still be readable.
5. Submit a test message through the contact form (Formspree dashboard) and verify the mailto/WhatsApp fallbacks.
6. Check `/robots.txt`, `/sitemap.xml`, and one OG image under `/og/` load with the canonical host.
7. Preview an OG card (LinkedIn Post Inspector / opengraph debugger).
8. Toggle dark/light theme and confirm persistence across reload.

## 6. Proposed Clean Git Plan (Pending Approval — Not Executed)

Commit `6acf580` in existing history still contains the removed malware dropper. Do not rewrite history or force-push without explicit approval.

### Option A — Fresh Repository / Orphan History (Recommended)
```bash
git checkout --orphan clean-main
git add -A
git commit -m "feat: rebuild security-cleaned developer portfolio"
# push to a NEW GitHub repository and point Vercel at it
```
Only if you explicitly approve replacing the existing remote:
```bash
git branch -M clean-main main
git push --force-with-lease origin main   # REQUIRES YOUR EXPLICIT APPROVAL
```

### Option B — Incremental Commits (Keeps `6acf580` public)
Commit current work on top of `main` as-is. Simple, but the malware commit stays browsable in history.

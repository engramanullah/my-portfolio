# Deployment & Release Plan (`my-portfolio`)

## 1. Environment Variables

Configure the following environment variable in Vercel (**Project Settings -> Environment Variables**) and locally in `.env` (never commit `.env`):

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `VITE_FORMSPREE_ID` | Optional (enables direct HTTP submission) | Formspree form ID used by `Contact.jsx` (`https://formspree.io/f/${VITE_FORMSPREE_ID}`). See `.env.example`. |

If `VITE_FORMSPREE_ID` is empty or omitted at build time, submitting the contact form succeeds without error and prepares pre-filled **Email Draft** (`mailto:amanullah310ab@gmail.com`) and **WhatsApp** (`+92 349 8673236`) dispatch actions.

---

## 2. Vercel Project Settings

| Setting | Value |
| :--- | :--- |
| Framework Preset | Vite |
| Install Command | `npm ci --ignore-scripts` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js Version | `20.x` or `22.x` |
| SPA Routing | Configured via `vercel.json` (`/(.*) -> /index.html`) so `/about`, `/services`, `/projects`, `/projects/:slug`, `/experience`, `/contact`, `/resume`, and 404 routes work on direct load/refresh |

---

## 3. Pre-Deploy Security & Content Checklist

- [ ] Rotate GitHub PATs / SSH keys, Vercel tokens/env secrets, and any credentials present when commit `6acf580` existed (`SECURITY_CLEANUP.md`).
- [ ] Add `VITE_FORMSPREE_ID` in Vercel for Production & Preview environments.
- [ ] Replace placeholder canonical URL (`https://amanullah-portfolio.vercel.app`) in `index.html`, `src/data/profile.js`, `public/robots.txt`, and `public/sitemap.xml` if using a custom domain.
- [ ] Fill in exact dates marked `TODO` in `src/data/experience.js` (Hubmicroo start date, Devicon completion date, IUB expected graduation year).
- [ ] Supply remaining real project screenshots (`16:10` WebP `< 200 KB`) in `public/images/projects/<slug>.webp` and update `image` paths in `src/data/projects.js`.
- [ ] Optional: Place a compiled `public/resume.pdf` and set `profile.resume.hasPdfFile: true` in `src/data/profile.js`.

---

## 4. Post-Deploy Verification Checklist

1. Open `/`, `/about`, `/services`, `/projects`, `/projects/hospital-management`, `/experience`, `/contact`, and `/resume` directly in the browser and refresh each route (verify zero 404 from Vercel).
2. Test dark/light theme toggle and verify theme persists across reload.
3. Submit a test message through the Contact form and confirm delivery in the Formspree dashboard.
4. Check `https://<your-domain>/robots.txt`, `https://<your-domain>/sitemap.xml`, and `https://<your-domain>/og-image.png`.
5. Validate Open Graph tags with a social link preview debugger.

---

## 5. Proposed Clean Git Plan (Pending Your Approval — Not Executed)

Because commit `6acf580` in existing git history contains the removed malware dropper, keep history clean without rewriting anything until you approve one of these options:

### Option A — Fresh Repository / Clean Orphan History (Recommended)
1. Create a fresh orphan branch from the cleaned working tree:
   ```bash
   git checkout --orphan clean-main
   git add -A
   git commit -m "feat: rebuild security-cleaned developer portfolio"
   ```
2. Either push to a **new GitHub repository** and connect Vercel to it, **or** (with explicit confirmation) replace `main` on `origin` after backing up/retiring old Vercel deployments:
   ```bash
   git branch -M clean-main main
   git push --force-with-lease origin main
   ```

### Option B — Standard Incremental Commits (Keeps `6acf580` in History)
Keep existing history and commit Phases 1–8 cleanly on top (not recommended for public repos because `6acf580` stays browsable in commit history).

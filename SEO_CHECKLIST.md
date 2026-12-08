# SEO Checklist & Verification Log

Date: 2026-12-08. Canonical host: `https://engr-amanullah.vercel.app` (change `profile.siteUrl` + `src/data/seo.js` if a custom domain is connected).

## 1. Technical SEO — Status

- [x] Every route prerendered to static HTML (no SPA shell): 19 routes + `404.html`.
- [x] Exactly one `<h1>` per page, asserted at build time.
- [x] Unique titles (50–63 chars) and descriptions (140–163 chars) per route, audited at build time.
- [x] Canonical link per route, asserted at build time.
- [x] OG + Twitter cards per route, with generated 1200×630 images (no AI-generated imagery, palette-only).
- [x] Breadcrumbs on detail pages (visible + BreadcrumbList).
- [x] JSON-LD: Person, WebSite, ProfilePage, Service, CreativeWork, SoftwareSourceCode, BreadcrumbList; FAQPage only on the homepage where the FAQ section is visible.
- [x] `robots.txt` with sitemap reference; sitemap generated at build time from `src/data/seo.js`.
- [x] Real 404 file with `noindex, follow`; Vercel serves it with a 404 status (no catch-all rewrite).
- [x] `lang="en"`, theme-color, favicon set, web manifest, security headers, immutable asset caching.
- [x] Self-hosted fonts (Inter 400/500/600/700, JetBrains Mono 400/500); WOFF2 only.
- [x] JS-disabled content check: all routes readable from static HTML.

### Prerendered routes

Core: `/`, `/about`, `/services`, `/projects`, `/experience`, `/contact`, `/resume`.

Project details (12): `hospital-management`, `employee-management`, `tms`, `shopnow`, `e-commerce`, `real-estate`, `elara-laravel`, `laravel-auth`, `my-laravel-project`, `winkup-dashboard`, `lms-frontend`, `animated-website`.

Plus `404.html`. Sitemap: 19 URLs (404 excluded).

## 2. Build-Time Verification (repeatable)

```bash
npm run build     # sitemap -> vite build -> prerender -> seo:verify
```

Last run: 20/20 routes prerendered, "SEO verification passed for 20 routes", 0 failures.

## 3. Lighthouse (gzip-served production build, desktop preset, headless Chrome)

| Route | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 94–98 | 100 | 100 | 100 | 1.9 s | 260 ms | 0 |
| `/services` | 88–96 (run variance) | 100 | 100 | 100 | 1.2–2.9 s | 210–340 ms | 0 |
| `/projects/hospital-management` | 92–93 | 100 | 100 | 100 | 1.0–2.8 s | 240–320 ms | 0 |

Lab LCP/TBT fluctuate run-to-run on this machine; CLS is consistently 0 and no console errors are emitted. Re-measure after deploy against the real host for field-like numbers.

## 4. Off-Site Consistency Checklist

Keep identical everywhere (site, GitHub, LinkedIn, resume PDF, email signature):

- [ ] Name form: decide **Aman Ullah** (used in all page titles/legal identity) vs **Engr. Amanullah** (brand in site title). Use "Aman Ullah" in profile fields and professional bios; keep "Engr. Amanullah" only as site brand.
- [ ] Role: Full Stack Web Developer — Laravel, PHP, React.js, Node.js.
- [ ] Location: Rahim Yar Khan, Punjab, Pakistan.
- [ ] Portfolio URL: `https://engr-amanullah.vercel.app` (or the final custom domain — update everywhere at once).
- [ ] GitHub: `https://github.com/engramanullah` (old handle `Amanullah236` should link/redirect to it; add the new URL to old profile if still accessible).
- [ ] LinkedIn: `https://www.linkedin.com/in/amanullah-anjum`
- [ ] TikTok: `https://www.tiktok.com/@engr.amanullah`
- [ ] Photo: same profile headshot on LinkedIn, GitHub, and portfolio.
- [ ] Resume PDF matches the site (both regenerated from `src/data/resume.js`).

## 5. Ready-to-Paste Bios

### GitHub bio (160-char limit)
> Full Stack Web Developer · Laravel, PHP, React.js, Node.js · Building REST APIs, RBAC systems & admin dashboards · Rahim Yar Khan, Pakistan

### LinkedIn headline
> Full Stack Web Developer at Hubmicroo | Laravel, PHP, React.js, Node.js | REST APIs & Role-Based Systems

### LinkedIn About
> I am a Full Stack Web Developer with 3+ years of experience building modern, responsive, and scalable web applications. I work with PHP, Laravel, React.js, Node.js, PostgreSQL, and MySQL to build REST APIs, role-based platforms, admin dashboards, and database-driven business systems.
>
> Currently a Full Stack Web Developer at Hubmicroo (since April 2025), and a BS Software Engineering student at Islamia University of Bahawalpur (Rahim Yar Khan Campus).
>
> Selected work: hospital management system, employee management system, and a transport management system, plus Laravel and React case studies. Portfolio: https://engr-amanullah.vercel.app

## 6. External Link / Indexing Plan

1. **Google Search Console** — verify the domain (DNS TXT or HTML file), submit `sitemap.xml`, request indexing for `/`, `/services`, `/projects`, `/about`, `/experience`.
2. **Bing Webmaster Tools** — import from GSC or verify, submit the same sitemap.
3. **LinkedIn** — add portfolio URL to Contact info, Featured section, and the About text above.
4. **GitHub** — profile README with name, role, stack, portfolio link, and pinned repos; set Website field to the portfolio URL; add `rel="me"` style cross-links (GitHub website field + LinkedIn Contact info point to the portfolio, which links back to both).
5. **Dev.to / Hashnode (optional)** — publish honest write-ups (e.g. "Role-based access control in Laravel", "REST API design notes") linking to matching project pages; only if you will actually write them.
6. Avoid paid link schemes, PBNs, or keyword-stuffed link anchors; natural contextual links to specific project pages perform better and are safe.

## 7. TODO Facts / Assets (blocking nothing, but improve authenticity)

- [ ] Hubmicroo: confirm exact start date is public-safe (site says April 21, 2025 — confirmed earlier) and whether any real metrics/project names may be disclosed.
- [ ] Devicon (Web Development training/internship): exact dates; certificate image if you want it displayed.
- [ ] Devcastle (Digital Marketing, summer 2024): exact dates; certificate image optional.
- [ ] Language proficiency levels (Urdu, Punjabi, Saraiki, English) — currently listed without levels by design.
- [ ] Remaining project screenshots (16:10 WebP < 200 KB) for any project still using a shared/placeholder image.
- [ ] Custom domain decision (e.g. amanullah.dev) — if bought, update `siteUrl`, sitemap, robots, canonical assertions, and all off-site links in one pass.
- [ ] Decide whether to publish phone number/address beyond city level.

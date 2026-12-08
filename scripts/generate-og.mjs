import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { staticPages } from '../src/data/seo.js';
import { projects } from '../src/data/projects.js';

const root = path.resolve('public/og');
fs.mkdirSync(path.join(root, 'projects'), { recursive: true });

const readFont = (file) =>
  fs.readFileSync(path.resolve('public/fonts', file)).toString('base64');

const inter400 = readFont('inter-latin-400-normal.woff2');
const inter700 = readFont('inter-latin-700-normal.woff2');
const mono400 = readFont('jetbrains-mono-latin-400-normal.woff2');
const mono500 = readFont('jetbrains-mono-latin-500-normal.woff2');

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function card({ eyebrow, title, subtitle, footer = 'Full Stack Web Developer', mark = 'AU', chips = [] }) {
  const titleSize = title.length > 46 ? 62 : title.length > 30 ? 74 : 86;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'Inter'; font-weight: 400; src: url(data:font/woff2;base64,${inter400}) format('woff2'); }
  @font-face { font-family: 'Inter'; font-weight: 700; src: url(data:font/woff2;base64,${inter700}) format('woff2'); }
  @font-face { font-family: 'JetBrains Mono'; font-weight: 400; src: url(data:font/woff2;base64,${mono400}) format('woff2'); }
  @font-face { font-family: 'JetBrains Mono'; font-weight: 500; src: url(data:font/woff2;base64,${mono500}) format('woff2'); }
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative;
    background: #161816;
    color: #EDF0EC;
    font-family: 'Inter', Arial, sans-serif;
    padding: 64px 72px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(237,240,236,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(237,240,236,0.05) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .rail { position: absolute; left: 0; top: 0; bottom: 0; width: 12px; background: #84B596; }
  .glow { position: absolute; width: 460px; height: 460px; right: -90px; top: -110px; border: 1px solid rgba(132,181,150,0.25); transform: rotate(18deg); }
  .glow::after { content: ''; position: absolute; inset: 60px; border: 1px solid rgba(132,181,150,0.16); }
  .eyebrow {
    font-family: 'JetBrains Mono', monospace; font-size: 20px; letter-spacing: 0.16em;
    text-transform: uppercase; color: #84B596; display: flex; align-items: center; gap: 14px;
  }
  .eyebrow::before { content: ''; width: 10px; height: 10px; background: #84B596; display: inline-block; }
  h1 { margin: 26px 0 0; font-size: ${titleSize}px; line-height: 1.04; letter-spacing: -0.025em; font-weight: 700; max-width: 950px; }
  .sub { margin-top: 22px; font-size: 27px; color: #9EA69D; max-width: 850px; line-height: 1.35; }
  .chips { display: flex; gap: 10px; margin-top: 24px; flex-wrap: wrap; }
  .chip { font-family: 'JetBrains Mono', monospace; font-size: 17px; color: #EDF0EC; border: 1px solid #2E332E; background: #1E211E; padding: 7px 12px; }
  .footer { display: flex; align-items: flex-end; justify-content: space-between; gap: 30px; }
  .who { font-size: 22px; font-weight: 700; }
  .url { font-family: 'JetBrains Mono', monospace; font-size: 18px; color: #84B596; margin-top: 6px; }
  .mark {
    width: 92px; height: 92px; border: 1px solid #2E332E; background: #1E211E;
    display: flex; align-items: center; justify-content: center;
    font-family: 'JetBrains Mono', monospace; font-size: 34px; color: #84B596; letter-spacing: 0.04em;
  }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="rail"></div>
  <div class="glow"></div>
  <div>
    <div class="eyebrow">${escapeHtml(eyebrow)}</div>
    <h1>${escapeHtml(title)}</h1>
    ${subtitle ? `<div class="sub">${escapeHtml(subtitle)}</div>` : ''}
    ${chips.length ? `<div class="chips">${chips.map((chip) => `<span class="chip">${escapeHtml(chip)}</span>`).join('')}</div>` : ''}
  </div>
  <div class="footer">
    <div>
      <div class="who">Aman Ullah · ${escapeHtml(footer)}</div>
      <div class="url">engr-amanullah.vercel.app</div>
    </div>
    <div class="mark">${escapeHtml(mark)}</div>
  </div>
</body>
</html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

async function render(file, options) {
  await page.setContent(card(options), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: file, type: 'png' });
  console.log(`og image: ${path.relative(process.cwd(), file)}`);
}

for (const [routePath, pageInfo] of Object.entries(staticPages)) {
  const footerLabel =
    routePath === '/' ? 'Full Stack Web Developer' : pageInfo.ogSubtitle;
  await render(path.join(root, `${pageInfo.key}.png`), {
    eyebrow: `Portfolio / ${routePath === '/' ? 'Home' : routePath.slice(1)}`,
    title: pageInfo.ogTitle,
    subtitle: routePath === '/' ? pageInfo.ogSubtitle : 'Aman Ullah · Rahim Yar Khan, Pakistan',
    footer: footerLabel,
  });
}

for (const project of projects) {
  await render(path.join(root, 'projects', `${project.slug}.png`), {
    eyebrow: `Case Study / ${project.category}`,
    title: project.title,
    subtitle: project.summary,
    chips: project.stack.slice(0, 4),
    footer: 'Case Study',
  });
}

// Keep the legacy root image in sync with the home card.
fs.copyFileSync(path.join(root, 'home.png'), path.resolve('public/og-image.png'));

await browser.close();
console.log('OG images generated.');

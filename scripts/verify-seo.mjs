import fs from 'node:fs';
import path from 'node:path';
import { allRoutes, getSeo, siteUrl } from '../src/data/seo.js';

const root = path.resolve('dist');
const checks = [];
const failures = [];

function fileFor(routePath) {
  if (routePath === '/') return path.join(root, 'index.html');
  return path.join(root, `${routePath.replace(/^\//, '')}.html`);
}

function pick(html, regex) {
  const match = html.match(regex);
  return match ? match[1].trim() : null;
}

function pickTagAttr(html, tagRegex, attr) {
  const tag = html.match(tagRegex);
  return tag ? pick(tag[0], new RegExp(`${attr}="([^"]*)"`)) : null;
}

function decodeEntities(value) {
  if (value == null) return null;
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function metaByName(html, name) {
  return decodeEntities(
    pickTagAttr(html, new RegExp(`<meta[^>]*name="${name}"[^>]*>`), 'content')
  );
}

function check(routePath) {
  const file = fileFor(routePath);
  const seo = getSeo(routePath);
  if (!fs.existsSync(file)) {
    failures.push(`${routePath}: missing build output ${path.relative(root, file)}`);
    return;
  }
  const html = fs.readFileSync(file, 'utf8');
  const title = decodeEntities(pick(html, /<title>([^<]*)<\/title>/));
  const description = metaByName(html, 'description');
  const canonical = pickTagAttr(
    html,
    /<link[^>]*rel="canonical"[^>]*>/,
    'href'
  );
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  const emptyRoot = /<div id="root"><\/div>/.test(html);
  const jsonBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];

  const expectedCanonical = `${siteUrl}${routePath === '/' ? '/' : routePath}`;
  const issues = [];
  if (title !== seo.title) issues.push(`title mismatch (${title?.length || 0} chars)`);
  if (description !== seo.description) issues.push('description mismatch');
  if (canonical !== expectedCanonical) issues.push('canonical mismatch');
  if (h1Count !== 1) issues.push(`h1 count ${h1Count}`);
  if (emptyRoot) issues.push('empty root');
  if (jsonBlocks.length === 0) issues.push('no JSON-LD');
  jsonBlocks.forEach((block, index) => {
    try {
      JSON.parse(block[1]);
    } catch {
      issues.push(`invalid JSON-LD block ${index + 1}`);
    }
  });
  if (!/data-theme="dark"/.test(html)) issues.push('missing default dark theme');
  if (!/<html lang="en"/.test(html)) issues.push('missing html lang');

  checks.push({
    route: routePath,
    title: title?.length,
    description: description?.length,
    h1: h1Count,
    jsonLd: jsonBlocks.length,
    status: issues.length === 0 ? 'PASS' : `FAIL: ${issues.join(', ')}`,
  });
  if (issues.length > 0) failures.push(`${routePath}: ${issues.join(', ')}`);
}

allRoutes.forEach((route) => check(route.path));

// Validate the 404 document (no canonical, noindex).
const notFoundFile = path.join(root, '404.html');
if (!fs.existsSync(notFoundFile)) {
  failures.push('/404: missing dist/404.html');
} else {
  const html = fs.readFileSync(notFoundFile, 'utf8');
  const robots = metaByName(html, 'robots');
  const canonical = pickTagAttr(
    html,
    /<link[^>]*rel="canonical"[^>]*>/,
    'href'
  );
  const ok = robots === 'noindex, follow' && !canonical && !/<div id="root"><\/div>/.test(html);
  checks.push({
    route: '/404',
    title: decodeEntities(pick(html, /<title>([^<]*)<\/title>/))?.length,
    description: metaByName(html, 'description')?.length,
    h1: (html.match(/<h1[\s>]/g) || []).length,
    jsonLd: 0,
    status: ok ? 'PASS' : 'FAIL',
  });
  if (!ok) failures.push('/404: robots/canonical/content check failed');
}

console.table(checks);

const titleRange = checks.filter(
  (row) => row.route !== '/404' && (row.title < 45 || row.title > 65)
);
if (titleRange.length > 0) {
  console.warn(
    `Title length outside 45-65 chars: ${titleRange.map((row) => `${row.route} (${row.title})`).join(', ')}`
  );
}
const descRange = checks.filter(
  (row) => row.route !== '/404' && (row.description < 135 || row.description > 165)
);
if (descRange.length > 0) {
  console.warn(
    `Description length outside 135-165 chars: ${descRange.map((row) => `${row.route} (${row.description})`).join(', ')}`
  );
}

if (failures.length > 0) {
  console.error('\nSEO verification failures:');
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exit(1);
}

console.log(`\nSEO verification passed for ${checks.length} routes.`);

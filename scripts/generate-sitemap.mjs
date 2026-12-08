import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { allRoutes, absUrl } from '../src/data/seo.js';

const fallbackDate = new Date().toISOString().slice(0, 10);
const dateCache = new Map();

function lastModified(source) {
  if (dateCache.has(source)) return dateCache.get(source);
  let value = fallbackDate;
  try {
    const out = execSync(`git log -1 --format=%cs -- "${source}"`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (out) value = out;
  } catch {
    // Keep the build-date fallback when git history is unavailable.
  }
  dateCache.set(source, value);
  return value;
}

const urls = allRoutes
  .map(
    (route) => `  <url>
    <loc>${absUrl(route.path)}</loc>
    <lastmod>${lastModified(route.source)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const target = path.resolve('public/sitemap.xml');
fs.writeFileSync(target, xml, 'utf8');
console.log(`sitemap.xml written: ${allRoutes.length} URLs -> ${target}`);

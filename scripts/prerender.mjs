import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { allRoutes, getSeo, siteUrl } from '../src/data/seo.js';

const root = path.resolve('dist');
const origin = 'http://127.0.0.1:4178';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

function resolveFile(urlPath) {
  const safePath = path.normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, '');
  const direct = path.join(root, safePath);
  const candidates = [direct, `${direct}.html`, path.join(direct, 'index.html')];
  for (const candidate of candidates) {
    if (candidate.startsWith(root) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return path.join(root, 'index.html');
}

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, origin).pathname;
  const file = resolveFile(pathname);
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

function outputPath(routePath) {
  if (routePath === '/') return path.join(root, 'index.html');
  return path.join(root, `${routePath.replace(/^\//, '')}.html`);
}

async function settle(page) {
  await page.waitForSelector('h1', { state: 'attached', timeout: 20000 });
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    const step = Math.max(320, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => setTimeout(resolve, 700));
  });
}

const routes = [...allRoutes.map((route) => route.path), '/__404__'];
const results = [];
const failures = [];

await new Promise((resolve) => server.listen(4178, '127.0.0.1', resolve));

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  colorScheme: 'dark',
  reducedMotion: 'reduce',
  locale: 'en-US',
});

// Use the bundled static repository fallback instead of live API calls while snapshotting.
await context.route('https://api.github.com/**', (route) => route.abort());

try {
  for (const routePath of routes) {
    const isNotFound = routePath === '/__404__';
    const seoPath = isNotFound ? '/404' : routePath;
    const expected = getSeo(seoPath);
    const page = await context.newPage();
    try {
      await page.goto(`${origin}${routePath}`, {
        waitUntil: 'load',
        timeout: 45000,
      });
      await page.waitForFunction(
        (title) => document.title === title,
        expected.title,
        { timeout: 20000 }
      );
      await settle(page);

      const html = await page.evaluate(() => {
        document.documentElement.lang = 'en';
        // Vite's preload helper injects absolute URLs based on the snapshot server origin.
        document.querySelectorAll('link[rel="modulepreload"]').forEach((link) => {
          const href = link.getAttribute('href') || '';
          if (href.startsWith(location.origin)) {
            link.setAttribute('href', href.slice(location.origin.length));
          }
        });
        return `<!DOCTYPE html>\n${document.documentElement.outerHTML}`;
      });

      const target = isNotFound ? path.join(root, '404.html') : outputPath(routePath);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, html, 'utf8');

      const h1Count = (html.match(/<h1[\s>]/g) || []).length;
      const rootFilled = /<div id="root">\s*<[^/]/.test(html);
      const relativeTarget = path.relative(root, target).replace(/\\/g, '/');
      results.push({
        route: isNotFound ? '/404 (404.html)' : routePath,
        file: relativeTarget,
        bytes: Buffer.byteLength(html),
        h1Count,
        titleLength: expected.title.length,
        descriptionLength: expected.description.length,
        rootFilled,
      });
      if (h1Count !== 1) failures.push(`${routePath}: expected exactly one h1, found ${h1Count}`);
      if (!rootFilled) failures.push(`${routePath}: root container is empty in prerendered HTML`);
      if (!isNotFound) {
        const canonicalMatch = html.match(/<link[^>]*rel="canonical"[^>]*>/);
        const canonicalHref = canonicalMatch?.[0].match(/href="([^"]+)"/)?.[1];
        const expectedCanonical = `${siteUrl}${routePath === '/' ? '/' : routePath}`;
        if (!canonicalHref) {
          failures.push(`${routePath}: missing canonical link`);
        } else if (canonicalHref !== expectedCanonical) {
          failures.push(`${routePath}: canonical ${canonicalHref} != ${expectedCanonical}`);
        }
      }
    } catch (error) {
      failures.push(`${routePath}: ${error.message.split('\n')[0]}`);
      console.error(`FAIL ${routePath}: ${error.message.split('\n')[0]}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}

console.table(results);

if (failures.length > 0) {
  console.error('\nPrerender failures:');
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exit(1);
}

console.log(`\nPrerendered ${results.length} routes successfully.`);

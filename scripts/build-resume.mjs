import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { preview } from 'vite';
import { chromium } from 'playwright';
import { PDFDocument, PDFName, PDFString } from 'pdf-lib';
import { generatePlainTextResume, resumeData } from '../src/data/resume.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const distDir = path.join(repoRoot, 'dist');
if (!fs.existsSync(distDir)) {
  console.error('Missing dist/ folder. Run "npm run build" before running "npm run resume:pdf".');
  process.exit(1);
}

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);

const executablePath = chromeCandidates.find((p) => fs.existsSync(p));

const server = await preview({
  root: repoRoot,
  preview: {
    host: '127.0.0.1',
    port: 4179,
    strictPort: true,
  },
});

let browser;
try {
  const port = server.httpServer.address().port;
  const resumeUrl = `http://127.0.0.1:${port}/resume`;

  browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
  });

  const page = await browser.newPage();
  await page.goto(resumeUrl, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
  });
  await page.emulateMedia({ media: 'print' });

  const rawPdfBytes = await page.pdf({
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });

  const pdfDoc = await PDFDocument.load(rawPdfBytes);
  pdfDoc.setTitle(resumeData.pdfMetadata.title);
  pdfDoc.setAuthor(resumeData.pdfMetadata.author);
  pdfDoc.setSubject(resumeData.pdfMetadata.subject);
  pdfDoc.setCreator(`${resumeData.header.name} Portfolio`);
  pdfDoc.setProducer('Playwright Chromium + pdf-lib');
  pdfDoc.catalog.set(
    PDFName.of('Lang'),
    PDFString.of(resumeData.pdfMetadata.language || 'en')
  );

  const finalPdfBytes = await pdfDoc.save();
  const pdfOutPath = path.join(repoRoot, 'public', resumeData.pdfFileName);
  fs.writeFileSync(pdfOutPath, finalPdfBytes);

  // Write plain-text resume generated strictly from src/data/resume.js
  const txtContent = generatePlainTextResume(resumeData);
  const txtOutPath = path.join(repoRoot, 'public', 'resume.txt');
  fs.writeFileSync(txtOutPath, txtContent, 'utf8');

  // Keep dist/ synced immediately if built already
  fs.writeFileSync(path.join(distDir, resumeData.pdfFileName), finalPdfBytes);
  fs.writeFileSync(path.join(distDir, 'resume.txt'), txtContent, 'utf8');

  console.log(`Generated ${pdfOutPath} (${finalPdfBytes.length} bytes, ${pdfDoc.getPageCount()} page(s))`);
  console.log(`Generated ${txtOutPath} (${Buffer.byteLength(txtContent, 'utf8')} bytes)`);
} finally {
  if (browser) await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}

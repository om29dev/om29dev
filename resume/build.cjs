// Rebuild with: node resume/build.cjs
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.goto(pathToFileURL(path.join(__dirname, 'resume.html')).href);
  const pdf = path.join(__dirname, '..', 'public', 'Om-Bharambe-Resume.pdf');
  await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  await page.screenshot({ path: path.join(__dirname, 'preview.png') });
  const height = await page.evaluate(() => document.body.scrollHeight);
  console.log('page height', height, '(limit 1123)');
  await browser.close();
})();

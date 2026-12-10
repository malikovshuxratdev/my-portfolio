// Renders resume/resume.html to public/Shukhrat_Malikov_Resume.pdf with headless Chromium.
// Usage: node resume/build.cjs   (needs Playwright: npx playwright install chromium)
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const src = path.join(__dirname, 'resume.html');
const out = path.join(__dirname, '..', 'public', 'Shukhrat_Malikov_Resume.pdf');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(pathToFileURL(src).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
    await browser.close();
    console.log(`Wrote ${path.relative(process.cwd(), out)}`);
})();

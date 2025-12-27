const puppeteer = require('puppeteer');
const path = require('path');

async function screenshotAll() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  const wireframes = ['hero', 'about', 'projects', 'contact'];
  const baseDir = __dirname;

  for (const name of wireframes) {
    await page.setViewport({ width: 1440, height: 900 });
    const htmlPath = path.join(baseDir, `${name}.html`);
    const outputPath = path.join(baseDir, `${name}-screenshot.png`);

    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
    await page.screenshot({ path: outputPath, fullPage: true });
    console.log(`Screenshot saved: ${outputPath}`);
  }

  await browser.close();
}

screenshotAll().catch(console.error);

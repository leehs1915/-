import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 900 });
await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });

await page.screenshot({ path: 'ss_hero.png' });

await page.evaluate(() => document.getElementById('menu').scrollIntoView());
await page.waitForTimeout(700);
await page.screenshot({ path: 'ss_menu.png' });

await page.evaluate(() => document.getElementById('about').scrollIntoView());
await page.waitForTimeout(700);
await page.screenshot({ path: 'ss_about.png' });

await page.evaluate(() => document.getElementById('location').scrollIntoView());
await page.waitForTimeout(700);
await page.screenshot({ path: 'ss_location.png' });

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(400);
await page.screenshot({ path: 'ss_footer.png' });

await browser.close();
console.log('done');

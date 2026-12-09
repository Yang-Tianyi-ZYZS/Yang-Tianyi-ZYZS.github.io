import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const BASE = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4173';
const OUT_DIR =
  process.env.MEDIA_OUT ??
  '/cursor/stores/bc-e020e52e-fa90-4586-8cd6-bb76fa8e8399/media';

const shots = [
  { name: 'v2-desktop-hero-zh.png', path: '/', locale: 'zh', theme: 'dark' },
  { name: 'v2-desktop-timeline-zh.png', path: '/#timeline', locale: 'zh', theme: 'dark' },
  {
    name: 'v2-desktop-timeline-light-zh.png',
    path: '/#timeline',
    locale: 'zh',
    theme: 'light',
  },
];

async function applyTheme(page, theme) {
  await page.evaluate((t) => {
    const root = document.documentElement;
    if (t === 'light') root.classList.remove('dark');
    else root.classList.add('dark');
    localStorage.setItem('theme', t);
  }, theme);
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
  });
  const errors = [];

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'zh-CN',
  });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(String(err)));

  for (const shot of shots) {
    await page.goto(`${BASE}${shot.path}`, { waitUntil: 'networkidle' });
    await applyTheme(page, shot.theme);
    await page.waitForTimeout(800);
    if (shot.path.includes('timeline')) {
      await page.locator('#timeline').scrollIntoViewIfNeeded();
      const nankaiHeading = page.getByRole('heading', { name: '南开中学', exact: true });
      await nankaiHeading.waitFor({ state: 'visible' });
      await nankaiHeading.scrollIntoViewIfNeeded();
      await page.evaluate(() => {
        const el = [...document.querySelectorAll('h3')].find((n) => n.textContent?.trim() === '南开中学');
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY;
          const offset = window.innerHeight * 0.62;
          window.scrollTo({ top: Math.max(0, y - offset), behavior: 'instant' });
        }
      });
      await page.waitForTimeout(700);
      await nankaiHeading.scrollIntoViewIfNeeded();
      const tianjin = page.getByText('中国 · 天津', { exact: true });
      const nankaiCard = page.locator('article').filter({ has: nankaiHeading });
      const visit = nankaiCard.getByRole('link', { name: '访问机构页面' });
      await tianjin.waitFor({ state: 'visible' });
      await visit.waitFor({ state: 'visible' });
    }
    await page.screenshot({
      path: `${OUT_DIR}/${shot.name}`,
      fullPage: !shot.path.includes('timeline'),
    });
    console.log('saved', shot.name);
  }

  // Short BCG autoplay clip on hero
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await applyTheme(page, 'dark');
  await page.waitForTimeout(1200);
  const videoDir = dirname(`${OUT_DIR}/v2-bcg-autoplay.mp4`);
  mkdirSync(`${videoDir}/.playwright-tmp`, { recursive: true });
  const videoContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: `${videoDir}/.playwright-tmp`, size: { width: 1440, height: 900 } },
  });
  const vpage = await videoContext.newPage();
  vpage.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await vpage.goto(BASE, { waitUntil: 'networkidle' });
  await applyTheme(vpage, 'dark');
  // ~2.2× loop length (8.46 s) so wrap + BPWD can be reviewed
  await vpage.waitForTimeout(19000);
  const video = vpage.video();
  await videoContext.close();
  if (video) {
    await video.saveAs(`${OUT_DIR}/v2-bcg-autoplay.mp4`);
    console.log('saved v2-bcg-autoplay.mp4');
  }

  await browser.close();
  if (errors.length) {
    console.error('Console errors:', errors);
    process.exit(1);
  }
  console.log('Headless verification: 0 console errors');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
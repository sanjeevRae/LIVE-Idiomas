import { chromium } from '/home/hatch/workspace/organoeste/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const out = '/home/hatch/workspace/fmi-clone/verification/recordings';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });

async function makeContext(width, height, isMobile) {
  const ctx = await browser.newContext({
    viewport: { width, height }, isMobile, hasTouch: isMobile,
    recordVideo: { dir: out, size: { width, height } },
  });
  const cache = new Map();
  await ctx.route('**/*', async route => {
    const req = route.request(), url = req.url();
    if (url.startsWith('http://localhost') || url.startsWith('data:') || url.startsWith('blob:')) return route.continue();
    try {
      if (!cache.has(url)) {
        const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 Chrome/156 Safari/537.36', accept: req.headers()['accept'] || '*/*' } });
        cache.set(url, { status: r.status, ct: r.headers.get('content-type') || 'application/octet-stream', body: Buffer.from(await r.arrayBuffer()) });
      }
      const c = cache.get(url);
      await route.fulfill({ status: c.status, contentType: c.ct, body: c.body });
    } catch { await route.abort(); }
  });
  return ctx;
}

async function slowScroll(page, steps = 14, pause = 650) {
  const docH = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = page.viewportSize().height;
  for (let i = 1; i <= steps; i++) {
    const y = Math.min((docH - vh) * i / steps, docH - vh);
    await page.evaluate(yy => window.scrollTo({ top: yy, behavior: 'smooth' }), y);
    await page.waitForTimeout(pause);
  }
  await page.waitForTimeout(900);
}

// Desktop tour
{
  const ctx = await makeContext(1440, 900, false);
  const page = await ctx.newPage();
  await page.goto('http://localhost:3210/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(3000);
  await page.mouse.move(760, 40); await page.waitForTimeout(1600); // mega menu
  await page.mouse.move(720, 500); await page.waitForTimeout(700);
  await slowScroll(page, 12, 700);
  await page.goto('http://localhost:3210/material-technologies', { waitUntil: 'load' });
  await page.waitForTimeout(2200);
  await slowScroll(page, 6, 650);
  await page.goto('http://localhost:3210/about', { waitUntil: 'load' });
  await page.waitForTimeout(2200);
  await slowScroll(page, 8, 650);
  await page.goto('http://localhost:3210/industry-applications', { waitUntil: 'load' });
  await page.waitForTimeout(2800);
  await slowScroll(page, 6, 650);
  const video = page.video();
  await ctx.close();
  const p = await video.path();
  fs.renameSync(p, `${out}/fmi-clone-desktop.webm`);
  console.log('desktop done');
}

// Mobile tour
{
  const ctx = await makeContext(390, 844, true);
  const page = await ctx.newPage();
  await page.goto('http://localhost:3210/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(3000);
  await slowScroll(page, 12, 600);
  await page.goto('http://localhost:3210/material-technologies', { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  await slowScroll(page, 6, 600);
  const video = page.video();
  await ctx.close();
  const p = await video.path();
  fs.renameSync(p, `${out}/fmi-clone-mobile.webm`);
  console.log('mobile done');
}

await browser.close();
console.log('all done');

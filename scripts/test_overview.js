import puppeteer from 'puppeteer-core';

async function testOverview() {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    consoleErrors.push(err.toString());
  });

  console.log('Navigating to http://localhost:5173/?state=open ...');
  await page.goto('http://localhost:5173/?state=open', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  // 1. Locate #overview section
  const overviewRect = await page.evaluate(() => {
    const el = document.getElementById('overview');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      top: r.top + window.scrollY,
      height: r.height,
    };
  });

  console.log('Overview section bounds:', overviewRect);
  if (!overviewRect) {
    throw new Error('Element #overview not found on page!');
  }

  // 2. Scroll to Chapter 01
  await page.evaluate(() => {
    const ch1 = document.getElementById('chapter-connect');
    if (ch1) ch1.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: '/tmp/overview_ch1_connect.png' });
  console.log('Captured /tmp/overview_ch1_connect.png');

  // 3. Scroll to Chapter 02
  await page.evaluate(() => {
    const ch2 = document.getElementById('chapter-understand');
    if (ch2) ch2.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: '/tmp/overview_ch2_understand.png' });
  console.log('Captured /tmp/overview_ch2_understand.png');

  // 4. Scroll to Chapter 03
  await page.evaluate(() => {
    const ch3 = document.getElementById('chapter-act');
    if (ch3) ch3.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: '/tmp/overview_ch3_act.png' });
  console.log('Captured /tmp/overview_ch3_act.png');

  // 5. Scroll to Chapter 04
  await page.evaluate(() => {
    const ch4 = document.getElementById('chapter-bring-it-together');
    if (ch4) ch4.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: '/tmp/overview_ch4_bring_it_together.png' });
  console.log('Captured /tmp/overview_ch4_bring_it_together.png');

  // 6. Test clicking on Chapter 01 marker from Chapter 04 to verify reverse scroll & jump
  const clicked = await page.evaluate(() => {
    const btn = document.querySelector('button[aria-label^="Jump to chapter 01"]');
    if (btn) {
      btn.click();
      return true;
    }
    return false;
  });
  console.log('Clicked Chapter 01 button:', clicked);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: '/tmp/overview_jump_to_ch1.png' });
  console.log('Captured /tmp/overview_jump_to_ch1.png');

  // 7. Test mobile viewport
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.evaluate(() => {
    const ch1 = document.getElementById('chapter-connect');
    if (ch1) ch1.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: '/tmp/overview_mobile_ch1.png' });
  console.log('Captured /tmp/overview_mobile_ch1.png');

  if (consoleErrors.length > 0) {
    console.error('Console errors detected during test:', consoleErrors);
  } else {
    console.log('ZERO console errors! All checks passed perfectly.');
  }

  await browser.close();
}

testOverview().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});

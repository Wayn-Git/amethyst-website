import puppeteer from 'puppeteer-core';

async function testHifiAbout() {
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
  await new Promise((r) => setTimeout(r, 800));

  // 1. Locate #about-experience
  const aboutBounds = await page.evaluate(() => {
    const el = document.getElementById('about-experience');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      top: r.top + window.scrollY,
      height: r.height,
    };
  });

  console.log('About Experience bounds:', aboutBounds);
  if (!aboutBounds) {
    throw new Error('Element #about-experience not found on page!');
  }

  // 2. Scroll to Kinetic Headline Grid
  console.log('Scrolling to Kinetic Headline Grid...');
  await page.evaluate(() => {
    const el = document.getElementById('about-experience');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise((r) => setTimeout(r, 600));

  const headlineFound = await page.evaluate(() => {
    const el = document.getElementById('about-experience');
    if (!el) return false;
    const normalized = el.textContent.replace(/\u00A0/g, ' ');
    return normalized.includes('Software used to follow.');
  });
  if (!headlineFound) {
    throw new Error('Text "Software used to follow." not found in page body!');
  }
  console.log('Verified: KineticHeadlineGrid text rendered.');
  await page.screenshot({ path: '/tmp/hifi_about_01_headline.png' });

  // 3. Scroll through Timeline Runway
  console.log('Scrolling to Timeline Runway...');
  await page.evaluate(() => {
    const el = document.getElementById('timeline-runway');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise((r) => setTimeout(r, 800));

  const timelineYearsFound = await page.evaluate(() => {
    const text = document.body.innerText;
    return text.includes('1969') && text.includes('1984') && text.includes('2026');
  });
  if (!timelineYearsFound) {
    throw new Error('Timeline years 1969/1984/2026 missing from timeline runway!');
  }
  console.log('Verified: Timeline runway years present.');
  await page.screenshot({ path: '/tmp/hifi_about_02_timeline.png' });

  // 4. Scroll to Matrix Simulation
  console.log('Scrolling to Matrix Simulation Stage...');
  await page.evaluate(() => {
    const el = document.getElementById('matrix-simulation');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise((r) => setTimeout(r, 800));

  const matrixMediaValid = await page.evaluate(() => {
    const el = document.getElementById('matrix-simulation');
    if (!el) return false;
    const canvas = el.querySelector('canvas');
    const video = el.querySelector('video');
    return (canvas && canvas.width > 0) || (video && video.src.length > 0);
  });
  if (!matrixMediaValid) {
    throw new Error('Matrix simulation canvas or video media missing!');
  }
  console.log('Verified: Matrix visual media initialized and active.');
  await page.screenshot({ path: '/tmp/hifi_about_03_matrix.png' });

  // 5. Verify Mission Stage ("footer thingy") is removed per user request
  console.log('Verifying Mission Stage footer is removed...');
  const missionStageExists = await page.evaluate(() => {
    return !!document.getElementById('mission-stage');
  });
  if (missionStageExists) {
    throw new Error('Mission stage footer should have been removed per user request!');
  }
  console.log('Verified: Mission stage footer removed cleanly.');

  // Verify Matrix stage buttons strictly adhere to AGENTS.md squircle tokens
  const squircleCTAValid = await page.evaluate(() => {
    const el = document.getElementById('matrix-simulation');
    if (!el) return false;
    const buttons = el.querySelectorAll('button');
    for (const b of buttons) {
      if (b.className.includes('rounded-full')) return false; // Must NEVER use rounded-full
      if (!b.className.includes('rounded-xl')) return false; // Must use rounded-xl
    }
    return buttons.length >= 4;
  });
  if (!squircleCTAValid) {
    throw new Error('Matrix simulation milestone controls violated AGENTS.md rounded-xl squircle requirements!');
  }
  console.log('Verified: Matrix simulation interactive controls follow rounded-xl squircle token.');

  // 6. Mobile Responsiveness Check (375x812)
  console.log('Testing Mobile Viewport (375x812)...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.evaluate(() => {
    const el = document.getElementById('about-experience');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise((r) => setTimeout(r, 600));

  const mobileOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  if (mobileOverflow) {
    throw new Error('Mobile viewport detected horizontal scroll overflow!');
  }
  console.log('Verified: Zero mobile horizontal overflow.');
  await page.screenshot({ path: '/tmp/hifi_about_05_mobile.png' });

  // 7. Check Console Errors
  if (consoleErrors.length > 0) {
    console.error('Console errors logged during test:', consoleErrors);
    throw new Error(`Browser logged ${consoleErrors.length} console error(s)!`);
  }
  console.log('Verified: 0 console errors.');

  await browser.close();
  console.log('All E2E checks passed successfully!');
}

testHifiAbout().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});

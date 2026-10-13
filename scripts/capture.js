import puppeteer from 'puppeteer-core';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

  // 1. Fresh boot up test (verify white background during phase 0 and phase 1)
  console.log('Testing fresh boot up...');
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 150)); // Phase 0 (blank): should be pure clean #F7F7F5
  await page.screenshot({ path: '/tmp/cap_boot_initial.png' });
  console.log('Captured cap_boot_initial.png (Phase 0: blank)');

  await new Promise(r => setTimeout(r, 500)); // Phase 1 (pill): capsule on white background
  await page.screenshot({ path: '/tmp/cap_boot_pill.png' });
  console.log('Captured cap_boot_pill.png (Phase 1: seed pill on white)');

  await new Promise(r => setTimeout(r, 2200)); // Phase 2 & 3: bloomed hero
  await page.screenshot({ path: '/tmp/cap_boot_open.png' });
  console.log('Captured cap_boot_open.png (Phase 3: open)');

  // 2. Scroll into About section to verify official logo and slow text animations
  const aboutInfo = await page.evaluate(() => {
    const el = document.getElementById('about');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      height: rect.height,
    };
  });
  console.log('About section info:', aboutInfo);

  if (aboutInfo) {
    // Scroll to start of About section
    await page.evaluate((top) => {
      window.scrollTo(0, top + 900);
    }, aboutInfo.top);
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: '/tmp/cap_about_logo_scroll.png' });
    console.log('Captured cap_about_logo_scroll.png');

    // Scroll to metrics
    await page.evaluate((top) => {
      window.scrollTo(0, top + 1500);
    }, aboutInfo.top);
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: '/tmp/cap_about_metrics_scroll.png' });
    console.log('Captured cap_about_metrics_scroll.png');

    // Scroll to Product Story Section (Block 1 & 2)
    const storyInfo = await page.evaluate(() => {
      const el = document.getElementById('product-story');
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      return { top: rect.top + window.scrollY };
    });

    if (storyInfo) {
      await page.evaluate((top) => {
        window.scrollTo(0, top + 200);
      }, storyInfo.top);
      await new Promise(r => setTimeout(r, 800));
      await page.screenshot({ path: '/tmp/cap_story_block1.png' });
      console.log('Captured cap_story_block1.png');

      await page.evaluate((top) => {
        window.scrollTo(0, top + 900);
      }, storyInfo.top);
      await new Promise(r => setTimeout(r, 800));
      await page.screenshot({ path: '/tmp/cap_story_block2.png' });
      console.log('Captured cap_story_block2.png');
    }
  }

  await browser.close();
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});

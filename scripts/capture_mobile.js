import puppeteer from 'puppeteer-core';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true });

  await page.goto('http://localhost:5173/?state=open', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));

  const aboutInfo = await page.evaluate(() => {
    const el = document.getElementById('about');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      height: rect.height,
    };
  });
  console.log('Mobile About section info:', aboutInfo);

  if (aboutInfo) {
    await page.evaluate((y) => {
      window.scrollTo(0, y);
    }, aboutInfo.top);
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: '/tmp/mobile_about_top.png' });
    console.log('Captured mobile_about_top.png');

    await page.evaluate((y) => {
      window.scrollTo(0, y);
    }, aboutInfo.top + 600);
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: '/tmp/mobile_about_600.png' });
    console.log('Captured mobile_about_600.png');
  }

  await browser.close();
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});

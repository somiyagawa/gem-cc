const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args:['--no-sandbox'] });
  // Desktop
  let page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await page.goto('file:///home/claude/gem-site/index.html');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'shot-hero.png' });
  await page.click('#tab-day3');
  await page.waitForTimeout(300);
  await page.locator('#program').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'shot-program-d3.png' });
  await page.click('#tab-day1');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'shot-program-d1.png' });
  await page.locator('#poster').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'shot-poster.png' });
  // Full page (day1 active)
  await page.screenshot({ path: 'shot-full.png', fullPage: true });
  await page.close();
  // Mobile
  page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto('file:///home/claude/gem-site/index.html');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'shot-mobile-hero.png' });
  await page.click('.nav-toggle');
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'shot-mobile-nav.png' });
  await page.click('.nav-toggle');
  await page.locator('#program').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'shot-mobile-program.png' });
  // console errors check
  await browser.close();
  console.log('done');
})();

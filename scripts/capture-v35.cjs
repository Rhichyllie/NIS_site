/* Serve public/ at :8765, then run with argument before or after. */
const path = require('node:path');
const {chromium} = require(process.env.NIS_PLAYWRIGHT_MODULE || 'playwright');
const label = process.argv[2];
if (!['before','after'].includes(label)) throw new Error('Choose before or after');
const out = name => path.join(__dirname,'..','docs','evidence','v35-' + label + '-' + name + '.png');
(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'load'});
  await page.screenshot({path:out('home-full'),fullPage:true,animations:'disabled'});
  await page.screenshot({path:out('home-hero'),animations:'disabled'});
  await page.locator('.site-header').screenshot({path:out('header-desktop'),animations:'disabled'});
  await page.locator('.commercial-cta').screenshot({path:out('cta'),animations:'disabled'});
  for (const name of ['produtos','servicos','processos','contato','tramita','ordume','elotria']) {
    await page.goto('http://127.0.0.1:8765/' + name + '.html',{waitUntil:'load'});
    await page.screenshot({path:out('hero-' + name),animations:'disabled'});
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'load'});
  await page.locator('.site-header').screenshot({path:out('header-mobile'),animations:'disabled'});
  await page.locator('.menu').click();
  await page.locator('.site-header').screenshot({path:out('header-mobile-open'),animations:'disabled'});
  await page.locator('.menu').click();
  await page.locator('.commercial-cta').screenshot({path:out('cta-mobile'),animations:'disabled'});
  await browser.close();
  console.log('Captured ' + label + ' V3.5 evidence with reduced motion.');
})().catch(error => {console.error(error);process.exitCode=1});

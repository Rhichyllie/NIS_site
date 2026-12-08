/* Serve V3.3 public/ on :8766 and current public/ on :8765. */
const path = require('node:path');
const {chromium} = require(process.env.NIS_PLAYWRIGHT_MODULE || 'playwright');
const dir = path.join(__dirname,'..','docs','evidence');
const file = name => path.join(dir,name);
async function capture(page, root, label, isBefore) {
  await page.setViewportSize({width:1440,height:900});
  await page.goto(root + '/index.html',{waitUntil:'load'});
  await page.screenshot({path:file('v34-' + label + '-hero-desktop.png'),animations:'disabled'});
  await page.screenshot({path:file('v34-' + label + '-home-full.png'),fullPage:true,animations:'disabled'});
  await page.locator('#produtos').screenshot({path:file('v34-' + label + '-product-showcase.png'),animations:'disabled'});
  await page.locator('#encontre-sua-solucao').screenshot({path:file('v34-' + label + '-selector-full.png'),animations:'disabled'});
  await page.locator(isBefore ? '.cta' : '.commercial-cta').screenshot({path:file('v34-' + label + '-cta-full.png'),animations:'disabled'});
  await page.goto(root + '/servicos.html',{waitUntil:'load'});
  await page.locator(isBefore ? '.features' : '.service-problems').screenshot({path:file('v34-' + label + '-services-detail.png'),animations:'disabled'});
  await page.goto(root + '/contato.html',{waitUntil:'load'});
  await page.locator('.lead-section').screenshot({path:file('v34-' + label + '-contact-form.png'),animations:'disabled'});
  await page.setViewportSize({width:390,height:844});
  await page.goto(root + '/index.html',{waitUntil:'load'});
  await page.screenshot({path:file('v34-' + label + '-hero-mobile.png'),animations:'disabled'});
  await page.locator(isBefore ? '.signature-hero' : '.home-orbit-hero').screenshot({path:file('v34-' + label + '-hero-mobile-full.png'),animations:'disabled'});
}
(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  const page = await browser.newPage({reducedMotion:'reduce'});
  await capture(page,'http://127.0.0.1:8766','comparison-before',true);
  await capture(page,'http://127.0.0.1:8765','after',false);
  await browser.close();
  console.log('Captured V3.3 and V3.4 with reduced motion, Chrome, desktop 1440 and mobile 390.');
})().catch(error => {console.error(error);process.exitCode=1});

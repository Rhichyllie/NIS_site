/* Probe real browser zoom shortcuts. Unchanged geometry means zoom was not tested. */
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.NIS_PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  const page = await browser.newPage({viewport:{width:1440,height:900}});
  await page.goto('http://127.0.0.1:8765/index.html');
  const geometry = () => page.evaluate(() => ({innerWidth,devicePixelRatio,visualScale:visualViewport.scale}));
  const before = await geometry();
  for (let i=0; i<6; i++) await page.keyboard.press('Control+Equal');
  const after = await geometry();
  const actualZoomDetected = before.innerWidth !== after.innerWidth || before.devicePixelRatio !== after.devicePixelRatio || before.visualScale !== after.visualScale;
  const result = {environment:'Chrome headless',shortcut:'Control+Equal ×6',before,after,actualZoomDetected};
  fs.writeFileSync(path.join(__dirname,'..','docs','evidence','v35-zoom-probe.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result));
  await browser.close();
})().catch(error => {console.error(error);process.exitCode=1});

/* Run with Playwright installed outside production dependencies.
   Set NIS_PLAYWRIGHT_MODULE to its absolute module path and serve public/ at :8765. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {chromium, firefox, webkit} = require(process.env.NIS_PLAYWRIGHT_MODULE || 'playwright');
const smoke = vm.runInThisContext('(' + fs.readFileSync(path.join(__dirname, 'browser-smoke.js'), 'utf8') + '\n)');
const engines = [['chromium', chromium, {channel:'chrome'}], ['firefox', firefox, {}], ['webkit', webkit, {}]];

(async () => {
  const results = [];
  for (const [name, engine, options] of engines) {
    let browser;
    try {
      browser = await engine.launch(options);
      const context = await browser.newContext({viewport:{width:1440,height:900}});
      const page = await context.newPage();
      const result = await smoke(page);
      results.push({engine:name, version:browser.version(), ...result});
      await context.close();
    } catch (error) {
      results.push({engine:name, failed:1, error:String(error)});
    } finally {
      if (browser) await browser.close();
    }
  }
  const target = path.join(__dirname, '..', 'docs', 'evidence', 'v35-browser-results.json');
  fs.writeFileSync(target, JSON.stringify(results, null, 2) + '\n');
  console.log(JSON.stringify(results));
  if (results.some(result => result.failed)) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });

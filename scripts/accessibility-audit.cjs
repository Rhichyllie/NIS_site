/* Requires local Playwright and @axe-core/playwright; neither is a production dependency. */
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.NIS_PLAYWRIGHT_MODULE || 'playwright');
const {AxeBuilder} = require(process.env.NIS_AXE_MODULE || '@axe-core/playwright');
const paths = ['index.html','produtos.html','tramita.html','ordume.html','elotria.html','servicos.html','processos.html','contato.html','gestao-documental.html','erp-para-comercio.html','automacao-de-processos.html'];

(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  const context = await browser.newContext({reducedMotion:'reduce'});
  const page = await context.newPage();
  const audits = [], reflow = [];
  for (const width of [390, 1440]) {
    await page.setViewportSize({width, height:900});
    for (const name of paths) {
      await page.goto('http://127.0.0.1:8765/' + name, {waitUntil:'domcontentloaded'});
      const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      audits.push({page:name, width, violations:result.violations.map(v => ({id:v.id, impact:v.impact, targets:v.nodes.map(n=>n.target)})), incomplete:result.incomplete.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});
      console.log('axe', width, name, result.violations.length);
    }
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({width, height:900});
    await page.goto('http://127.0.0.1:8765/index.html', {waitUntil:'domcontentloaded'});
    await page.locator('.faq-more > summary').click();
    for (const summary of await page.locator('.faq-more-list summary').all()) await summary.click();
    const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    audits.push({page:'index.html#faq-expanded', width, violations:result.violations.map(v => ({id:v.id, impact:v.impact, targets:v.nodes.map(n=>n.target)})), incomplete:result.incomplete.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});
    console.log('axe', width, 'expanded FAQ', result.violations.length);
  }
  await page.setViewportSize({width:390,height:900});
  await page.goto('http://127.0.0.1:8765/index.html', {waitUntil:'domcontentloaded'});
  await page.locator('.menu').click();
  const menuAudit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  audits.push({page:'index.html#menu-expanded',width:390,violations:menuAudit.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)})),incomplete:menuAudit.incomplete.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});
  console.log('axe 390 expanded menu', menuAudit.violations.length);
  // A 720px CSS viewport corresponds to a 1440px window at 200% page zoom.
  // This checks responsive reflow, not native browser zoom controls.
  await page.setViewportSize({width:720,height:450});
  for (const name of paths) {
    await page.goto('http://127.0.0.1:8765/' + name, {waitUntil:'domcontentloaded'});
    const state = await page.evaluate(() => ({width:innerWidth, scroll:document.documentElement.scrollWidth, h1:!!document.querySelector('h1'), links:[...document.querySelectorAll('main a')].filter(a=>a.getClientRects().length).length}));
    reflow.push({page:name, ...state, passed:state.scroll <= state.width + 1 && state.h1 && state.links > 0});
  }
  await page.goto('http://127.0.0.1:8765/index.html');
  await page.screenshot({path:path.join(__dirname,'..','docs','evidence','v35-reflow-200.png'),animations:'disabled'});
  const luminance = hex => {
    const rgb = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255).map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4);
    return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
  };
  const pairs = [['hero label','#a6bdd3','#102033'],['hero label, lightest glow estimate','#a6bdd3','#153263'],['Tramita visual label','#456078','#c2e5ea'],['Tramita visual label edge','#456078','#d5e1ee'],['Ordume visual label','#456078','#e4dfd5'],['Elotria visual label','#aeb5c0','#0b0d12'],['Ordume primary button','#13110e','#c4893a'],['Elotria primary button','#0b0d12','#00d6b4']];
  const contrastSamples = pairs.map(([label,foreground,background]) => {const a=luminance(foreground),b=luminance(background);return {label,foreground,background,ratio:Number(((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2))};});
  const summary = {browser:browser.version(), axe:require(path.join(process.env.NIS_AXE_MODULE || '@axe-core/playwright','package.json')).version, audits, reflow, contrastSamples};
  fs.writeFileSync(path.join(__dirname,'..','docs','evidence','v35-accessibility.json'), JSON.stringify(summary,null,2)+'\n');
  await browser.close();
  const violations = audits.reduce((sum,item)=>sum+item.violations.length,0);
  const reflowFailures = reflow.filter(item=>!item.passed).length;
  console.log(JSON.stringify({audits:audits.length,violations,reflow:reflow.length,reflowFailures}));
  if (violations || reflowFailures || contrastSamples.some(item=>item.ratio<4.5)) process.exitCode=1;
})().catch(error => { console.error(error); process.exitCode=1; });

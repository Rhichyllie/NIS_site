/* Measure initial rendered text consistently; no analytics or production dependency. */
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.NIS_PLAYWRIGHT_MODULE || 'playwright');
const label = process.argv[2] || 'current';
if (!/^[a-z0-9-]+$/.test(label)) throw new Error('Use a simple evidence label');

(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  const context = await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:8765/index.html', {waitUntil:'load'});
  const result = await page.evaluate(() => {
    const segmenter = new Intl.Segmenter('pt-BR', {granularity:'word'});
    const count = text => [...segmenter.segment(text)].filter(part => part.isWordLike).length;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node, inViewport = 0;
    while ((node = walker.nextNode())) {
      if (!node.parentElement || node.parentElement.closest('script,style,noscript')) continue;
      for (const part of segmenter.segment(node.nodeValue)) {
        if (!part.isWordLike) continue;
        const range = document.createRange();
        range.setStart(node, part.index);
        range.setEnd(node, part.index + part.segment.length);
        if ([...range.getClientRects()].some(r => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth)) inViewport++;
      }
    }
    const product = document.getElementById('produtos');
    return {
      viewport:{width:innerWidth,height:innerHeight},
      wordsBody:count(document.body.innerText),
      wordsMain:count(document.querySelector('main').innerText),
      wordsFirstViewport:inViewport,
      mainSections:document.querySelectorAll('main > section').length,
      productTop:Math.round(product.getBoundingClientRect().top + scrollY),
      productTopInViewports:Number(((product.getBoundingClientRect().top + scrollY) / innerHeight).toFixed(2)),
      documentHeight:document.documentElement.scrollHeight
    };
  });
  const output = path.join(__dirname,'..','docs','evidence','v35-home-' + label + '.json');
  fs.writeFileSync(output, JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result));
  await browser.close();
})().catch(error => { console.error(error); process.exitCode=1; });

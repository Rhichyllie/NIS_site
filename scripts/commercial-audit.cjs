/* Local interaction audit: all outbound WhatsApp requests are intercepted. */
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.NIS_PLAYWRIGHT_MODULE || 'playwright');
const base = 'http://127.0.0.1:8765';
const variants = [
  ['produtos.html', null], ['tramita.html', 'Tramita'], ['ordume.html', 'Ordume'],
  ['elotria.html', 'Elotria'], ['servicos.html', 'Automação ou software sob medida'],
  ['processos.html', 'Automação ou software sob medida'], ['gestao-documental.html', 'Tramita'],
  ['erp-para-comercio.html', 'Ordume'], ['automacao-de-processos.html', 'Automação ou software sob medida']
];
(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const checks = [];
  const check = (name, passed, detail='') => checks.push({name,passed,detail});
  let outbound = '';
  await page.route('https://wa.me/**', async route => {
    outbound = route.request().url();
    await route.fulfill({status:200,contentType:'text/html',body:'Interceptado em teste local.'});
  });
  for (const [file, expected] of variants) {
    await page.goto(base + '/' + file);
    const cta = page.locator('.commercial-cta');
    check(file + ': one shared CTA', await cta.count() === 1 && await cta.locator('.commercial-copy .btn-light').count() === 1);
    await cta.locator('.btn-light').click();
    check(file + ': leads to contact', new URL(page.url()).pathname === '/contato.html');
    if (expected) {
      await page.waitForFunction(value => document.querySelector('#lead-topic')?.value === value, expected, {timeout:5000}).catch(() => {});
      check(file + ': topic preserved', await page.locator('#lead-topic').inputValue() === expected);
    }
  }
  await page.goto(base + '/index.html');
  await page.locator('.commercial-cta .btn-light').click();
  await page.waitForURL('https://wa.me/**');
  check('homepage WhatsApp prefill intercepted', new URL(outbound).searchParams.get('text').includes('minha empresa'));
  await page.goto(base + '/contato.html?interesse=elotria#pedido');
  await page.locator('#lead-name').fill('João & Sócia');
  await page.locator('#lead-note').fill('Pedidos, atenção e ações?');
  await page.locator('[data-lead] button').click();
  await page.waitForURL('https://wa.me/**');
  const message = new URL(outbound).searchParams.get('text');
  check('prepared message retains Elotria and special characters', message.includes('Elotria') && message.includes('João & Sócia') && message.includes('Pedidos, atenção e ações?'));
  for (const width of [1440,390,360]) {
    await page.setViewportSize({width,height:900});
    await page.goto(base + '/index.html#encontre-sua-solucao');
    const geometry = [];
    for (const key of ['doc','retail','chat','custom']) {
      await page.locator('[data-choice="' + key + '"]').click();
      const current = page.locator('[data-result="' + key + '"]');
      const top = await current.locator('.guide-top').boundingBox();
      const button = await current.locator('.btn').boundingBox();
      const frame = await page.locator('.solution-guide').boundingBox();
      geometry.push({key,top:Math.round(top.y-frame.y),button:Math.round(button.y-frame.y),height:Math.round(frame.height)});
    }
    const spread = field => Math.max(...geometry.map(item=>item[field])) - Math.min(...geometry.map(item=>item[field]));
    check(width + ': selector maintains frame and CTA positions', spread('height') <= 2 && spread('button') <= 4, JSON.stringify(geometry));
  }
  const nojs = await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const fallback = await nojs.newPage();
  await fallback.goto(base + '/index.html');
  check('no JS: all choices and direct WhatsApp remain available', await fallback.locator('.guide-result:visible').count() === 4 && (await fallback.locator('.commercial-cta .btn-light').getAttribute('href')).startsWith('https://wa.me/'));
  await nojs.close();
  await browser.close();
  const failed = checks.filter(item => !item.passed);
  fs.writeFileSync(path.join(__dirname,'..','docs','evidence','v34-commercial-audit.json'),JSON.stringify({checks,failed:failed.length},null,2)+'\n');
  console.log(JSON.stringify({total:checks.length,failed:failed.length,failures:failed}));
  if (failed.length) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });

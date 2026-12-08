// Playwright MCP: browser_run_code_unsafe({filename: ".../scripts/browser-smoke.js"}).
// Serve public/ at 127.0.0.1:8765 first. No message is sent: WhatsApp is intercepted.
async (page) => {
  const base = 'http://127.0.0.1:8765';
  const pages = ['index.html','produtos.html','tramita.html','ordume.html','elotria.html','servicos.html','processos.html','contato.html','gestao-documental.html','erp-para-comercio.html','automacao-de-processos.html'];
  const widths = [360,390,768,1024,1440,1920];
  const failures = [], errors = [], checks = [];
  const check = (name, ok, detail = '') => { checks.push({name, ok, detail}); if (!ok) failures.push({name, detail}); };
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push('console: ' + msg.text()); });
  page.on('response', res => { if (res.url().startsWith(base) && res.status() >= 400) errors.push('HTTP ' + res.status() + ' ' + res.url()); });
  for (const width of widths) {
    await page.setViewportSize({width, height: 900});
    for (const path of pages) {
      const response = await page.goto(base + '/' + path, {waitUntil:'domcontentloaded'});
      const data = await page.evaluate(() => ({scroll:document.documentElement.scrollWidth, viewport:innerWidth, h1:document.querySelectorAll('h1').length, header:document.querySelector('.site-header').getBoundingClientRect().height}));
      check(width + '/' + path, response.status() === 200 && data.h1 === 1 && data.scroll <= data.viewport + 1 && data.header < 110, JSON.stringify(data));
    }
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base + '/index.html#guide-retail');
  check('direct hash selects Ordume', await page.locator('#guide-retail').isVisible() && !(await page.locator('#guide-doc').isVisible()));
  await page.locator('.menu').click();
  check('mobile menu opens', await page.locator('.menu').getAttribute('aria-expanded') === 'true' && await page.locator('#nav-links').isVisible());
  await page.keyboard.press('Escape');
  check('Escape closes menu and restores focus', await page.locator('.menu').getAttribute('aria-expanded') === 'false' && await page.evaluate(() => document.activeElement === document.querySelector('.menu')));
  await page.locator('[data-choice="chat"]').click();
  check('solution choice changes result and hash', await page.locator('#guide-chat').isVisible() && new URL(page.url()).hash === '#guide-chat');
  await page.locator('[data-choice="retail"]').click();
  await page.locator('#guide-retail a.plain').click();
  check('contact keeps Ordume context', await page.locator('#lead-topic').inputValue() === 'Ordume');
  await page.locator('#lead-name').fill('José & Cia');
  await page.locator('#lead-note').fill('Estoque, preços e ação?');
  let outbound = '';
  await page.route('https://wa.me/**', async route => { outbound = route.request().url(); await route.fulfill({status:200,contentType:'text/html',body:'<p>Destino interceptado para teste local.</p>'}); });
  await page.locator('[data-lead] button').click();
  await page.waitForURL('https://wa.me/**');
  const message = new URL(outbound).searchParams.get('text') || '';
  check('WhatsApp message preserves context and special characters', message.includes('Interesse: Ordume') && message.includes('José & Cia') && message.includes('Estoque, preços e ação?'));
  await page.unroute('https://wa.me/**');
  await page.goto(base + '/index.html');
  await page.keyboard.press('Tab');
  check('keyboard reaches skip link', await page.evaluate(() => document.activeElement.classList.contains('skip')));
  await page.locator('.faq-list summary').first().focus();
  await page.keyboard.press('Enter');
  check('FAQ opens by keyboard', await page.locator('.faq-list details').first().evaluate(el => el.open));
  await page.emulateMedia({reducedMotion:'reduce'});
  check('reduced motion disables flow animation', await page.locator('.flux-path-line').evaluate(el => getComputedStyle(el).animationName) === 'none');
  await page.emulateMedia({reducedMotion:'no-preference'});
  const browser = page.context().browser();
  const nojs = await browser.newContext({javaScriptEnabled:false, viewport:{width:390,height:844}});
  const fallback = await nojs.newPage();
  await fallback.goto(base + '/index.html');
  check('without JS menu and all solution results remain available', await fallback.locator('#nav-links').isVisible() && await fallback.locator('.guide-result:visible').count() === 4);
  await fallback.goto(base + '/contato.html');
  check('without JS direct WhatsApp remains available', await fallback.getByRole('link',{name:'Falar pelo WhatsApp'}).isVisible());
  await nojs.close();
  check('no unexpected browser or local network errors', errors.length === 0, JSON.stringify(errors));
  return {total:checks.length, passed:checks.filter(c=>c.ok).length, failed:failures.length, failures, errors, matrix:widths.length * pages.length};
}

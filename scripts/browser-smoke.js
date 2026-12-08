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
      data.status = response.status();
      check(width + '/' + path, [200,304].includes(data.status) && data.h1 === 1 && data.scroll <= data.viewport + 1 && data.header < 110, JSON.stringify(data));
    }
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base + '/index.html#guide-retail');
  check('mobile orbital points remain static', await page.locator('[data-orbit-stage]').getAttribute('data-motion') === 'off');
  check('direct hash selects Ordume', await page.locator('#guide-retail').isVisible() && !(await page.locator('#guide-doc').isVisible()));
  await page.locator('.menu').focus();
  await page.keyboard.press('Enter');
  check('mobile menu opens', await page.locator('.menu').getAttribute('aria-expanded') === 'true' && await page.locator('#nav-links').isVisible());
  await page.keyboard.press('Escape');
  check('Escape closes menu and restores focus', await page.locator('.menu').getAttribute('aria-expanded') === 'false' && await page.evaluate(() => document.activeElement === document.querySelector('.menu')));
  await page.locator('[data-choice="doc"]').focus();
  await page.keyboard.press('Tab');
  check('keyboard reaches next solution choice', await page.evaluate(() => document.activeElement.matches('[data-choice="retail"]')));
  await page.keyboard.press('Enter');
  check('keyboard selects solution and updates hash', await page.locator('#guide-retail').isVisible() && new URL(page.url()).hash === '#guide-retail');
  await page.locator('[data-choice="chat"]').click();
  check('solution choice changes result and hash', await page.locator('#guide-chat').isVisible() && new URL(page.url()).hash === '#guide-chat');
  for (const [key, topic] of [['doc','tramita'],['retail','ordume'],['chat','elotria'],['custom','servicos']]) {
    await page.locator('[data-choice="' + key + '"]').click();
    const result = page.locator('[data-result="' + key + '"]');
    const href = await result.locator('a[href*="interesse="]').getAttribute('href');
    check('contextual CTA ' + key, await result.isVisible() && href.includes('interesse=' + topic));
  }
  await page.locator('[data-choice="retail"]').click();
  await page.locator('#guide-retail a[href*="interesse="]').click();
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
  check('skip link has visible focus', await page.locator('.skip').evaluate(el => getComputedStyle(el).outlineStyle !== 'none' && parseFloat(getComputedStyle(el).outlineWidth) >= 2));
  await page.locator('.faq-list summary').first().focus();
  await page.keyboard.press('Enter');
  check('FAQ opens by keyboard', await page.locator('.faq-list details').first().evaluate(el => el.open));
  await page.emulateMedia({reducedMotion:'reduce'});
  check('reduced motion stops orbital points', await page.locator('[data-orbit-stage]').getAttribute('data-motion') === 'off');
  check('reduced motion disables product flow animation', await page.locator('.scene-trace').first().evaluate(el => getComputedStyle(el).animationName) === 'none');
  check('product illustrations identify conceptual status', (await page.locator('.product-scene figcaption').allTextContents()).every(text => /conceitual/i.test(text)) && await page.locator('.product-scene figcaption').count() === 3);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1440,height:900});
  await page.goto(base + '/index.html');
  const orbital = page.locator('.home-orbit-energy').first();
  const moving = await page.locator('[data-orbit-stage]').getAttribute('data-motion') === 'on';
  if (moving) {
    const before = await orbital.boundingBox();
    await page.waitForTimeout(400);
    const after = await orbital.boundingBox();
    check('desktop orbital energy follows a path', Math.hypot(after.x-before.x, after.y-before.y) > .5);
  } else check('unsupported orbital animation has static fallback', await orbital.isVisible());
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(() => document.querySelector('[data-orbit-stage]').dataset.motion === 'off');
  check('desktop reduced motion stops orbital energy', await page.locator('[data-orbit-stage]').getAttribute('data-motion') === 'off');
  const stopped = await orbital.boundingBox();
  await page.waitForTimeout(250);
  const still = await orbital.boundingBox();
  check('orbital energy remains stationary with reduced motion', Math.hypot(still.x-stopped.x, still.y-stopped.y) < .5);
  await page.emulateMedia({reducedMotion:'no-preference'});
  const pointer = await page.evaluate(() => matchMedia('(hover:hover) and (pointer:fine)').matches);
  if (pointer) {
    const box = await page.locator('[data-signature-stage]').boundingBox();
    await page.mouse.move(Math.min(box.x + box.width * .8, 1400), box.y + box.height * .6);
    await page.waitForFunction(() => document.querySelector('[data-signature-stage]').style.getPropertyValue('--pointer-x') !== '');
    check('fine pointer moves signature within bounded range', await page.locator('[data-signature-stage]').evaluate(el => { const x = Math.abs(parseFloat(el.style.getPropertyValue('--pointer-x'))); return x > .1 && x <= 8; }));
  } else check('fine pointer motion not applicable', true);
  const browser = page.context().browser();
  const nojs = await browser.newContext({javaScriptEnabled:false, viewport:{width:390,height:844}});
  const fallback = await nojs.newPage();
  await fallback.goto(base + '/index.html');
  check('without JS menu and all solution results remain available', await fallback.locator('#nav-links').isVisible() && await fallback.locator('.guide-result:visible').count() === 4);
  check('without JS product stories remain available', await fallback.locator('.product-scene:visible').count() === 3);
  await fallback.goto(base + '/contato.html');
  check('without JS direct WhatsApp remains available', await fallback.getByRole('link',{name:'Falar pelo WhatsApp'}).isVisible());
  await nojs.close();
  check('no unexpected browser or local network errors', errors.length === 0, JSON.stringify(errors));
  return {total:checks.length, passed:checks.filter(c=>c.ok).length, failed:failures.length, failures, errors, matrix:widths.length * pages.length};
}

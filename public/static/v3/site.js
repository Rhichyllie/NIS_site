(() => {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.menu');
  const links = document.getElementById('nav-links');
  if (nav && toggle && links) {
    nav.classList.add('has-menu');
    const close = () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && links.classList.contains('open')) { close(); toggle.focus(); }
    });
  }

  const header = document.querySelector('.site-header');
  if (header) {
    let scrolled = window.scrollY > 18;
    header.classList.toggle('is-scrolled', scrolled);
    window.addEventListener('scroll', () => {
      const next = window.scrollY > 18;
      if (next !== scrolled) { scrolled = next; header.classList.toggle('is-scrolled', scrolled); }
    }, {passive:true});
  }

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const guide = document.querySelector('[data-guide]');
  if (guide) {
    const choices = [...guide.querySelectorAll('[data-choice]')];
    const results = [...guide.querySelectorAll('[data-result]')];
    const activate = (key, animate = true) => {
      const target = results.find(result => result.dataset.result === key);
      if (!target) return;
      choices.forEach(choice => {
        if (choice.dataset.choice === key) choice.setAttribute('aria-current', 'true');
        else choice.removeAttribute('aria-current');
      });
      results.forEach(result => { result.hidden = result !== target; });
      const flow = target.querySelector('.guide-flow');
      if (animate && flow && !reduceMotion.matches && typeof flow.animate === 'function') {
        flow.getAnimations().forEach(animation => animation.cancel());
        flow.animate([{opacity: .75, transform: 'translateX(8px)'}, {opacity: 1, transform: 'none'}], {duration: 300, easing: 'ease-out'});
      }
    };
    guide.classList.add('guide-enhanced');
    activate(results.some(result => '#' + result.id === location.hash) ? location.hash.replace('#guide-', '') : choices[0].dataset.choice, false);
    choices.forEach(choice => choice.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      activate(choice.dataset.choice);
      history.replaceState(null, '', '#guide-' + choice.dataset.choice);
      if (matchMedia('(max-width:760px)').matches) {
        results.find(result => result.dataset.result === choice.dataset.choice).scrollIntoView({block:'nearest', behavior:reduceMotion.matches ? 'auto' : 'smooth'});
      }
    }));
    window.addEventListener('hashchange', () => {
      const key = location.hash.replace('#guide-', '');
      if (results.some(result => result.dataset.result === key)) activate(key, false);
    });
  }

  const form = document.querySelector('[data-lead]');
  if (form) {
    form.hidden = false;
    const topics = {tramita:'Tramita', ordume:'Ordume', elotria:'Elotria', servicos:'Automação ou software sob medida'};
    const requested = new URLSearchParams(location.search).get('interesse');
    if (requested && Object.hasOwn(topics, requested)) form.elements.topic.value = topics[requested];
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const clean = key => String(data.get(key) || '').trim();
      const parts = ['Olá, gostaria de conversar com a NIS.', clean('name') ? 'Nome: ' + clean('name') : '', clean('company') ? 'Empresa: ' + clean('company') : '', 'Interesse: ' + clean('topic'), clean('note') ? 'Necessidade: ' + clean('note') : ''].filter(Boolean);
      location.href = 'https://wa.me/5547992064403?text=' + encodeURIComponent(parts.join('\n'));
    });
  }

  // Observe only the three conceptual product stories; all content starts visible.
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const stories = document.querySelectorAll('[data-story]');
    if (stories.length) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('story-active'); observer.unobserve(entry.target); }
      }), {threshold:.18});
      stories.forEach(story => observer.observe(story));
    }
  }

  // The orbital points remain static without JS, on mobile and with reduced motion.
  const orbitStage = document.querySelector('[data-orbit-stage]');
  if (orbitStage) {
    const motion = matchMedia('(min-width:761px) and (prefers-reduced-motion:no-preference)');
    const points = [...orbitStage.querySelectorAll('[data-orbit-motion]')];
    const syncOrbit = () => {
      const enabled = motion.matches && points.every(point => typeof point.beginElement === 'function');
      points.forEach(point => {
        if (enabled) point.beginElement();
        else if (typeof point.endElement === 'function') point.endElement();
      });
      orbitStage.dataset.motion = enabled ? 'on' : 'off';
    };
    syncOrbit();
    motion.addEventListener('change', syncOrbit);
  }

  // Continuous CTA motion runs only while visible, with motion permission and SVG support.
  const commercialMark = document.querySelector('.commercial-mark');
  if (commercialMark && 'IntersectionObserver' in window) {
    const points = [...commercialMark.querySelectorAll('[data-commercial-motion]')];
    const supported = points.length > 0 && points.every(point => typeof point.beginElement === 'function') &&
      typeof commercialMark.pauseAnimations === 'function' && typeof commercialMark.unpauseAnimations === 'function';
    let visible = false, started = false;
    const sync = () => {
      const running = supported && visible && !document.hidden && !reduceMotion.matches;
      if (supported) {
        if (running) {
          commercialMark.unpauseAnimations();
          if (!started) { points.forEach(point => point.beginElement()); started = true; }
        } else commercialMark.pauseAnimations();
      }
      commercialMark.dataset.motion = running ? 'running' : 'paused';
    };
    new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); sync(); }, {threshold:.05}).observe(commercialMark);
    reduceMotion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();
  }

  const stage = document.querySelector('[data-signature-stage]');
  const finePointer = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  if (stage) {
    let frame = 0, bounds;
    const reset = () => { cancelAnimationFrame(frame); stage.style.removeProperty('--pointer-x'); stage.style.removeProperty('--pointer-y'); };
    stage.addEventListener('pointerenter', () => { if (finePointer.matches) bounds = stage.getBoundingClientRect(); });
    stage.addEventListener('pointermove', e => {
      if (!finePointer.matches || !bounds) return;
      const x = Math.max(-.5, Math.min(.5, (e.clientX - bounds.left) / bounds.width - .5));
      const y = Math.max(-.5, Math.min(.5, (e.clientY - bounds.top) / bounds.height - .5));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { stage.style.setProperty('--pointer-x', (x * 16) + 'px'); stage.style.setProperty('--pointer-y', (y * 12) + 'px'); });
    });
    stage.addEventListener('pointerleave', reset);
    finePointer.addEventListener('change', e => { if (!e.matches) reset(); });
  }
})();

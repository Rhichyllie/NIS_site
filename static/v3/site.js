(() => {
 const nav=document.querySelector('.nav'), toggle=document.querySelector('.menu'), links=document.getElementById('nav-links');
 if(nav&&toggle&&links){nav.classList.add('has-menu');const close=()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false');};toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});links.addEventListener('click',e=>{if(e.target.closest('a'))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){close();toggle.focus();}});}
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
 const items=[...document.querySelectorAll('[data-reveal]')];const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.09});
 document.documentElement.classList.add('js-motion');
 items.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('pending');obs.observe(el);}});
 }
})();
(() => {
 const guide=document.querySelector('[data-guide]');
 if(guide){const links=[...guide.querySelectorAll('[data-choice]')],results=[...guide.querySelectorAll('[data-result]')];const activate=(key,animate=true)=>{const target=results.find(r=>r.dataset.result===key);if(!target)return;links.forEach(a=>{if(a.dataset.choice===key)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});results.forEach(r=>{r.hidden=r!==target;r.classList.remove('is-entering');});if(animate){void target.offsetWidth;target.classList.add('is-entering');}};
 guide.classList.add('guide-enhanced');activate(results.some(r=>'#'+r.id===location.hash)?location.hash.replace('#guide-',''):links[0].dataset.choice,false);
 links.forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();activate(a.dataset.choice);history.replaceState(null,'','#guide-'+a.dataset.choice);if(matchMedia('(max-width:760px)').matches){results.find(r=>r.dataset.result===a.dataset.choice).scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}));
 window.addEventListener('hashchange',()=>{const key=location.hash.replace('#guide-','');if(results.some(r=>r.dataset.result===key))activate(key,false);});}
 const form=document.querySelector('[data-lead]');
 if(form){form.hidden=false;form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const clean=k=>String(data.get(k)||'').trim();const parts=['Olá, gostaria de conversar com a NIS.',clean('name')?'Nome: '+clean('name'):'',clean('company')?'Empresa: '+clean('company'):'','Interesse: '+clean('topic'),clean('note')?'Necessidade: '+clean('note'):''].filter(Boolean);location.href='https://wa.me/5547992064403?text='+encodeURIComponent(parts.join('\n'));});}
 const art=document.querySelector('.hero .hero-art');if(art&&matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){let frame=0;art.addEventListener('pointermove',e=>{const b=art.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{art.style.setProperty('--mx',x*22+'px');art.style.setProperty('--my',y*22+'px');art.style.setProperty('--ox',x*-14+'px');art.style.setProperty('--oy',y*-14+'px');});});art.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);['--mx','--my','--ox','--oy'].forEach(k=>art.style.removeProperty(k));});}
})();

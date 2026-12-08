(() => {
 const nav=document.querySelector('.nav'), toggle=document.querySelector('.menu'), links=document.getElementById('nav-links');
 if(nav&&toggle&&links){nav.classList.add('has-menu');const close=()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false');};toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});links.addEventListener('click',e=>{if(e.target.closest('a'))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){close();toggle.focus();}});}
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
 const items=[...document.querySelectorAll('[data-reveal]')];const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.09});
 document.documentElement.classList.add('js-motion');
 items.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('pending');obs.observe(el);}});
 }
})();
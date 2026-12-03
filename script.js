// TNF RE-CYCLE / V2 — motion system
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gs = window.gsap;
  const hasScrollTrigger = !!(gs && window.ScrollTrigger);
  if (hasScrollTrigger) gs.registerPlugin(ScrollTrigger);

  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  let scheduled = false;
  function onScroll() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 70);
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      scheduled = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll); onScroll();

  // Accessible full-screen menu.
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu-panel');
  let menuOpen = false;
  function toggleMenu(open) {
    menuOpen = open;
    menuButton.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (gs && !reduceMotion) gs.to(menu, { y: open ? '0%' : '-105%', autoAlpha: open ? 1 : 0, duration: .75, ease: 'power4.inOut' });
    else { menu.style.transform = open ? 'translateY(0)' : 'translateY(-105%)'; menu.style.visibility = open ? 'visible' : 'hidden'; }
  }
  menu.inert = true;
  menuButton.addEventListener('click', () => toggleMenu(!menuOpen));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) toggleMenu(false); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  // Editorial archive filters — functional, not decorative.
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.archive-card')];
  filters.forEach(btn => btn.addEventListener('click', () => {
    const selected = btn.dataset.filter;
    filters.forEach(f => { const active = f === btn; f.classList.toggle('active', active); f.setAttribute('aria-pressed', String(active)); });
    cards.forEach(card => {
      const show = selected === 'all' || card.dataset.category === selected;
      if (gs && !reduceMotion) gs.killTweensOf(card);
      card.classList.toggle('is-hidden', !show);
      if (show && gs && !reduceMotion) gs.fromTo(card, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .55, ease: 'power3.out' });
    });
    if (hasScrollTrigger) ScrollTrigger.refresh();
  }));

  // Desktop pointer with tactile magnetic controls and subtle image tilt.
  const fine = matchMedia('(pointer:fine)').matches;
  const cursor = document.querySelector('.cursor');
  if (fine) {
    addEventListener('pointermove', e => {
      if (gs && !reduceMotion) gs.to(cursor, { x: e.clientX, y: e.clientY, duration: .18, ease: 'power2.out', overwrite: true });
      else { cursor.style.left = `${e.clientX}px`; cursor.style.top = `${e.clientY}px`; }
    }, { passive: true });
    document.querySelectorAll('a,button,.step').forEach(el => {
      el.addEventListener('pointerenter', () => { cursor.classList.add('hover'); cursor.classList.toggle('on-card', el.classList.contains('archive-card')); });
      el.addEventListener('pointerleave', () => { cursor.classList.remove('hover', 'on-card'); });
    });
    if (gs && !reduceMotion) {
      document.querySelectorAll('.round-link,.manifesto-cta,.event-button,.filter').forEach(el => {
        el.addEventListener('pointermove', e => {
          const r = el.getBoundingClientRect();
          gs.to(el, { x: (e.clientX-r.left-r.width/2)*.15, y: (e.clientY-r.top-r.height/2)*.15, duration: .35, overwrite: true });
        });
        el.addEventListener('pointerleave', () => gs.to(el, { x: 0, y: 0, duration: .5, ease: 'elastic.out(1,.5)' }));
      });
      cards.forEach(card => {
        const photo = card.querySelector('.card-image');
        card.addEventListener('pointermove', e => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX-r.left)/r.width-.5;
          const y = (e.clientY-r.top)/r.height-.5;
          gs.to(photo, { x: x*13, y: y*13, rotation: x*1.6, scale: 1.055, duration: .55, overwrite: true });
        });
        card.addEventListener('pointerleave', () => gs.to(photo, { x: 0, y: 0, rotation: 0, scale: 1, duration: .7, ease: 'power3.out' }));
      });
    }
  }

  if (!gs || reduceMotion) {
    document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    return;
  }

  // V10 — cinematic opening: the approved logo geometry stays unchanged.
  // Each line is revealed independently, followed by the registered mark and intro.
  gs.set('.hero-image', { clipPath: 'inset(0 0 100% 0)', scale: 1.2 });
  gs.set('.hero-title > span', { y: 42, opacity: 0, clipPath: 'inset(0 0 100% 0)' });
  gs.set('.hero-title > em', { y: 46, opacity: 0, clipPath: 'inset(0 0 100% 0)' });
  gs.set('.hero-title sup', { opacity: 0, scale: .55, transformOrigin: '50% 50%' });
  const entrance = gs.timeline({ defaults: { ease: 'power3.out' } });
  entrance
    .to('.hero-image', { clipPath: 'inset(0 0 0% 0)', scale: 1.08, duration: 2, ease: 'expo.inOut' })
    .from('.hero-meta span', { y: -16, opacity: 0, stagger: .1, duration: .65 }, '-=1.3')
    .from('.eyebrow', { y: 12, opacity: 0, duration: .65 }, '-=.8')
    .to('.hero-title > span', { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.15, ease: 'expo.out' }, '-=.7')
    .to('.hero-title > em', { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.out' }, '-=.82')
    .to('.hero-title sup', { opacity: 1, scale: 1, duration: .55, ease: 'back.out(1.5)' }, '-=.75')
    .from('.hero-bottom', { y: 22, opacity: 0, duration: .85 }, '-=.6');

  if (!hasScrollTrigger) {
    document.querySelectorAll('.reveal').forEach(el => gs.to(el, { opacity: 1, y: 0, duration: .7 }));
    return;
  }
  gs.to('.hero-image', { yPercent: 13, scale: 1.19, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.4 } });
  // Image and text move at distinct speeds to produce depth without WebGL.
  gs.to('.hero-meta', { y: -45, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 } });
  gs.utils.toArray('.section-top').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => el.classList.add('line-visible') }));
  gs.utils.toArray('.archive-card .card-image').forEach((el, i) => {
    gs.fromTo(el, { clipPath: 'inset(0 0 25% 0)', scale: 1.12 }, { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: 1.45, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 93%', once: true }, delay: i * .08 });
  });
  gs.to('.event-panel', { y: -35, ease: 'none', scrollTrigger: { trigger: '.event', start: 'top bottom', end: 'bottom top', scrub: 1.5 } });
  // Subtle responsive pointer spotlight; only active on fine pointers.
  if (fine) {
    const hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--light-x', `${(e.clientX-r.left)/r.width*100}%`);
      hero.style.setProperty('--light-y', `${(e.clientY-r.top)/r.height*100}%`);
      hero.style.setProperty('--light-opacity', '.65');
      gs.to('.hero-image', { x: (e.clientX/r.width-.5)*9, duration: 1.4, ease: 'power2.out', overwrite: 'auto' });
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--light-opacity','0'); gs.to('.hero-image', { x: 0, duration: 1.2 }); });
  }

  gs.to('.hero-title-wrap', { yPercent: -16, opacity: .15, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: 1 } });
  gs.utils.toArray('.reveal').forEach(el => gs.to(el, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 87%', once: true } }));
  gs.utils.toArray('.archive-card').forEach((card, i) => gs.from(card, { y: 65, opacity: 0, duration: 1, delay: i*.1, ease: 'power3.out', scrollTrigger: { trigger: '.archive-grid', start: 'top 85%', once: true } }));
  gs.from('.step', { x: 55, opacity: 0, stagger: .13, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 80%', once: true } });
  gs.from('.event-panel', { scale: .9, opacity: 0, duration: 1.15, ease: 'power3.out', scrollTrigger: { trigger: '.event-panel', start: 'top 88%', once: true } });
  gs.to('.process-image-inner', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.process-layout', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  gs.to('.orbit-one', { rotation: 70, scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  gs.to('.orbit-two', { rotation: -90, scale: .8, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  gs.from('.manifesto h2', { y: 90, opacity: 0, duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: '.manifesto', start: 'top 70%', once: true } });
})();

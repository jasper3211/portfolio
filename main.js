// Engineering in Motion — interactions. No dependencies; everything degrades to a static page.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const nav = $('[data-nav]');
  const bar = $('.progress');
  const links = $$('.nav-links a');
  const ind = $('.nav-ind');
  const timeline = $('[data-timeline]');

  // Navbar shrink + scroll progress + timeline fill, batched into one rAF per scroll.
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      nav.classList.toggle('scrolled', y > 24);
      // Back in the hero: no section is current, so clear the indicator.
      if (y < innerHeight * 0.5) { links.forEach((l) => { l.classList.remove('active'); l.removeAttribute('aria-current'); }); moveInd(null); }
      if (!reduce && y < innerHeight * 1.2) document.documentElement.style.setProperty('--hy', `${(y * 0.18).toFixed(1)}px`);
      bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const t = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
        timeline.style.setProperty('--tl', t.toFixed(4));
      }
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active section: the lime indicator slides under the current nav link.
  const moveInd = (a) => {
    if (!ind) return;
    if (!a) { ind.style.setProperty('--o', 0); return; }
    ind.style.setProperty('--x', `${a.offsetLeft}px`);
    ind.style.setProperty('--w', `${a.offsetWidth}px`);
    ind.style.setProperty('--o', 1);
  };
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const a = links.find((l) => l.getAttribute('href') === `#${e.target.id}`);
      links.forEach((l) => { l.classList.toggle('active', l === a); l.toggleAttribute('aria-current', l === a); });
      moveInd(a);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));
  addEventListener('resize', () => moveInd($('.nav-links a.active')));

  // Scroll reveal + timeline dots.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); if (e.target.classList.contains('tl')) e.target.classList.add('active'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  // Siblings that reveal together get a short stagger (max 4 steps, ~80ms each).
  $$('.reveal').forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    const i = sibs.indexOf(el);
    if (i > 0) el.style.transitionDelay = `${Math.min(i, 4) * 80}ms`;
    if (reduce) el.classList.add('in', 'active'); else io.observe(el);
  });

  // Metric count-up, once, after the hero sequence.
  const countUp = (el) => {
    const end = Number(el.dataset.count);
    if (reduce || !end) return;
    const t0 = performance.now(), dur = 1100;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };
  // Count up once the hero entrance runs — after the intro hands over, if one is playing.
  const startCount = () => setTimeout(() => $$('[data-count]').forEach(countUp), reduce ? 0 : 1250);
  if (document.documentElement.classList.contains('intro-on')) addEventListener('intro:done', startCount, { once: true });
  else startCount();

  // Mobile menu.
  const btn = $('.menu-btn'), menu = $('#mobile-menu');
  const setMenu = (open) => { btn.setAttribute('aria-expanded', open); menu.hidden = !open; };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); } });

  // Certificate viewer: images open in a dialog, PDFs in a new tab.
  const dlg = $('.viewer'), img = $('.viewer img');
  $$('.award-prev[data-img]').forEach((b) => b.addEventListener('click', () => {
    img.src = b.dataset.img;
    img.alt = b.getAttribute('aria-label').replace(/^View /, '');
    dlg.showModal();
  }));
  $$('.award-prev[data-open]').forEach((b) => b.addEventListener('click', () => open(b.dataset.open, '_blank', 'noopener')));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  // Desktop-only cursor label over projects that link somewhere. The native cursor stays.
  const cur = $('.cursor');
  if (cur && matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) {
    const label = $('span', cur);
    addEventListener('pointermove', (e) => {
      cur.style.setProperty('--cx', `${e.clientX}px`);
      cur.style.setProperty('--cy', `${e.clientY}px`);
    }, { passive: true });
    $$('.proj').filter((p) => $('.proj-link', p)).forEach((p) => {
      p.addEventListener('pointerenter', () => { label.textContent = `${p.dataset.cursor || 'View project'} ↗`; cur.classList.add('on'); });
      p.addEventListener('pointerleave', () => cur.classList.remove('on'));
    });
  }
})();

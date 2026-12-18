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
      links.forEach((l) => { l.classList.toggle('active', l === a); if (l === a) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current'); });
      moveInd(a);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));
  addEventListener('resize', () => moveInd($('.nav-links a.active')));

  // Mobile menu.
  const btn = $('.menu-btn'), menu = $('#mobile-menu');
  const setMenu = (open) => { btn.setAttribute('aria-expanded', open); menu.hidden = !open; };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); } });

  matchMedia('(min-width: 1025px)').addEventListener('change', () => setMenu(false));
  $('.brand').addEventListener('click', () => setMenu(false));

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

// Reveal each project once, including projects inside the disclosure.
(() => {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.boundingClientRect.width) continue;
      entry.target.classList.add('in');
      const card = entry.target;
      if (card.matches('.proj') && !document.querySelector('.studio.paused')) {
        card.classList.add('arriving');
        setTimeout(() => card.classList.remove('arriving'), 900);
      }
      observer.unobserve(card);
    }
  });
  document.querySelectorAll('.proj, .reveal').forEach(el => observer.observe(el));
  const graph = document.querySelector('.branches');
  new IntersectionObserver(([entry]) => graph.classList.toggle('running', entry.isIntersecting)).observe(graph);
})();


// Quality in Motion — hero depth. Mouse parallax on decorative objects and a light tilt on the
// CI card; desktop pointers only, never with reduced motion. Ambient loops pause off-screen.
(() => {
  const hero = document.querySelector('.hero');
  const objs = document.querySelector('.hero-objects');
  const card = document.querySelector('.qa-card');
  if (!hero || !objs) return;

  new IntersectionObserver(([e]) => hero.classList.toggle('still', !e.isIntersecting)).observe(hero);

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduce) return;

  // One rAF per frame at most; only two custom properties change.
  let raf = 0, mx = 0, my = 0;
  const apply = () => { objs.style.setProperty('--mx', mx.toFixed(3)); objs.style.setProperty('--my', my.toFixed(3)); raf = 0; };
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width) * 2 - 1;
    my = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { mx = 0; my = 0; if (!raf) raf = requestAnimationFrame(apply); });

  if (!card) return;
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--tx', `${(((e.clientY - r.top) / r.height) - 0.5) * -4}deg`);
    card.style.setProperty('--ty', `${(((e.clientX - r.left) / r.width) - 0.5) * 5}deg`);
  }, { passive: true });
  card.addEventListener('pointerleave', () => { card.style.setProperty('--tx', '0deg'); card.style.setProperty('--ty', '0deg'); });
})();

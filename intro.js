// Quality in Motion — first-visit intro. The <head> script decides whether it runs (once per
// session, never with reduced motion) by adding .intro-on before first paint.
(() => {
  const root = document.documentElement;
  const intro = document.getElementById('intro');
  if (!intro || !root.classList.contains('intro-on')) return;

  const phone = matchMedia('(max-width: 760px)').matches;
  const RUN_MS = phone ? 3220 : 4480; // matches the --k timescale in intro.css
  const page = [...document.querySelectorAll('body > header, body > main, body > footer')];
  const skip = intro.querySelector('.intro-skip');
  let done = false;

  // .live keeps the overlay styled through its exit wipe, after .intro-on is removed.
  intro.classList.add('live');
  // The page behind is inert only while the intro plays; the skip button stays reachable.
  page.forEach((el) => el.setAttribute('inert', ''));
  try { sessionStorage.setItem('rjm-intro-seen', '1'); } catch (e) { /* private mode: intro just replays */ }

  const finish = (instant) => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    removeEventListener('keydown', onKey);
    page.forEach((el) => el.removeAttribute('inert'));
    root.classList.remove('intro-on'); // releases the paused hero entrance
    dispatchEvent(new Event('intro:done'));
    if (document.activeElement === skip) document.querySelector('.brand')?.focus({ preventScroll: true });
    if (instant) { intro.remove(); return; }
    intro.classList.add('out');
    // Only the overlay's own slide ends the intro (the scan line's fade also fires transitionend).
    intro.addEventListener('transitionend', (e) => { if (e.target === intro && e.propertyName === 'transform') intro.remove(); });
    setTimeout(() => intro.remove(), 1200);
  };
  const onKey = (e) => { if (e.key === 'Escape') finish(true); };

  const timer = setTimeout(() => finish(false), RUN_MS);
  skip.addEventListener('click', () => finish(true));
  addEventListener('keydown', onKey);
})();

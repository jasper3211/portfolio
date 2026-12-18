(() => {
  const stage = document.querySelector('.studio');
  const portrait = stage.querySelector('.portrait');
  const button = document.querySelector('#movement');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  function setMotion(enabled) {
    stage.classList.toggle('paused', !enabled);
    button.textContent = enabled ? 'Pause motion' : 'Play motion';
    if (!enabled) reset();
  }
  function reset() {
    portrait.style.removeProperty('--x');
    portrait.style.removeProperty('--y');
  }
  setMotion(!preference.matches);
  preference.addEventListener('change', () => setMotion(!preference.matches));
  button.onclick = () => setMotion(stage.classList.contains('paused'));
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || stage.classList.contains('paused')) return;
    portrait.style.setProperty('--x', (e.clientX / innerWidth - .5) * 30 + 'px');
    portrait.style.setProperty('--y', (e.clientY / innerHeight - .5) * 22 + 'px');
  });
  stage.addEventListener('pointerleave', reset);
  new IntersectionObserver(([entry]) => stage.classList.toggle('away', !entry.isIntersecting)).observe(stage);
})();

(() => {
  const hero = document.querySelector('[data-ta-hero]');
  if (!hero) return;
  const images = Array.from(hero.querySelectorAll('.ta-home-hero__image'));
  const count = hero.querySelector('[data-ta-count]');
  const pause = hero.querySelector('[data-ta-pause]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let paused = reducedMotion.matches;
  let timer;
  function show(next) {
    index = (next + images.length) % images.length;
    images.forEach((image, i) => image.classList.toggle('is-active', i === index));
    count.textContent = (index + 1) + ' / ' + images.length;
  }
  function schedule() {
    window.clearInterval(timer);
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    pause.setAttribute('aria-pressed', String(paused));
    if (!paused && !document.hidden && images.length > 1)
      timer = window.setInterval(() => show(index + 1), 6000);
  }
  hero.querySelector('[data-ta-prev]').addEventListener('click', () => { show(index - 1); schedule(); });
  hero.querySelector('[data-ta-next]').addEventListener('click', () => { show(index + 1); schedule(); });
  pause.addEventListener('click', () => { paused = !paused; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  show(0);
  schedule();
})();

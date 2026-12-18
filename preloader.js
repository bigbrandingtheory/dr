(() => {
  const root = document.documentElement;
  const startedAt = performance.now();

  root.classList.add('preloading');
  root.setAttribute('aria-busy', 'true');

  const finishLoading = () => {
    const minimumDuration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 850;
    const delay = Math.max(0, minimumDuration - (performance.now() - startedAt));

    window.setTimeout(() => {
      const preloader = document.querySelector('.preloader');
      root.classList.remove('preloading');
      root.removeAttribute('aria-busy');
      if (preloader) window.setTimeout(() => preloader.remove(), 600);
    }, delay);
  };

  if (document.readyState === 'complete') finishLoading();
  else window.addEventListener('load', finishLoading, { once: true });
})();

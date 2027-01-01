(() => {
  const section = document.querySelector('.services-section');
  const grid = section?.querySelector('.services-grid');
  const progressBar = section?.querySelector('.services-progress__bar');

  if (!grid || !progressBar) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const isMobile = matchMedia('(max-width: 1023px)');

  let rafId = null;
  let lastScrollLeft = 0;

  function updateProgress() {
    if (!isMobile.matches) {
      progressBar.style.width = '0%';
      return;
    }

    const maxScroll = grid.scrollWidth - grid.clientWidth;
    if (maxScroll <= 0) {
      progressBar.style.width = '100%';
      return;
    }

    const progress = Math.min(1, Math.max(0, grid.scrollLeft / maxScroll));
    progressBar.style.width = `${progress * 100}%`;
  }

  function onScroll() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      updateProgress();
      rafId = null;
    });
  }

  function handleResize() {
    if (!isMobile.matches) {
      progressBar.style.width = '0%';
      grid.removeEventListener('scroll', onScroll);
    } else {
      grid.addEventListener('scroll', onScroll, { passive: true });
    }
    updateProgress();
  }

  // Initial setup
  if (isMobile.matches) {
    grid.addEventListener('scroll', onScroll, { passive: true });
  }
  isMobile.addEventListener('change', handleResize);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      progressBar.style.transition = 'none';
    } else {
      progressBar.style.transition = '';
    }
  });

  // Initial progress
  updateProgress();

  // Cleanup on unload
  window.addEventListener('beforeunload', () => {
    grid.removeEventListener('scroll', onScroll);
    isMobile.removeEventListener('change', handleResize);
    reduced.removeEventListener('change', handleResize);
  });
})();
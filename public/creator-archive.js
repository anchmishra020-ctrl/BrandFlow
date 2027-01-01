(() => {
  const archive = document.querySelector('.creator-archive');
  const track = archive.querySelector('.archive-track');
  const stage = archive.querySelector('.archive-stage');
  const viewport = archive.querySelector('.archive-viewport');
  const ring = archive.querySelector('.archive-ring');
  const cards = [...ring.children];
  const progress = archive.querySelector('.archive-progress i');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 900px) and (min-height: 500px)');
  const gap = parseFloat(getComputedStyle(archive).getPropertyValue('--archive-gap'));
  const aspect = 4 / 5;
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  };

  let mode = '';
  let visible = false;
  let frame = 0;
  let focused = -1;
  let width = 0;
  let distance = 0;
  let travel = 0;
  let rise = 0;


  function rowPosition(progress) {
    if (focused < 0) return travel * progress;
    const offset = focused - (cards.length - 1) / 2;
    const centered = travel / 2 + offset * (width + gap);
    return Math.max(0, Math.min(travel, centered));
  }

  function render() {
    frame = 0;
    if (!mode || !visible) return;
    const p = clamp(-track.getBoundingClientRect().top / Math.max(1, distance));
    progress.style.transform = `scaleX(${p})`;

    if (mode === 'slider') {
      const rowProgress = clamp((p - .04) / .92);
      ring.style.transform = `translateX(${-rowPosition(rowProgress)}px)`;
      return;
    }

    const open = focused >= 0 ? 1 : Math.min(ease((p - .19) / .18), 1 - ease((p - .63) / .18));
    const spiral = 1 - open;
    const spin = p <= .19 ? 360 * ease(p / .19) : 360 * ease((p - .81) / .19);
    const radius = width * 1.22;
    const rowProgress = clamp((p - .37) / .26);
    const rowShift = travel / 2 - rowPosition(rowProgress);

    for (const [index, card] of cards.entries()) {
      const offset = index - (cards.length - 1) / 2;
      const angle = offset * 360 / cards.length;
      const radians = (angle + spin) * Math.PI / 180;
      const x = Math.sin(radians) * radius * spiral + (offset * (width + gap) + rowShift) * open;
      const y = rise * offset / Math.max(1, cards.length - 1) * spiral;
      const z = (Math.cos(radians) - 1) * radius * spiral;
      const yaw = (angle + spin % 360) * spiral;
      card.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${yaw}deg)`;
    }
  }

  function schedule() {
    if (!frame && mode && visible) frame = requestAnimationFrame(render);
  }

  function measure() {
    if (!mode) return;
    const available = viewport.clientWidth;
    const height = viewport.clientHeight;

    if (mode === 'spiral') {
      const fitWidth = (available - 24 - gap * (cards.length - 1)) / cards.length;
      width = Math.min(278, height * .71 * aspect, Math.max(161, fitWidth * 1.08));
      const rowWidth = width * cards.length + gap * (cards.length - 1);
      travel = Math.max(0, rowWidth - (available - 24));
      rise = Math.max(0, Math.min(height * .44, height - width / aspect - 36));
      distance = Math.round(stage.clientHeight * 2.9 + travel * 1.5);
      stage.style.setProperty('--archive-card-width', `${width}px`);
    } else {
      width = Math.min(380, available * .85, Math.max(132, (height - 44) * aspect));
      stage.style.setProperty('--archive-card-width', `${width}px`);
      travel = Math.max(0, ring.scrollWidth - available);
      distance = Math.round(travel * 1.15 + 72);
    }

    track.style.setProperty('--archive-scroll-distance', `${distance}px`);
    schedule();
  }

  function syncMode() {
    mode = reduce.matches || !cards.length ? '' : desktop.matches ? 'spiral' : cards.length > 1 ? 'slider' : '';
    archive.classList.toggle('archive-in-motion', Boolean(mode));
    archive.classList.toggle('archive-spiral', mode === 'spiral');
    archive.classList.toggle('archive-slider', mode === 'slider');
    ring.style.removeProperty('transform');
    for (const card of cards) card.style.removeProperty('transform');

    if (mode) measure();
    else {
      track.style.removeProperty('--archive-scroll-distance');
      stage.style.removeProperty('--archive-card-width');
    }
  }

  ring.addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return;
    focused = cards.indexOf(event.target.closest('.archive-card'));
    schedule();
  });
  ring.addEventListener('focusout', event => {
    if (ring.contains(event.relatedTarget)) return;
    focused = -1;
    schedule();
  });
  window.addEventListener('scroll', schedule, {passive:true});
  reduce.addEventListener('change', syncMode);
  desktop.addEventListener('change', syncMode);
  new ResizeObserver(measure).observe(viewport);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(stage);
  syncMode();
})();

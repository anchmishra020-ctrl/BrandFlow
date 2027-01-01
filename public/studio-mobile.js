(() => {
  const section = document.querySelector('.influence');
  const track = section.querySelector('.influence-track');
  const stage = track.querySelector('.influence-stage');
  const art = stage.querySelector('.influence-mobile-art');
  const word = art.querySelector('.influence-mobile-word span');
  const pieces = [...art.querySelector('.influence-mobile-mark').children];
  const caption = stage.querySelector('.influence-caption');
  const copy = caption.querySelector('p');
  const indicator = caption.querySelector('.influence-progress > span');
  const bar = caption.querySelector('.influence-bar i');
  const buttons = [...caption.querySelectorAll('[data-chapter]')];
  const descriptions = [...section.querySelectorAll('.influence-chapters p')];
  const phone = matchMedia('(max-width: 700px) and (prefers-reduced-motion: no-preference)');
  const offsets = [
    [-18, 25, -12], [-22, 6, -14], [0, -6, 13],
    [17, -18, -12], [-19, -10, 17], [-3, -22, 15],
    [15, 7, -13], [10, 16, 14], [-10, 27, -16]
  ];
  const spreads = [1, .72, 1.12, 0];
  const clamp = value => Math.max(0, Math.min(1, value));
  let frame = 0;
  let visible = false;
  let shown = -1;

  pieces.forEach((piece, index) => {
    piece.style.backgroundPosition = `${index % 3 * 50}% ${Math.floor(index / 3) * 50}%`;
  });

  function fitWord() {
    if (!phone.matches || !word.offsetWidth) return;
    const fill = shown === buttons.length - 1 ? .75 : .92;
    const width = art.clientWidth * fill / word.offsetWidth;
    word.style.setProperty('--studio-word-x', Math.min(2, width));
  }

  function draw() {
    frame = 0;
    if (!phone.matches || !visible) return;
    const distance = Math.max(1, track.clientHeight - stage.clientHeight);
    const progress = clamp(-track.getBoundingClientRect().top / distance);
    const position = progress * (buttons.length - 1);
    const step = Math.min(buttons.length - 2, Math.floor(position));
    const fraction = position - step;
    const ease = fraction * fraction * (3 - 2 * fraction);
    const spread = spreads[step] + (spreads[step + 1] - spreads[step]) * ease;
    const settle = step === buttons.length - 2 ? ease : 0;
    const chapter = Math.round(position);

    art.style.setProperty('--studio-settle', settle);
    bar.style.transform = `scaleX(${progress})`;
    pieces.forEach((piece, index) => {
      const [x, y, angle] = offsets[index];
      const turn = Math.cos(position * Math.PI + index * .85);
      piece.style.transform = `translate(${x * spread}%,${y * spread}%) rotate(${angle * spread * turn}deg) rotateY(${18 * spread * turn}deg)`;
    });

    if (chapter !== shown) {
      const name = buttons[chapter].textContent;
      word.textContent = name.toUpperCase();
      copy.textContent = descriptions[chapter].textContent;
      indicator.textContent = `${chapter + 1} of ${buttons.length}: ${name}`;
      buttons.forEach((button, index) => {
        if (index === chapter) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
      });
      shown = chapter;
      fitWord();
    }
  }

  function schedule() {
    if (!frame && visible && phone.matches) frame = requestAnimationFrame(draw);
  }

  function fit() {
    if (!phone.matches) return;
    const reserved = stage.clientHeight - caption.offsetTop + 12;
    stage.style.setProperty('--studio-caption-space', `${reserved}px`);
    fitWord();
    schedule();
  }

  function sync() {
    section.classList.toggle('has-mobile-sculpture', phone.matches);
    shown = -1;
    fit();
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => {
    if (!phone.matches) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.clientHeight - stage.clientHeight;
    window.scrollTo({top:start + distance * index / (buttons.length - 1), behavior:'smooth'});
  }));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(stage);
  new ResizeObserver(fit).observe(caption);
  new ResizeObserver(fit).observe(stage);
  window.addEventListener('scroll', schedule, {passive:true});
  phone.addEventListener('change', sync);
  document.fonts.ready.then(fitWord);
  sync();
})();

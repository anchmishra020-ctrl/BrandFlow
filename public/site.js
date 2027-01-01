const menu=document.querySelector('.menu');
const panel=document.querySelector('#menu-panel');
menu.onclick=()=>{
 panel.showModal();
 menu.setAttribute('aria-expanded','true');
};
panel.querySelector('button').onclick=()=>panel.close();
panel.onclose=()=>{
 menu.setAttribute('aria-expanded','false');
 if(menu.offsetWidth)menu.focus();
};
matchMedia('(min-width:768px)').addEventListener('change',event=>{
 if(event.matches && panel.open)panel.close();
});

// One decorative layer per page, shared by all scrolling sections.
function setupScrollGlitter() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const glitterPositions = [
    [4,20], [8,41], [5,65], [11,85], [15,28], [17,53], [20,72], [24,90],
    [27,18], [29,38], [31,65], [33,81], [38,13], [41,71], [44,87], [47,24],
    [52,66], [55,92], [58,17], [62,48], [65,79], [69,24], [71,70], [75,88],
    [77,36], [80,59], [83,20], [85,81], [89,43], [92,66], [95,24], [96,85]
  ];
  let layer;
  let fadeTimer;

  function hideGlitter() {
    clearTimeout(fadeTimer);
    if (layer?.classList.contains('is-glittering')) layer.classList.remove('is-glittering');
  }

  function showGlitter() {
    if (reduced.matches) return;
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'site-glitter';
      layer.setAttribute('aria-hidden','true');
      for (const [x,y] of glitterPositions) {
        const spark = document.createElement('span');
        spark.style.left = x + '%';
        spark.style.top = y + '%';
        layer.append(spark);
      }
      document.body.append(layer);
    }
    if (!layer.classList.contains('is-glittering')) layer.classList.add('is-glittering');
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(hideGlitter,220);
  }

  reduced.addEventListener('change',hideGlitter);
  document.addEventListener('visibilitychange',hideGlitter);
  return {showGlitter,hideGlitter};
}

const buddy = document.querySelector('.scroll-buddy');
if (buddy) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let winkTimer;
  buddy.disabled = false;
  buddy.addEventListener('click', () => {
    buddy.classList.add('is-winking');
    clearTimeout(winkTimer);
    winkTimer = setTimeout(() => buddy.classList.remove('is-winking'), 800);
  });

  // On narrow pages, give links and form controls priority in the left margin.
  const narrow = matchMedia('(max-width: 1100px)');
  function checkTapArea() {
    if (!narrow.matches) {
      buddy.classList.remove('over-control');
      return;
    }
    const rect = buddy.getBoundingClientRect();
    const controls = 'a,button,input,select,textarea,summary,video,[role="button"]';
    const overlaps = [rect.width / 2, rect.width - 2].some(x =>
      [8,22,36].some(y => document.elementsFromPoint(rect.left + x, rect.top + y)
        .some(node => node !== buddy && node.matches(controls)))
    );
    buddy.classList.toggle('over-control', overlaps);
  }
  let settleTimer;
  function checkAfterScroll() {
    if (!narrow.matches) return;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(checkTapArea, 85);
  }
  if ('onscrollend' in document) document.addEventListener('scrollend', checkTapArea);
  else window.addEventListener('scroll', checkAfterScroll, {passive:true});
  narrow.addEventListener('change', checkTapArea);
  window.addEventListener('resize', checkAfterScroll);
  requestAnimationFrame(checkTapArea);

  // Browsers without native scroll timelines only need updates while moving.
  if (!CSS.supports('animation-timeline: scroll(root)')) {
    let frame = 0;
    function positionBuddy() {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      buddy.style.transform = reduced.matches ? '' : `translateY(calc(var(--flight) * ${progress}))`;
    }
    function scheduleBuddy() {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(positionBuddy);
    }
    reduced.addEventListener('change', positionBuddy);
    window.addEventListener('scroll', scheduleBuddy, {passive:true});
    window.addEventListener('resize', scheduleBuddy);
    new ResizeObserver(scheduleBuddy).observe(document.body);
    scheduleBuddy();
  }
}

const scrollGuide = document.querySelector('[data-scroll-guide]');
if (scrollGuide) {
  const {showGlitter,hideGlitter} = setupScrollGlitter();
  let lastY = window.scrollY;
  let travel = 0;

  window.addEventListener('scroll', () => {
    const y = Math.max(0, window.scrollY);
    const delta = y - lastY;
    lastY = y;
    if (delta < 0 && y > 0) showGlitter();
    else if (delta > 0 || y === 0) hideGlitter();
    if (y < Math.min(360, window.innerHeight * .55)) {
      travel = 0;
      if (!scrollGuide.hidden) scrollGuide.hidden = true;
      return;
    }
    if (!delta) return;
    travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
    if (travel < -18 && scrollGuide.hidden) scrollGuide.hidden = false;
    if (travel > 18 && !scrollGuide.hidden && document.activeElement !== scrollGuide) scrollGuide.hidden = true;

  }, {passive:true});


  function returnToTop(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    travel = 0;
    if (event.detail === 0) document.querySelector('.header-inner .brand')?.focus({preventScroll:true});
    scrollGuide.hidden = true;
    window.scrollTo({top:0,behavior:'instant'});
  }

  scrollGuide.addEventListener('click', returnToTop);
  document.querySelector('[data-back-to-top]')?.addEventListener('click', returnToTop);
}

const dialog=document.querySelector('#theatre');
const video=dialog.querySelector('video');
let opener;
document.querySelectorAll('[data-film]').forEach(a=>a.onclick=e=>{
 e.preventDefault();opener=a;
 dialog.querySelector('#film-title').textContent=a.dataset.title || 'KoPartner / Campaign film';
 dialog.showModal();dialog.querySelector('p').textContent='';
 video.src=a.href;video.currentTime=Number(a.dataset.start || 0);video.muted=true;video.play().catch(()=>{});
});
video.onerror=()=>{if(dialog.open)dialog.querySelector('p').textContent='The film could not load. Close the player and try again.'};
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.onclose=()=>{video.pause();video.removeAttribute('src');video.load();opener?.focus()};
const form=document.querySelector('form');
if(form)form.onsubmit=async e=>{
 e.preventDefault();
 const button=form.querySelector('button'),status=document.querySelector('#status');
 button.disabled=true;status.textContent='Sending your enquiry…';
 try{
 const result=await fetch(form.action,{method:'POST',body:new URLSearchParams(new FormData(form)),headers:{Accept:'application/json'}});
 const data=await result.json();status.textContent=data.message;
 if(result.ok)form.reset();
 }catch{status.textContent='Your enquiry could not be sent. Please try again.'}
 finally{button.disabled=false}
};

for(const gallery of document.querySelectorAll('.scene-track')){
 const controls=gallery.closest('section').querySelector('.gallery-controls');
 const [previous,next]=controls.querySelectorAll('button');
 function updateControls(){
   const end=gallery.scrollWidth-gallery.clientWidth;
   controls.hidden=end<2;
   previous.disabled=gallery.scrollLeft<2;
   next.disabled=gallery.scrollLeft>=end-2;
 }
 controls.onclick=event=>{
   const button=event.target.closest('button');
   if(!button)return;
   const slides=gallery.children;
   const distance=slides[1].offsetLeft-slides[0].offsetLeft;
   gallery.scrollBy({left:Number(button.dataset.step)*distance,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 gallery.addEventListener('scroll',updateControls,{passive:true});
 new ResizeObserver(updateControls).observe(gallery);
 updateControls();
}

const motion = document.querySelector('[data-motion]');
if (motion) {
  const hero = motion.closest('.hero');
  const artwork = motion.querySelector('.motion-art');
  const preview = motion.querySelector('video');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
  const webm = !!preview.canPlayType('video/webm; codecs="vp9"');
  let visible = false;
  let paused = false;
  let usable = false;
  let frame = 0;
  let mouse;

  function syncArtworkControl() {
    if (reduced.matches || !usable) {
      artwork.removeAttribute('tabindex');
      artwork.removeAttribute('role');
      artwork.removeAttribute('aria-label');
      return;
    }
    artwork.tabIndex = 0;
    artwork.setAttribute('role', 'button');
    artwork.setAttribute('aria-label', paused ? 'Resume hero artwork animation' : 'Pause hero artwork animation');
  }

  function syncPlayback() {
    if (!visible || paused || reduced.matches || document.hidden) {
      preview.pause();
      return;
    }
    if (!preview.src) {
      preview.defaultMuted = true;
      preview.muted = true;
      preview.preload = 'auto';
      preview.loop = webm;
      const compact = navigator.connection?.saveData || (artwork.clientWidth <= 640 && artwork.clientWidth * window.devicePixelRatio <= 1280);
      const loopSource = compact ? preview.dataset.compact : preview.dataset.src;
      preview.src = webm ? loopSource : preview.dataset.fallback;
    }
    if (preview.readyState < 1) return;
    if (!webm && (preview.currentTime < 4.45 || preview.ended)) preview.currentTime = 4.45;
    preview.play().catch(() => {
      motion.classList.remove('is-playing');
      usable = false;
      syncArtworkControl();
    });
  }

  function toggleArtwork() {
    if (!usable || reduced.matches) return;
    paused = !paused;
    syncArtworkControl();
    syncPlayback();
  }

  function resetPointer() {
    cancelAnimationFrame(frame);
    frame = 0;
    mouse = undefined;
    for (const property of ['--scene-x','--scene-y','--scene-pitch','--scene-yaw']) artwork.style.removeProperty(property);
  }

  preview.addEventListener('loadedmetadata', syncPlayback);
  preview.addEventListener('playing', () => {
    usable = true;
    motion.classList.add('is-playing');
    syncArtworkControl();
  });
  preview.addEventListener('timeupdate', () => {
    if (!webm && !preview.paused && preview.currentTime >= preview.duration - .18) preview.currentTime = 4.45;
  });
  preview.addEventListener('ended', syncPlayback);
  preview.addEventListener('error', () => {
    motion.classList.remove('is-playing');
    usable = false;
    syncArtworkControl();
  });

  artwork.addEventListener('click', toggleArtwork);
  artwork.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggleArtwork();
  });
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !pointer.matches || reduced.matches) return;
    mouse = {x:event.clientX,y:event.clientY};
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const x = (mouse.x - rect.left) / rect.width - .5;
      const y = (mouse.y - rect.top) / rect.height - .5;
      artwork.style.setProperty('--scene-x', x * 34 + 'px');
      artwork.style.setProperty('--scene-y', y * 22 + 'px');
      artwork.style.setProperty('--scene-pitch', -y * 9 + 'deg');
      artwork.style.setProperty('--scene-yaw', x * 11 + 'deg');
    });
  }, {passive:true});
  hero.addEventListener('pointerleave', resetPointer);
  pointer.addEventListener('change', resetPointer);
  reduced.addEventListener('change', () => {
    resetPointer();
    syncArtworkControl();
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .15;
    if (!visible) resetPointer();
    syncPlayback();
  }, {threshold:.15}).observe(motion);
}


const localScripts = new Map();
function loadScript(src) {
  if (!localScripts.has(src)) {
    localScripts.set(src, new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    }));
  }
  return localScripts.get(src);
}

const influence = document.querySelector('.influence');
if (influence) {
  const canAnimate = matchMedia('(min-width: 701px) and (prefers-reduced-motion: no-preference)');
  const phone = matchMedia('(max-width: 700px) and (prefers-reduced-motion: no-preference)');
  let loading = false;
  const loadPhoneScene = () => {
    if (phone.matches) {
      loadScript('/studio-mobile.js?v=2').catch(() => {
        // The still and chapter copy remain available.
      });
    }
  };
  phone.addEventListener('change', loadPhoneScene);
  loadPhoneScene();

  const loadScene = async () => {
    if (loading || !canAnimate.matches) return;
    loading = true;
    observer.disconnect();
    try {
      await Promise.all(['/studio-three.js', '/studio-gsap.js'].map(loadScript));
      await loadScript('/studio-scene.js?v=5');
    } catch {
      // The server-rendered chapters remain available.
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) loadScene();
  }, { rootMargin: '50% 0px' });
  observer.observe(influence);
  canAnimate.addEventListener('change', () => {
    if (!loading && canAnimate.matches) {
      observer.unobserve(influence);
      observer.observe(influence);
    }
  });
}


const archive = document.querySelector('.creator-archive');
if (archive) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    loadScript('/creator-archive.js?v=10').catch(() => {
      // The server-rendered creator links remain available.
    });
  }, {rootMargin:'45% 0px'});
  observer.observe(archive);
}

if (document.querySelector('[data-screening]')) {
  loadScript('/campaign-screening.js?v=5').catch(() => {
    // The filmstrip links still open the original campaign files.
  });
}

const homeServices = document.querySelector('[data-home-services]');
if (homeServices) {
  const grid = homeServices.querySelector('.home-services-grid');
  const bar = homeServices.querySelector('.home-services-progress');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');

  function updateServicesProgress() {
    const total = grid.scrollWidth;
    bar.style.setProperty('--services-visible', (grid.clientWidth / total * 100) + '%');
    bar.style.setProperty('--services-position', (grid.scrollLeft / total * bar.clientWidth) + 'px');
  }
  grid.addEventListener('scroll',updateServicesProgress,{passive:true});
  new ResizeObserver(updateServicesProgress).observe(grid);
  updateServicesProgress();

  for (const preview of homeServices.querySelectorAll('.home-service-preview')) {
    const link = preview.closest('.home-service-summary');
    function stopPreview() {
      preview.pause();
      link.classList.remove('has-preview');
    }
    link.addEventListener('pointerenter',event=>{
      if (event.pointerType !== 'mouse' || reduced.matches || !hover.matches) return;
      if (!preview.src) preview.src = preview.dataset.src;
      preview.play().catch(stopPreview);
    });
    preview.addEventListener('playing',()=>{
      if (link.matches(':hover') && !document.hidden && !reduced.matches) link.classList.add('has-preview');
      else stopPreview();
    });
    link.addEventListener('pointerleave',stopPreview);
    hover.addEventListener('change',stopPreview);
    reduced.addEventListener('change',stopPreview);
    document.addEventListener('visibilitychange',stopPreview);
    new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stopPreview();}).observe(link);
  }
}

const footer = document.querySelector('[data-site-footer]');
if (footer) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover:hover) and (pointer:fine)');
  const primary = footer.querySelector('.footer-cta-primary');
  const character = footer.querySelector('[data-site-character]');

  const driftLimit = (value, min, max) => Math.max(min, Math.min(max, value));
  let characterVisible = false;
  let greeted = false;
  let characterFrame = 0;
  let lastFrameTime = 0;
  let lastScroll = window.scrollY;
  let scrollLift = 0;
  let pointerX = 0;
  let pointerY = 0;
  let characterX = 0;
  let characterY = 0;
  let characterTilt = 0;

  function drawCharacter(time) {
    characterFrame = 0;
    if (!characterVisible || reduced.matches) {
      lastFrameTime = 0;
      return;
    }
    const elapsed = lastFrameTime ? Math.min(48, time - lastFrameTime) : 16;
    lastFrameTime = time;
    const ease = 1 - Math.exp(-elapsed / 90);
    scrollLift *= Math.exp(-elapsed / 160);
    const targetY = driftLimit(pointerY + scrollLift, -19, 11);
    const tilt = driftLimit(pointerX * .65 - scrollLift * .55, -12, 12);
    characterX += (pointerX - characterX) * ease;
    characterY += (targetY - characterY) * ease;
    characterTilt += (tilt - characterTilt) * ease;
    character.style.setProperty('--character-x', `${characterX.toFixed(2)}px`);
    character.style.setProperty('--character-y', `${characterY.toFixed(2)}px`);
    character.style.setProperty('--character-tilt', `${characterTilt.toFixed(2)}deg`);
    if (Math.abs(scrollLift) + Math.abs(pointerX - characterX) + Math.abs(targetY - characterY) + Math.abs(tilt - characterTilt) > .15) {
      scheduleCharacter();
    } else {
      lastFrameTime = 0;
    }
  }

  function scheduleCharacter() {
    if (!characterFrame && characterVisible && !reduced.matches) {
      characterFrame = requestAnimationFrame(drawCharacter);
    }
  }

  function resetCharacterPointer() {
    pointerX = 0;
    pointerY = 0;
    scheduleCharacter();
  }

  new IntersectionObserver(([entry]) => {
    characterVisible = entry.isIntersecting;
    if (characterVisible && !greeted && !reduced.matches) {
      greeted = true;
      character.classList.add('is-greeting');
    }
    if (characterVisible) scheduleCharacter();
  }).observe(character);

  window.addEventListener('pointermove',event=>{
    if (event.pointerType !== 'mouse' || !pointer.matches || !characterVisible || reduced.matches) return;
    const bounds = character.getBoundingClientRect();
    pointerX = driftLimit((event.clientX - bounds.left - bounds.width / 2) * .023, -12, 4);
    pointerY = driftLimit((event.clientY - bounds.top - bounds.height / 2) * .023, -10, 5);
    scheduleCharacter();
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',resetCharacterPointer);
  window.addEventListener('blur',resetCharacterPointer);
  pointer.addEventListener('change',resetCharacterPointer);
  window.addEventListener('scroll',()=>{
    const current = window.scrollY;
    if (characterVisible && !reduced.matches) {
      scrollLift = driftLimit(scrollLift - (current - lastScroll) * .32, -16, 14);
      scheduleCharacter();
    }
    lastScroll = current;
  },{passive:true});
  reduced.addEventListener('change',()=>{
    scrollLift = characterX = characterY = characterTilt = 0;
    for (const property of ['--character-x','--character-y','--character-tilt']) character.style.removeProperty(property);
    resetCharacterPointer();
  });
  character.addEventListener('click',()=>{
    if (character.classList.contains('is-bursting')) return;
    character.classList.remove('is-greeting');
    character.classList.add('is-bursting');
    window.setTimeout(()=>character.classList.remove('is-bursting'),850);
  });
  character.disabled = false;

  function resetMagnet() {
    primary.style.removeProperty('--footer-mx');
    primary.style.removeProperty('--footer-my');
  }
  primary.addEventListener('pointermove',event=>{
    if (event.pointerType !== 'mouse' || !pointer.matches || reduced.matches) return;
    const rect = primary.getBoundingClientRect();
    primary.style.setProperty('--footer-mx', ((event.clientX - rect.left) / rect.width - .5) * 10 + 'px');
    primary.style.setProperty('--footer-my', ((event.clientY - rect.top) / rect.height - .5) * 8 + 'px');
  },{passive:true});
  primary.addEventListener('pointerleave',resetMagnet);
  reduced.addEventListener('change',resetMagnet);
  pointer.addEventListener('change',resetMagnet);


}

// Replay the entrance only after a block has left the viewport completely.
// Observe resting positions so the animation cannot trigger itself at the edge.
function setupSectionReveals() {
  if (!window.IntersectionObserver || !Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const groups = new Map();
  const playing = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const group = groups.get(entry.target);
      const bounds = entry.boundingClientRect;
      if (!entry.isIntersecting) {
        group.edge = bounds.bottom <= 0 ? 'top' : 'bottom';
        continue;
      }
      const edge = group.edge;
      group.edge = null;
      if (!edge || reduced.matches || document.hidden) continue;
      const fromTop = edge === 'top';
      const visibleHeight = entry.intersectionRect.height;
      if (visibleHeight > innerHeight * .6 || entry.target.matches(':focus-within')) continue;
      const distance = Math.min(innerHeight * .06, group.cards ? 50 : 32);
      group.items.forEach((item,index) => {
        playing.get(item)?.cancel();
        const delay = Math.min(4,index) * (group.cards ? 80 : 55);
        const animation = item.animate([
          {opacity:.12,translate:'0 ' + (fromTop ? -distance : distance) + 'px'},
          {opacity:1,translate:'0 0'}
        ],{
          duration:group.cards ? 660 : 540,
          delay,fill:'backwards',easing:'cubic-bezier(.2,.75,.28,1)'
        });
        playing.set(item,animation);
        const cleanup = () => {
          if (playing.get(item) === animation) playing.delete(item);
        };
        animation.onfinish = animation.oncancel = cleanup;
      });
    }
  });

  function watch(target, items, cards = false) {
    if (!items.length) return;
    groups.set(target,{items,cards,edge:null});
    observer.observe(target);
  }

  for (const target of document.querySelectorAll(
    '.hero, .influence-intro, .home-services-intro, .service-header, .contact-layout>div, .inner>.reading, .site-footer-top'
  )) {
    const items = target.matches('.site-footer-top')
      ? [...target.querySelectorAll('[data-footer-reveal]')]
      : target.matches('.hero') ? [...target.querySelectorAll('.hero-copy>*,.hero-media')] : [...target.children];
    watch(target, items);
  }
  for (const target of document.querySelectorAll(
    '.section>.label, .section>h2, .section>.lead, .inner>h1, .inner>.lead, .inner>.frame, .discovery'
  )) watch(target,[target]);

  for (const grid of document.querySelectorAll('.home-services-grid, .services-grid, .process, .scene-track')) {
    watch(grid,[...grid.children],true);
  }

  function cancelMotion() {
    for (const animation of playing.values()) animation.cancel();
    playing.clear();
  }
  reduced.addEventListener('change',cancelMotion);
  document.addEventListener('focusin',event=>{
    for (const [item,animation] of playing) {
      if (item.contains(event.target)) animation.cancel();
    }
  });
}
setupSectionReveals();

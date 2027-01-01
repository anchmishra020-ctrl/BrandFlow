(() => {
  const screening = document.querySelector('[data-screening]');
  const video = screening.querySelector('video');
  const screen = screening.querySelector('.campaign-screen');
  const landing = screening.querySelector('.campaign-landing');
  const still = screening.querySelector('.campaign-still');
  const controls = screening.querySelector('.campaign-controls');
  const playButton = controls.querySelector('[data-film-play]');
  const soundButton = controls.querySelector('[data-film-sound]');
  const picks = [...screening.querySelectorAll('.campaign-pick')];
  const strip = screening.querySelector('.campaign-strip');
  const progress = screening.querySelector('.campaign-progress i');
  const title = screening.querySelector('[data-film-title]');
  const count = screening.querySelector('[data-film-count]');
  const duration = screening.querySelector('[data-film-length]');
  const status = screening.querySelector('.campaign-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1024px) and (hover:hover) and (pointer:fine)');
  let selected = picks[0];
  let visible = false;
  let userPaused = false;
  let ignorePause = false;
  let effectsStarted = false;
  let switchMotion;
  let lenis;
  let landed = false;
  let landingMotion;
  let playRequested = false;
  const animationReady = loadScript('/studio-gsap.js').catch(() => null);
  controls.hidden = false;

  function updateControls() {
    playButton.textContent = video.ended ? 'Replay' : video.paused ? 'Play' : 'Pause';
    soundButton.textContent = video.muted ? 'Unmute' : 'Mute';
  }

  function showProgress() {
    const ratio = video.duration > 0 ? Math.min(1, video.currentTime / video.duration) : 0;
    progress.style.transform = `scaleX(${ratio})`;

  }

  function prepare() {
    if (video.src) return;
    video.preload = 'metadata';
    video.src = selected.href;
  }

  function pause() {
    if (!video.paused) {
      ignorePause = true;
      video.pause();
    }
  }

  function syncPlayback() {
    if (!visible || !landed || document.hidden) {
      pause();
      return;
    }
    prepare();
    if (playRequested || (!reduced.matches && !userPaused && !video.ended)) {
      playRequested = false;
      video.play().catch(updateControls);
    }
  }

  function finishLanding() {
    landingMotion = undefined;
    landed = true;
    syncPlayback();
  }

  function resetLanding() {
    landingMotion?.revert();
    landingMotion = undefined;
    landed = false;
    playRequested = false;
  }

  async function enterScreen() {
    prepare();
    if (reduced.matches) return finishLanding();
    await animationReady;
    if (!visible || landed || landingMotion) return;
    if (!window.gsap || reduced.matches) return finishLanding();
    const drop = Math.min(window.innerHeight * .48, screen.clientHeight * .8);
    landingMotion = gsap.timeline({onComplete:finishLanding})
      .fromTo(landing, {y:-drop,rotation:-13,scale:.9,opacity:0,transformOrigin:'50% 75%'},
        {y:0,rotation:3,scale:1,opacity:1,duration:.68,ease:'power3.out'})
      .to(landing,{rotation:0,duration:.34,ease:'power2.inOut',clearProps:'transform,transformOrigin,opacity'});
    if (still.offsetWidth) {
      landingMotion.fromTo(still.querySelector('img'),{yPercent:-18,rotation:7,opacity:0},
        {yPercent:0,rotation:0,opacity:1,duration:.65,ease:'power3.out',clearProps:'transform,opacity'},.16);
    }
  }

  function requestPlayback() {
    playRequested = true;
    userPaused = false;
    if (!visible) screen.scrollIntoView({block:'center',behavior:reduced.matches ? 'instant' : 'smooth'});
    else syncPlayback();
  }

  playButton.addEventListener('click', () => {
    if (video.paused) requestPlayback();
    else {
      userPaused = true;
      video.pause();
    }
  });
  soundButton.addEventListener('click', () => {
    video.muted = !video.muted;
    updateControls();
  });

  function selectFilm(pick) {
    pause();
    selected.removeAttribute('aria-current');
    selected = pick;
    selected.setAttribute('aria-current','true');
    count.textContent = [picks.indexOf(pick) + 1, picks.length].map(n=>String(n).padStart(2,'0')).join(' / ');
    title.textContent = pick.dataset.title;
    duration.textContent = pick.dataset.length;
    status.hidden = true;
    video.setAttribute('aria-label', pick.dataset.title);
    video.poster = pick.dataset.poster;
    video.src = pick.href;
    video.load();
    updateControls();
    progress.style.transform = 'scaleX(0)';
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({left:pick.offsetLeft - picks[0].offsetLeft,behavior:reduced.matches ? 'instant' : 'smooth'});
    }
    if (!reduced.matches && window.gsap) {
      switchMotion?.revert();
      switchMotion = gsap.timeline({defaults:{ease:'power3.out'}})
        .fromTo(video, {clipPath:'inset(0 0 14% 0)',opacity:.6},
          {clipPath:'inset(0 0 0% 0)',opacity:1,duration:.48,clearProps:'clipPath,opacity'},0)
        .fromTo([title,duration],{y:9,opacity:.2},{y:0,opacity:1,duration:.34,stagger:.045,clearProps:'transform,opacity'},0)
        .fromTo(pick.querySelector('img'),{scale:.94},{scale:1,duration:.35,clearProps:'transform'},0);
    }
    syncPlayback();
  }

  picks.forEach(pick => pick.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (pick === selected && video.error) return;
    event.preventDefault();
    if (pick !== selected) {
      userPaused = false;
      selectFilm(pick);
      if (!visible) requestPlayback();
    } else requestPlayback();
  }));

  video.addEventListener('ended', () => {
    updateControls();
    const next = picks[picks.indexOf(selected) + 1];
    if (next && visible && !document.hidden && !reduced.matches && !userPaused) selectFilm(next);
  });
  video.addEventListener('timeupdate', showProgress);
  video.addEventListener('durationchange', showProgress);
  video.addEventListener('play', () => {
    updateControls();
    userPaused = false;
    if (!visible || !landed || document.hidden) pause();
  });
  video.addEventListener('pause', () => {
    updateControls();
    if (ignorePause) { ignorePause = false; return; }
    if (visible && !document.hidden && !video.ended) userPaused = true;
  });
  video.addEventListener('error', () => {
    status.textContent = 'This film could not load. Use its filmstrip link to try the original video.';
    status.hidden = false;
  });
  video.addEventListener('loadeddata', () => {
    status.hidden = true;
  });
  document.addEventListener('visibilitychange', syncPlayback);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      pause();
      resetLanding();
      landed = visible;
      switchMotion?.revert();
      switchMotion = undefined;
    }
    syncEffects();
    syncPlayback();
  });
  new IntersectionObserver(([entry]) => {
    const inView = entry.isIntersecting && entry.intersectionRatio >= .25;
    if (visible === inView) return;
    visible = inView;
    if (visible) enterScreen();
    else {
      pause();
      resetLanding();
    }
  },{rootMargin:'-8% 0px',threshold:.25}).observe(screen);

  function syncEffects() {
    if (reduced.matches || !desktop.matches) {
      lenis?.destroy();
      lenis = undefined;
    } else if (window.Lenis && !lenis) {
      lenis = new Lenis({
        autoRaf:true,
        syncTouch:false,
        lerp:.12,
        virtualScroll:({event}) => !document.querySelector('dialog[open]') && screening.contains(event.target) && !strip.contains(event.target)
      });
    }
  }
  desktop.addEventListener('change', syncEffects);

  function animateScreening() {
    const stage = screening.querySelector('.campaign-stage');
    const word = screening.querySelector('.campaign-word');
    const copy = screening.querySelector('.campaign-copy');
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const settings = {start:'top 94%',once:true};
      const intro = gsap.timeline({
        defaults:{duration:.65,ease:'power3.out'},
        scrollTrigger:{...settings,trigger:stage}
      });
      const heading = screening.querySelector('.campaign-heading');
      if (heading) intro.from(heading,{opacity:0,y:16,clearProps:'opacity,transform'},0);
      intro.from(word,{y:28,opacity:0,clearProps:'opacity,transform'},.06);
      // On a phone the strip enters a separate viewport after the film.
      const stripTimeline = gsap.timeline({
        defaults:{ease:'power3.out'},
        scrollTrigger:{...settings,trigger:screening.querySelector('.campaign-edit')}
      });
      stripTimeline.from(screening.querySelector('.campaign-format'),{y:10,opacity:0,duration:.38,clearProps:'opacity,transform'})
        .from(screening.querySelector('.campaign-title'),{y:12,opacity:0,duration:.42,clearProps:'opacity,transform'},.07)
        .from(picks,{y:20,opacity:0,duration:.48,stagger:.14,clearProps:'opacity,transform'},.19);
      gsap.from(copy.children,{y:18,opacity:0,stagger:.09,duration:.5,ease:'power2.out',clearProps:'opacity,transform',
        scrollTrigger:{...settings,trigger:copy}});
    });
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(still,{y:18},{y:-18,ease:'none',scrollTrigger:{trigger:screening,start:'top bottom',end:'bottom top',scrub:1}});
    });
  }

  const effectsObserver = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting || effectsStarted) return;
    effectsStarted = true;
    effectsObserver.disconnect();
    const tasks = [
      animationReady.then(() => loadScript('/archive-scroll-trigger.js')).then(() => {
        gsap.registerPlugin(ScrollTrigger);
        animateScreening();
      })
    ];
    if (desktop.matches) tasks.push(loadScript('/campaign-lenis.js').then(syncEffects));
    await Promise.allSettled(tasks);
  },{rootMargin:'45% 0px'});
  effectsObserver.observe(screening);
})();

const films = [
  { stem:'kopartner-alyx', title:'KoPartner with Azmat Ali', length:'0:37' },
  { stem:'kopartner', title:'Everyday moments', length:'0:59' },
  { stem:'kopartner-boyfriend', title:'Rental boyfriend in Mumbai', length:'0:48' },
  { stem:'kopartner-girlfriend', title:'Rental girlfriend', length:'0:48' }
];

export function campaignScreening({home = false} = {}) {
  const [lead] = films;
  return `<section class="section campaign-screening" aria-labelledby="screening-heading" data-screening>
    ${home ? `<div class="campaign-heading">
      <div class="label"><i></i>Selected work</div>
      <div class="row"><h2 id="screening-heading">Made to be <i>noticed.</i></h2><a href="/work" class="under">All work <span aria-hidden="true">↗</span></a></div>
    </div>` : ''}
    <div class="campaign-stage">
      <${home ? 'h3' : 'h2'} class="campaign-word" ${home ? '' : 'id="screening-heading"'}><span class="campaign-logo" aria-hidden="true"><img src="/assets/kopartner-logo-reference.png" alt=""></span><span class="campaign-name">KoPartner</span></${home ? 'h3' : 'h2'}>
      <div class="campaign-screen">
        <div class="campaign-landing">
          <video aria-label="${lead.title}" poster="/assets/${lead.stem}-poster.webp" width="720" height="1280" muted playsinline preload="none" disablepictureinpicture></video>
        </div>
        <noscript><a class="under" href="/assets/${lead.stem}.mp4">Watch ${lead.title}</a></noscript>
        <p class="campaign-status" role="status" hidden></p>
      </div>
      <figure class="campaign-still"><img src="/assets/kopartner-night-frame.png" loading="lazy" width="533" height="852" alt="Two KoPartner creators beside a car at night"></figure>
      <div class="campaign-edit">
        <p class="campaign-format">Creator-led campaign <span data-film-count>01 / ${String(films.length).padStart(2,'0')}</span></p>
        <p class="campaign-title" aria-live="polite" aria-atomic="true"><span data-film-title>${lead.title}</span><span data-film-length>${lead.length}</span></p>
        <div class="campaign-progress" aria-hidden="true"><i></i></div>
        <div class="campaign-controls" hidden>
          <button type="button" data-film-play>Play</button>
          <button type="button" data-film-sound>Unmute</button>
        </div>
        <div class="campaign-strip" aria-label="Choose a KoPartner film" data-lenis-prevent>
          ${films.map(({stem,title,length},index)=>`<a class="campaign-pick" href="/assets/${stem}.mp4" data-poster="/assets/${stem}-poster.webp" data-title="${title}" data-length="${length}" ${index === 0 ? 'aria-current="true"' : ''}>
            <img src="/assets/${stem}-thumb.webp" alt="" loading="lazy" width="180" height="236"><span>${title}</span>
          </a>`).join('')}
        </div>
      </div>
      <div class="campaign-copy">
        <p>A brand story in everyday moments.</p>
        <a class="under" href="/work/kopartner">View campaign <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>`;
}

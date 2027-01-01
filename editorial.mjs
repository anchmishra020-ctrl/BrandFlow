const creators = [
  { name:'Azmat Ali', handle:'alyxvlogs05', followers:'127K', image:'azmat-portrait', width:421, height:491 },
  { name:'Anushri', handle:'thisisanushri', followers:'15K', image:'anushri' },
  { name:'Sujata', handle:'_sssujataaa_', followers:'11.4K', image:'sujata' },
  { name:'Ravinder Singh', handle:'epic_sunny_01', followers:'1.2M', image:'ravinder' },
  { name:'Altaf Shaikh', handle:'altaf_vlogs10', followers:'784K', image:'altaf' }
];



export function creatorShowcase() {
  return `<section class="creator-archive" aria-labelledby="creators-title">
    <div class="archive-track">
      <div class="archive-stage">
        <h2 class="archive-heading" id="creators-title">The Creator <i>Archive.</i></h2>
        <div class="archive-viewport">
          <ul class="archive-ring" aria-label="Creator profiles">
            ${creators.map(({name,handle,followers,image,width=640,height=594})=>`<li class="archive-card">
              <a class="archive-card-front" href="https://www.instagram.com/${handle}/" target="_blank" rel="noopener noreferrer">
                <img src="/assets/archive-${image}.webp" width="${width}" height="${height}" alt="" loading="lazy" decoding="async">
                <span class="archive-card-text">
                  <strong class="archive-card-name">${name}</strong>
                  <span>@${handle}</span>
                  <span>${followers} followers</span>
                </span>
              </a>
            </li>`).join('')}
          </ul>
        </div>
        <div class="archive-word" aria-hidden="true">BrandFlow</div>
        <div class="archive-progress" aria-hidden="true"><i></i></div>
      </div>
    </div>
    <p class="archive-source">Instagram follower counts · <time datetime="2026-12-30">30 December 2026</time></p>
  </section>`;
}

const scenes = [
  ['phone','00:09','The product','KoPartner appears on a phone held close to the camera.'],
  ['night','00:24','On the street','The conversation moves outside as the two creators walk together.'],
  ['water','00:33','At the waterfront','Evening light frames a quieter moment by the water.'],
  ['table','00:44','Back at the table','A shared meal brings the story back to the restaurant.']
];

export function storyboard() {
  return `<section class="section storyboard" aria-labelledby="story-title">
    <div class="label"><i></i>Campaign storyboard</div>
    <div class="row"><h2 id="story-title">Inside the <i>film.</i></h2>
      <div class="gallery-controls" hidden><button aria-label="Previous still" data-step="-1">←</button><button aria-label="Next still" data-step="1">→</button></div></div>
    <div class="scene-track" tabindex="0" aria-label="Scrollable campaign stills">${scenes.map(([asset,time,title,caption])=>`
      <figure><img loading="lazy" width="720" height="1280" src="/assets/${asset}.webp" alt="${caption}">
      <figcaption><small>${time}</small><h3>${title}</h3><p>${caption}</p></figcaption></figure>`).join('')}</div>
  </section>`;
}

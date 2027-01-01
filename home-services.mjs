const imagery = [
  {image:'kopartner-poster'},
  {image:'service-strategy'},
  {image:'service-content', preview:'service-content-preview.webm'},
  {image:'kopartner-boyfriend-poster'},
  {image:'service-insights'}
];

export function homeServices(services) {
  return `<section class="section home-services" aria-labelledby="home-services-title" data-home-services>
    <div class="home-services-intro">
      <div><div class="label"><i></i>What we do</div><h2 id="home-services-title">Our <i>Services.</i></h2></div>
      <p class="lead">We bring creators, strategy and content together for your campaign.</p>
    </div>
    <ol class="home-services-grid" aria-label="BrandFlow services" data-lenis-prevent>
      ${services.map(([title,description],index)=>{
        const {image,preview} = imagery[index];
        return `<li class="home-service">
          <details class="home-service-details">
            <summary class="home-service-summary">
            <img class="home-service-image" src="/assets/${image}.webp" alt="" loading="lazy" decoding="async">
            ${preview ? `<video class="home-service-preview" data-src="/assets/${preview}" preload="none" muted loop playsinline aria-hidden="true"></video>` : ''}
              <span class="home-service-title">${title}</span>
              <span class="home-service-toggle" aria-hidden="true"></span>
            </summary>
            <p>${description}</p>
          </details>
        </li>`;
      }).join('')}
    </ol>
    <div class="home-services-progress" aria-hidden="true"><i></i></div>
  </section>`;
}

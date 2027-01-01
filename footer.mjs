const scrollBuddy = `<button type="button" class="scroll-buddy" aria-label="Make the BrandFlow speech bubble wink" disabled>
  <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
    <g class="buddy-face" stroke="#201b17" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path fill="#ff7047" d="M12 30C12 18 20 11 33 11s21 7 21 19-9 19-21 19l-11 7 1-9Q12 43 12 30Z"/>
      <path fill="none" stroke="#ffe1c8" stroke-width="2" d="M18 26q2-9 13-10"/>
      <path d="M28 27v4" stroke-width="4"/>
      <path class="buddy-eye" d="M41 27v4" stroke-width="4"/>
      <path class="buddy-wink" fill="none" d="m44 26-6 3 6 2"/>
      <path d="M30 36q4 6 9 0" fill="none"/>
    </g>
    <g class="buddy-stars" fill="#ffc444" stroke="#201b17" stroke-width="1.5">
      <path d="M51 1l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>
      <path d="M12 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>
      <path d="M50 42l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
    </g>
  </svg>
</button>`;

export function siteFooter(explore) {
  const arrow = '<span class="footer-arrow" aria-hidden="true">→</span>';
  return `${scrollBuddy}<footer class="site-footer" id="site-footer" data-site-footer>
    <div class="site-footer-inner">
      <button class="site-character" type="button" data-site-character aria-label="Animate the BrandFlow camera" disabled>
      <svg class="site-character-vector" aria-hidden="true" focusable="false" viewBox="0 0 84 88" width="84" height="88">
        <g class="site-character-body" stroke="#201b17" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="41" cy="81" rx="24" ry="3" fill="#201b17" stroke="none" opacity=".2"/>
          <path d="M31 59v12l-8 5m28-17v12l8 5M24 48l-9 6-4-3" fill="none" stroke-width="4"/>
          <path d="M26 27h5l3-7h14l4 7h5" fill="#f8f7f3" stroke-width="3"/>
          <rect x="19" y="27" width="45" height="34" rx="10" fill="#ff754b" stroke-width="3"/>
          <path d="M23 36c0-3 2-5 6-5h9" fill="none" stroke="#ffd8ca" stroke-width="2"/>
          <circle cx="42" cy="44" r="11" fill="#fff6ec" stroke-width="3"/>
          <circle class="site-character-lens" cx="42" cy="44" r="6" fill="#201b17" stroke="none"/>
          <circle cx="44" cy="41" r="2" fill="#fff6ec" stroke="none"/>
          <circle cx="56" cy="35" r="2.1" fill="#fff6ec" stroke="none"/>
          <path class="site-character-arm" d="M64 47l8-6 1-8m0 2 4-3" fill="none" stroke-width="3.5"/>
        </g>
        <path class="site-character-spark" d="M65 10v12m-6-6h12m5 5v6m-3-3h6" fill="none" stroke="#ff754b" stroke-width="2" stroke-linecap="round"/>
        <g class="site-character-burst">
          <circle class="site-character-ring" cx="42" cy="44" r="22" fill="none" stroke="#ff754b" stroke-width="3"/>
          <path d="m42 38 4 6-4 6-4-6z" fill="#ff754b" style="--burst-x:-30px;--burst-y:-21px"/>
          <path d="m42 39 5 5-5 5-5-5z" fill="#fbb747" style="--burst-x:-10px;--burst-y:-32px"/>
          <path d="m42 40 4 4-4 4-4-4z" fill="#ff754b" style="--burst-x:16px;--burst-y:-31px"/>
          <path d="m42 40 4 4-4 4-4-4z" fill="#a83a24" style="--burst-x:30px;--burst-y:-14px"/>
          <path d="m42 39 5 5-5 5-5-5z" fill="#fbb747" style="--burst-x:30px;--burst-y:12px"/>
          <path d="m42 38 4 6-4 6-4-6z" fill="#ff754b" style="--burst-x:15px;--burst-y:31px"/>
          <path d="m42 40 4 4-4 4-4-4z" fill="#fbb747" style="--burst-x:-13px;--burst-y:32px"/>
          <path d="m42 39 5 5-5 5-5-5z" fill="#a83a24" style="--burst-x:-31px;--burst-y:10px"/>
        </g>
      </svg>
      </button>
      <div class="site-footer-top">
        <div class="site-footer-pitch">
          <div class="label" data-footer-reveal><i></i>Collaborate with BrandFlow</div>
          <h2 data-footer-reveal>Let’s make something<br><i>worth <em>watching.</em></i></h2>
          <p data-footer-reveal>Partner with us on creator collaborations, campaigns and content.</p>
          <div class="site-footer-actions" data-footer-reveal>
            <a class="footer-cta footer-cta-primary" href="/contact"><span>Start a Conversation ${arrow}</span></a>
            <a class="footer-cta footer-cta-secondary" href="/creators"><span>For Creators ${arrow}</span></a>
          </div>
        </div>
        <nav class="site-footer-nav" aria-label="Footer">
          <div data-footer-reveal>
            <h3>Explore</h3>
            <ul>
            ${explore.map(([name,url])=>`<li><a href="${url}">${name}</a></li>`).join('')}
            </ul>
          </div>
        </nav>
      </div>
      <div class="site-footer-utility">
        <span>© 2026 BrandFlow. All rights reserved.</span>
        <a href="/privacy">Privacy Policy</a>
        <a href="#" data-back-to-top>Back to top <span class="top-action-arrow" aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>`;
}

export const chapters = [
  ['Connect', 'Connecting brands with the right creators.'],
  ['Create', 'Turning ideas into content that resonates.'],
  ['Amplify', 'Taking your story beyond its original audience.'],
  ['Grow', 'Building meaningful growth through creator-led marketing.']
];

export function influenceSection() {
  const [finalChapter, finalCopy] = chapters.at(-1);
  return `<section class="section influence" aria-labelledby="influence-title">
    <div class="influence-intro">
      <div class="label"><i></i>The studio</div>
      <div class="row"><h2 id="influence-title">The art of <i>influence.</i></h2>
      <a class="under" href="/about">Meet the studio <span aria-hidden="true">↗</span></a></div>
      <p class="lead">BrandFlow brings creators, content and campaigns together.</p>
    </div>
    <div class="influence-track">
      <div class="influence-stage">
        <div class="influence-mobile-heading" aria-hidden="true"><span>The Art of Influence</span><span>BrandFlow</span></div>
        <div class="influence-mobile-art" aria-hidden="true">
          <div class="influence-mobile-word"><span>CONNECT</span></div>
          <div class="influence-mobile-mark">${'<span></span>'.repeat(9)}</div>
        </div>
        ${chapters.map(([name])=>`<div class="influence-word" aria-hidden="true"><span>${name.toUpperCase()}</span></div>`).join('')}
        <div class="influence-caption">
          <p>${chapters[0][1]}</p>
          <div class="influence-progress"><div class="influence-bar" aria-hidden="true"><i></i></div>
          <span>1 of 4: Connect</span>
          <div class="influence-buttons" aria-label="Studio chapters">${chapters.map(([name],i)=>`<button type="button" data-chapter="${i}">${name}</button>`).join('')}</div></div>
        </div>
      </div>
    </div>
    <div class="influence-fallback">
      <div class="influence-still">
        <img src="/assets/studio-grow-monogram.webp" width="810" height="705" alt="" loading="lazy" decoding="async">
        <h3>${finalChapter}</h3>
      </div>
      <div class="influence-still-caption">
        <p>${finalCopy}</p>
        <span>${chapters.length} of ${chapters.length}: ${finalChapter}</span>
      </div>
      <details class="influence-static-chapters">
        <summary>Explore the chapters</summary>
        <ol class="influence-chapters">
          ${chapters.map(([name,copy])=>`<li><strong>${name}</strong><p>${copy}</p></li>`).join('')}
        </ol>
      </details>
    </div>
  </section>`;
}

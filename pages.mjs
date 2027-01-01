import { siteFooter } from './footer.mjs';
import { homeServices } from './home-services.mjs';
import { campaignScreening } from './campaign.mjs';
import { influenceSection } from './influence.mjs';
import { creatorShowcase, storyboard } from './editorial.mjs';

const services = [
 ['Creator Partnerships','Connect with creators who genuinely align with your brand, audience and vision.'],
 ['Brand & Campaign Strategy','Transform brand objectives into culturally relevant campaigns with clear creative direction.'],
 ['Content That Connects','Create authentic, social-first content that captures attention and inspires action.'],
 ['Campaign Management','From creator onboarding to final delivery, we manage every stage of your campaign.'],
 ['Performance & Insights','Understand what works through campaign tracking, audience insights and performance analysis.']
];

// Service card data with images (using BrandFlow campaign assets)
const serviceCards = [
 {
  id: 'creator-partnerships',
  title: 'Creator Partnerships',
  description: 'Connect with creators who genuinely align with your brand, audience and vision.',
  image: '/assets/kopartner-poster.webp',
  video: '/assets/brandflow-hero-loop.webm',
  imageAlt: 'Two creators sharing a moment - KoPartner campaign'
 },
 {
  id: 'brand-strategy',
  title: 'Brand & Campaign Strategy',
  description: 'Transform brand objectives into culturally relevant campaigns with clear creative direction.',
  image: '/assets/wordmark.webp',
  imageAlt: 'BrandFlow creative direction'
 },
 {
  id: 'content-connects',
  title: 'Content That Connects',
  description: 'Create authentic, social-first content that captures attention and inspires action.',
  image: '/assets/phone.webp',
  imageAlt: 'Mobile content in action'
 },
 {
  id: 'campaign-management',
  title: 'Campaign Management',
  description: 'From creator onboarding to final delivery, we manage every stage of your campaign.',
  image: '/assets/water.webp',
  imageAlt: 'Campaign coordination in progress'
 },
 {
  id: 'performance-insights',
  title: 'Performance & Insights',
  description: 'Understand what works through campaign tracking, audience insights and performance analysis.',
  image: '/assets/table.webp',
  imageAlt: 'Analytics and reporting'
 }
];

const nav=[['Work','/work'],['Services','/services'],['Studio','/about'],['Creators','/creators']];
const arrow='<span aria-hidden="true">\u2197</span>';
const brand='<a class="brand" href="/" aria-label="BrandFlow home"><img src="/assets/mark.webp" alt="" width="43" height="38">BrandFlow</a>';
const label=t=>'<div class="label"><i></i>'+t+'</div>';
const link=(t,u)=>'<a class="under" href="'+u+'">'+t+' '+arrow+'</a>';
const motionFrame = `<div class="motion-scene" data-motion>
  <div class="motion-art">
    <img class="motion-poster" src="/assets/brandflow-hero-hd.webp" width="1920" height="1080" fetchpriority="high" alt="A colorful 3D arrangement of creators, products and social icons around a phone">
    <video class="motion-preview" data-src="/assets/brandflow-hero-hd.webm" data-compact="/assets/brandflow-hero-loop.webm" data-fallback="/assets/brandflow-motion.mp4" muted playsinline loop preload="none" aria-hidden="true"></video>
  </div>
</div>`;
const stills=[['table','00:44','Restaurant conversation'],['phone','00:09','KoPartner on screen'],['water','00:33','Evening at the waterfront']];
const frame=()=>`<div class="frame"><a class="screen" href="/assets/kopartner.mp4" data-film aria-label="Play KoPartner campaign film"><img src="/assets/hero.webp" alt="Two KoPartner creators sharing a moment"><span class="film-label"><b></b> FEATURED FILM</span><span class="play"><span class="tri"></span></span><span class="screen-title">KoPartner <small>Campaign film</small></span><span class="duration">00:59</span></a><div class="strip" aria-label="Campaign stills">${stills.map(([n,t,alt])=>`<a href="/assets/kopartner.mp4#t=${Number(t.slice(-2))}" data-film data-start="${Number(t.slice(-2))}" aria-label="Play from ${t}, ${alt}"><img src="/assets/${n}.webp" alt=""><small>\u25B6 &nbsp;${t}</small></a>`).join('')}</div></div>`;
const serviceList=()=>services.map(([s,d])=>`<details><summary>${s}<span>+</span></summary><p>${d}</p></details>`).join('');
const serviceCardsSection=()=>{
 const header = `<div class="service-header">
 <div class="label"><i></i>WHAT WE DO</div>
 <h2>Our <i>Services.</i></h2>
 <p class="lead">From finding the right voices to delivering measurable results, we bring strategy, creators and content together to build meaningful brand connections.</p>
 </div>`;

 const cards = serviceCards.map((card, index) => {
  const videoSrc = card.video ? `<video class="service-video" autoplay muted loop playsinline aria-hidden="true"><source src="${card.video}" type="video/webm"></video>` : '';
  return `
 <article class="service-card" data-service="${card.id}">
   <div class="service-media">
     ${videoSrc}
     <img class="service-img" src="${card.image}" alt="${card.imageAlt}" loading="lazy" width="400" height="622">
   </div>
   <div class="service-content">
     <span class="service-number">0${index + 1}</span>
     <h3 class="service-title">${card.title}</h3>
     <p class="service-description">${card.description}</p>
     <a href="/contact" class="service-cta under">Discuss this service ${arrow}</a>
   </div>
  </article> `;
 }).join('');

 const progressBar = `<div class="services-progress" aria-hidden="true"><div class="services-progress__bar"></div></div>`;

 return `<section class="services-section" aria-labelledby="services-heading">${header}<div class="services-grid">${cards}</div>${progressBar}</section>`;
};
const process=()=>`<div class="process">${[['Understand','Learn the brand, audience and brief.'],['Connect','Find creators and creative directions that fit.'],['Create','Shape the story, content and reviews.'],['Amplify','Support publication and measure agreed results.']].map(([s,d])=>`<div><h3>${s}</h3><p>${d}</p></div>`).join('')}</div>`;
const intro=(k,h,d)=>label(k)+'<h1>'+h+'<em>.</em></h1><p class="lead">'+d+'</p>';
const homeHero = `<section class="hero" aria-labelledby="home-title">
  <div class="hero-copy">
    ${label('Independent creative studio')}
    <h1 id="home-title">
      <span>Brands in</span>
      <span>motion<span class="dot">.</span></span>
      <em class="serif">Stories that connect<span class="dot">.</span></em>
    </h1>
    <p>Independent creative marketing for a new generation of brands and creators.</p>
    <div class="actions"><a class="button dark" href="/contact">Start a campaign ${arrow}</a>${link('Explore our work','/work')}</div>
  </div>
  <div class="hero-media">${motionFrame}</div>
</section>`;
const home=`${homeHero}${campaignScreening({home:true})}${influenceSection()}${creatorShowcase()}${homeServices(services)}<section class="section">${label('Our approach')}<h2>From brief to <i>campaign.</i></h2>${process()}</section>`;
const contact=`<div class="contact-layout"><div>${intro('Brand enquiries','Start a conversation','Tell us about your brand and the campaign you have in mind.')}</div><form action="/api/enquiry" method="post"><p>Fields marked * are required.</p><div class="fields">${[['name','Name','text'],['company','Brand or company','text'],['email','Work email','email']].map(([n,l,t])=>`<label>${l} *<input name="${n}" type="${t}" required maxlength="160"></label>`).join('')}<label>Service interest *<select name="service" required><option value="">Select a service</option>${services.map(([s])=>'<option>'+s+'</option>').join('')}<option>General enquiry</option></select></label><label>Budget range<input name="budget" maxlength="160"></label><label>Timeline<input name="timeline" maxlength="160"></label></div><label>Campaign message *<textarea required maxlength="4000" name="brief" rows="5"></textarea></label><label class="check"><input type="checkbox" name="privacy" required> I agree to the use of these details to respond to my enquiry. <a href="/privacy" target="_blank">Privacy</a></label><button class="button dark">Send enquiry \u2197</button><p id="status" role="status"></p></form></div>`;
const pages={
 '/':['Creator-led creative marketing',home],
 '/work':['Selected work',intro('Campaign portfolio','Selected work','Creator-led stories, made for the way people watch.')+campaignScreening()],
 '/work/kopartner':['KoPartner campaign film',intro('Selected work / KoPartner','Everyday moments','A KoPartner promotional film following two creators from a restaurant table to the waterfront.')+frame()+storyboard()+'<section class="section">'+label('Creative concept')+'<h2>A product in <i>context.</i></h2><p class="lead">A phone screen introduces KoPartner. Meals, walks and conversation carry the story through the day.</p>'+link('Back to work','/work')+'</section>'],
 '/services':['Services',intro('Capabilities','Our services','From the first brief to campaign reporting, bring us in where your team needs support.')+serviceCardsSection()+'<div class="actions">'+link('Discuss your campaign','/contact')+'</div>'],
 '/about':['Studio',intro('BrandFlow studio','The right story travels further','We bring brands and creators together through ideas built for real conversations.')+'<section class="section">'+label('Our approach')+'<h2>How we <i>work.</i></h2>'+process()+link('Explore our work','/work')+'</section>'],
 '/creators':['For creators',intro('Creator collaborations','Bring your voice','Work with brands that fit your perspective and the community you have built.')+creatorShowcase()+'<aside class="discovery"><h3>More creators to explore</h3><p>For another perspective on fashion and homegrown designers, explore <a href="https://www.instagram.com/komalpandeyofficial/" rel="noopener noreferrer">Komal Pandey\u2019s independent profile \u2197</a>.</p></aside><div class="reading"><h2>Working together</h2><p>We review your content and audience against each campaign brief. When there is a fit, we discuss the concept, deliverables, usage and payment terms before work begins.</p><h3>Join the creator network</h3>'+(processEnvForm()?link('Apply to the network',processEnvForm()):'<p>Creator applications are currently closed.</p>')+'</div>'],
 '/contact':['Contact',contact],
 '/privacy':['Enquiry privacy',intro('Privacy','Your enquiry details','BrandFlow uses the details you submit to review your campaign and respond to your request.')+'<div class="reading"><p>Enquiries are saved on the site server. Contact details and campaign briefs are available to the site operator. To request a correction or deletion, use the enquiry form and identify your original enquiry.</p>'+link('Contact BrandFlow','/contact')+'</div>']
};
function processEnvForm(){const url=globalThis.process.env.CREATOR_FORM_URL||'';return /^https:\/\/(forms\.gle\/|docs\.google\.com\/forms\/)[\w/?=&%.-]+$/.test(url)?url:''}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "BrandFlow",
  "url": "https://brandflow.example.com",
  "logo": "https://brandflow.example.com/assets/mark.webp",
  "sameAs": [
    "https://www.instagram.com/brandflow",
    "https://www.linkedin.com/company/brandflow",
    "https://twitter.com/brandflow"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-000-000-0000",
    "contactType": "customer service",
    "availableLanguage": ["English"]
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "BrandFlow",
  "url": "https://brandflow.example.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://brandflow.example.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

const serviceSchema = serviceCards.map((card, index) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": card.title,
  "name": card.title,
  "description": card.description,
  "provider": {
    "@type": "Organization",
    "name": "BrandFlow"
  },
  "areaServed": "Worldwide",
  "url": `https://brandflow.example.com/services#${card.id}`,
  "image": `https://brandflow.example.com${card.image}`
}));

function jsonLdSchema(schemas) {
  const arr = Array.isArray(schemas) ? schemas : [schemas];
  return `<script type="application/ld+json">${JSON.stringify(arr.length === 1 ? arr[0] : arr)}</script>`;
}

function seoMeta(path, title) {
  const baseUrl = 'https://brandflow.example.com';
  const fullUrl = baseUrl + path;
  const description = title.includes('·') ? title.split('·')[0].trim() : title;
  const ogImage = '/assets/brandflow-hero-poster.webp';
  
  let structuredData = [orgSchema, websiteSchema];
  
  if (path === '/services') {
    structuredData = structuredData.concat(serviceSchema);
  }
  
  return `
  <meta name="description" content="${description} at BrandFlow, an independent creator-led creative marketing studio.">
  <link rel="canonical" href="${fullUrl}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${fullUrl}">
  <meta property="og:title" content="${title.replace(' · BrandFlow', ' | BrandFlow')}">
  <meta property="og:description" content="${description} at BrandFlow, an independent creator-led creative marketing studio.">
  <meta property="og:image" content="${baseUrl}${ogImage}">
  <meta property="og:image:width" content="1280">
  <meta property="og:image:height" content="720">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${fullUrl}">
  <meta name="twitter:title" content="${title.replace(' · BrandFlow', ' | BrandFlow')}">
  <meta name="twitter:description" content="${description} at BrandFlow, an independent creator-led creative marketing studio.">
  <meta name="twitter:image" content="${baseUrl}${ogImage}">
  <meta name="theme-color" content="#ff5735">
  ${jsonLdSchema(structuredData)}`;
}

export function page(path){
 const item=pages[path];
 if(!item)return null;
 const [title,body]=item;
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} \u00B7 BrandFlow</title>${seoMeta(path, title)}<link rel="icon" href="/assets/mark.webp"><script>if(new URLSearchParams(location.search).get("font")==="figtree")document.documentElement.dataset.fontPreview="figtree";</script><link rel="preload" as="style" href="/style.css?v=51"><link rel="stylesheet" href="/style.css?v=51"><link rel="preload" as="script" href="/site.js?v=39"><script src="/site.js?v=39" defer></script><script src="/services-cards.js?v=1" defer></script><link rel="manifest" href="/manifest.webmanifest"></head><body><a class="skip" href="#main">Skip to content</a><button class="scroll-guide" type="button" data-scroll-guide hidden><span aria-hidden="true">↑</span> Back to top</button><header><div class="header-inner">${brand}<nav id="nav" aria-label="Main navigation">${nav.map(([n,u])=>`<a href="${u}" ${path.startsWith(u)?'aria-current="page"':''}>${n}</a>`).join('')}</nav><a class="talk" href="/contact">Let\u2019s talk ${arrow}</a><button class="menu" aria-controls="menu-panel" aria-expanded="false"><span aria-hidden="true">\u2630</span> Menu</button></div></header><main id="main" class="${path=='/'?'home':'inner'}">${body}</main>${siteFooter(nav)}<dialog id="menu-panel" aria-label="Navigation"><button class="menu-close">Close \u00D7</button><nav aria-label="Mobile navigation">${[...nav,['Contact','/contact']].map(([name,url])=>`<a href="${url}">${name}</a>`).join('')}</nav></dialog><dialog id="theatre" aria-labelledby="film-title"><div class="theatre-head"><span id="film-title">KoPartner / Campaign film</span><button autofocus id="close">Close \u00D7</button></div><video controls muted playsinline preload="none"></video><p role="status"></p></dialog></body></html>`}

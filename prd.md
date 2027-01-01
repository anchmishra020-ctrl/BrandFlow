# BRANDFLOW
## Brand Portfolio & Creator-Led Marketing Website
**Product Requirements Document (PRD) — v1.1**  
**Date:** 30 December 2026  
**Prepared for:** BrandFlow founders, designers and developers  
**Status:** Portfolio specification and local implementation notes

---

## Creator and campaign presentation · v1.1

The homepage pairs one on-demand KoPartner film with an editorial case study and five creator profiles. The Creators page adds collaboration guidance and an independent fashion discovery link. The campaign page pairs the portrait film with a scrollable storyboard. Service and contact pages prioritize reading and enquiry.

### Creator roster

| Creator | Instagram source | Content focus | Followers shown on 30 December 2026 |
|---|---|---|---|
| Azmat Ali | [@alyxvlogs05](https://www.instagram.com/alyxvlogs05/) | Writing and rap | 127K |
| Anushri | [@thisisanushri](https://www.instagram.com/thisisanushri/) | Outfits and lifestyle | 15K |
| Sujata | [@_sssujataaa_](https://www.instagram.com/_sssujataaa_/) | Pune, India (bio location) | 11.4K |
| Ravinder Singh | [@epic_sunny_01](https://www.instagram.com/epic_sunny_01/) | Lifestyle and short-form video | 1.2M |
| Altaf Shaikh | [@altaf_vlogs10](https://www.instagram.com/altaf_vlogs10/) | Vlogs and street interviews | 784K |

Profile names, bios, profile photographs and rounded counts come from each public Instagram profile. Store optimized local portraits, keep the observation date visible, and refresh counts and photos together when revising the roster. [Komal Pandey](https://www.instagram.com/komalpandeyofficial/) appears under independent discovery for her fashion content. Reserve roster placement for creators identified by BrandFlow.

### Campaign evidence

Show individual KoPartner frames with timecodes and editorial captions. Provide previous/next controls, keyboard scrolling and native touch swiping. Keep campaign performance fields unpublished until the team supplies an approved figure, source and measurement period. Creator follower counts describe the profile audience and must never be used as campaign reach.

### Implementation choices

The local portfolio uses server-rendered HTML from Node, a small client script and CSS. The video loads on request. Profiles link directly to Instagram and use cached WebP portraits to avoid third-party embed requests. Native dialogs handle keyboard focus and backdrop isolation. CSS handles profile hover, dialog entrances and supported page transitions. Revisit additional animation libraries when a specific interaction warrants their delivery cost.

## 1. Product vision

Build a premium, multi-page, video-first portfolio for BrandFlow, an independent creative marketing agency focused on connecting brands with creators and culture. The experience should demonstrate the agency's capabilities through authentic campaign footage rather than relying on generic marketing claims.

**Positioning:** Creator-led creative marketing.  
**Proposed tagline:** Brands in motion. Stories that connect.  
**Supporting copy:** We connect ambitious brands with authentic creators through ideas, content and campaigns designed for the way people discover brands today.

### Experience principles

- Minimal interface; expressive content.
- Actual campaign videos and editorial photography take precedence over illustrations, stock mockups or fabricated work.
- Motion guides attention; it never obstructs information or interaction.
- A first-time visitor should understand what BrandFlow does, see credible work and find a collaboration path within seconds.
- Make the site equally effective for prospective brands and creators without making it feel like a marketplace.
- Design an original BrandFlow experience. Draw on Cuberto's restrained presentation and expressive digital craft and BASIC/DEPT®'s editorial portfolio and prominent reel interaction, not their layouts, proprietary assets, branding, copy or animations verbatim.

**References:** https://cuberto.com/ and https://www.basicagency.com/

## 2. Source material and content insight

The supplied KoPartner promotional film, `Video-76076.mp4`, is approximately 59.3 seconds, 720 × 1280, 9:16 vertical, 30 fps, with an audio track. The analysis below is based on sampled visual frames, not a transcript of its audio.

| Approximate moment | Visual evidence | Portfolio implication |
|---|---|---|
| 00:00–00:05 | Two creators interacting at a restaurant table | Character-led hook; use a human moment as the poster |
| 00:10 | Close-up of a phone showing KoPartner's login/registration interface | Direct product integration |
| 00:15–00:25 | Phone interaction and outdoor scenes with the creators | Lifestyle-led narrative, creator relatability |
| 00:30–00:35 | Walking and waterfront evening scenes | Cinematic atmosphere; potential visual preview material |
| 00:40–00:45 | Food and restaurant moments | Natural everyday context |
| 00:50–00:55 | Creators interacting with phones and return to an earlier setup | Product-related context and possible visual loop structure |

**Creative insight:** The asset shows a brand story built around people's daily lives, not just a product shot. That is a better starting point for BrandFlow than an invented polished corporate showreel.

**Campaign case study title (proposed):** KoPartner — A brand story in everyday moments.  
**Format label:** Creator-led promotional film • Vertical video • 00:59.  
**Verified asset:** The supplied collaboration video.  
**Not yet verified:** Creative brief, campaign objectives, BrandFlow's precise production responsibilities, publishing dates, views, reach, conversions, creator usage rights, music rights, and client approval. Obtain these before making corresponding claims public. A visible creator watermark and other brands in the footage are not evidence of additional BrandFlow clients.

## 3. Goals, audiences and success measures

| Objective | Audience | Proposed success measure |
|---|---|---|
| Establish credibility | Brand managers, founders, marketing teams | Selected-work engagement and project detail visits |
| Convert interest into discussions | Prospective brand partners | Completed qualified enquiry submissions |
| Build creator pipeline | Creators interested in campaigns | Creator application clicks and confirmed submissions, where measurable |
| Demonstrate craft | Clients and industry peers | Reel plays, meaningful video completion, interaction quality |
| Make future updates easy | Agency team | Add new projects without redesigning the portfolio |

### Primary user journeys

- **Brand:** Home → Watch reel or Featured work → Case study → Campaign enquiry → Confirmation.
- **Creator:** Home → For creators → Review what collaboration involves → Apply through verified Google Form.
- **Returning prospect:** Direct case-study link → Watch film → Contact.
- **Team:** Publish approved projects with assets, credits and verified results; unpublished drafts remain inaccessible.

Define actual conversion and engagement targets after collecting an initial baseline; do not claim targets are existing performance.

## 4. Information architecture

| Route | Purpose | Launch priority |
|---|---|---|
| / | Homepage: positioning, reel, featured work, approach, CTAs | P0 |
| /work | Editorial campaign index, expandable as more work is approved | P0 |
| /work/kopartner | Full featured campaign film and case study | P0 |
| /services | Clearly describe creator marketing, content, campaign support | P0 |
| /about | BrandFlow identity, team, philosophy and process | P0 |
| /creators | Creator collaboration proposition and application | P0 |
| /contact | Brand enquiry and contact alternatives | P0 |
| /privacy | Data handling and enquiry/application information | P0 |
| /terms | Applicable website and content terms, reviewed before publishing | P1 |
| /insights | Original editorial articles and agency updates | P2 |

Navigation: BrandFlow logo (home), Work, Services, Studio, Creators and Contact. Desktop keeps core links visible or accessible through an intentional compact menu; mobile uses a labeled menu button and full-screen navigation. The reel is accessible from Home and Work without forcing a visitor to watch it.

## 5. Brand identity and visual system

### Theme

| Token | Value | Use |
|---|---|---|
| --paper | #F8F7F4 | Main background |
| --ink | #09080F | Headings, primary text, theatre background |
| --accent | #FF5535 | Small accent, selected interaction, focus accents where contrast passes |
| --muted | #65636A | Supporting text |
| --line | #D9D7D3 | Dividers |
| --white | #FFFFFF | Text on dark backgrounds |

Default: light editorial backdrop with occasional dark video chapters. Use the approved BrandFlow logo as supplied by the team; do not invent a replacement. Orange is the only active accent for launch; other colors in BrandFlow's existing palette may be used within real campaign media, not as competing interface accents.

### Typography

- Display: **Syne**, weight 500–700, if its chosen glyphs remain legible; use understated editorial line breaks and restrained tracking.
- Body/UI: **Manrope** or similarly legible sans-serif, weight 400–600.
- Desktop display headline: clamp(48px, 8vw, 120px); tune line breaks against actual text.
- Mobile hero display: 40–58px with natural wrapping; no horizontally clipped headline.
- Body: 16–18px, line-height 1.55–1.7. Labels: 12–14px.
- Self-host properly licensed font files, subset and preload only critical weights.
- Content width: up to 1440–1600px; desktop 12-column editorial grid; mobile 4-column. Generous gutters, strong baseline alignment and whitespace.
- Margins: 64–80px desktop, 32–40px tablet, 20–24px mobile. Section spacing: 96–160px desktop, 56–80px mobile.
- Controls: use clear buttons, text links, visible focus and minimum approximately 44px touch targets. Avoid decorative UI badges, gratuitous count labels and large card shadows.

### Original motion motif: The Flow Frame

A selected campaign image occupies a rectangular frame; on engagement the frame expands vertically or reveals a film theatre. Thin edges, animated clipping and a brief accent line emphasize the transition. The film itself remains the focal point. This motif is specific to BrandFlow's vertical creator footage and does not copy a reference site's exact reel controller or layout.

## 6. Homepage — section-level design

### 6.1 Opening / header

- Approved BrandFlow wordmark top-left, small editorial navigation top-right, clear Let's talk action.
- No mandatory loading animation. Main text and poster should appear with the initial page.
- One concise entrance animation (opacity/translate or clipping, 400–800ms), disabled with reduced motion.

### 6.2 Hero — the first impression

**Headline:** Brands in motion. / Stories that connect.  
**Description:** Independent creative marketing for a new generation of brands and creators.  
**Primary action:** Watch reel  
**Secondary action:** Explore our work

Desktop: use an offset editorial composition. A substantial headline on the left flows into a large widescreen media stage on the right/below. A portrait video occupies the stage without being cropped by default. Build a landscape poster or preview using original stills and negative space; never stretch the portrait video. A conspicuous but understated play control is overlaid. The current reel is labeled **KoPartner campaign film • 00:59** so it is not passed off as an agency-wide multi-client montage.

Mobile: place headline, descriptor and actions first, followed by a portrait-friendly video preview. Use tap controls instead of hover or cursor-specific effects. Preserve natural scrolling.

### 6.3 Signature video experience

An optional 8–12 second muted hero preview, created exclusively from approved footage, can use the restaurant interaction (around 0–5s), product screen (around 10s) and waterfront moment (around 30–35s). Exact edit points must be determined when editing, with a clear visual sequence and no misleading crop. Do not create or source a recognizable replacement song; use no new music by default. Use a poster until preview is ready.

- On play: transition the media frame into a black accessible video theatre; center an uncropped responsive 9:16 player within it.
- Show actual film title, duration/progress, play/pause, seek, volume/mute, captions if applicable, close, and fullscreen controls. Native controls are acceptable for reliability.
- User interaction initiates the full film; no audible autoplay. Keep the video muted where rights or approvals are unresolved, and publish the full soundtrack only if cleared.
- Pause the hero preview when the theatre is open. On close, pause playback, release player resources if appropriate and restore focus to Watch reel.
- Escape and explicit close button close the theatre. Trap and restore focus; prevent background scrolling while open.
- Full video should load on demand. Poster fallback works without JavaScript or video autoplay.
- A future multi-campaign showreel can replace the single film only when a sufficient set of approved work exists.

### 6.4 Selected work

Use one KoPartner screening on Home and Work. The section has a white background with ink typography, one dominant portrait player, a separate waterfront still, and a three-film thumbnail strip. Use frame-derived WebP posters and thumbnails with distinct source moments. On phones, show the portrait player first, then the swipeable filmstrip and campaign link. Maintain normal page scroll without a pinned chapter.

| Film | Role | Source dimensions | Duration |
|---|---|---|---|
| Everyday moments | Lead campaign film | 720 × 1280 at 30 fps | 59.28 seconds |
| Rental boyfriend in Mumbai | Companion Reel | 720 × 1280 at 30 fps | 47.67 seconds |
| Rental girlfriend | Companion Reel | 720 × 1280 at 30 fps | 48.27 seconds |

The player loads only the selected MP4, starts muted when visible, and pauses offscreen or in a background tab. Visitors can use native playback, sound and seeking controls. Reduced motion starts with a still and manual playback. The filmstrip updates the player, title, duration and playback progress. Keep the case-study link and the existing KoPartner case study. Feature these three distinct KoPartner edits only until other campaigns have approved materials and verified descriptions.

The server-rendered frontend uses the existing GSAP and ScrollTrigger for media reveals and desktop parallax. Motion's JavaScript build handles selected-thumbnail animation without a React migration. Lenis smooths desktop wheel events inside the screening while the filmstrip keeps native scrolling. The supplied 720p compressed files are served with range support. No campaign performance figures are displayed.

### 6.5 About / manifesto

**Heading:** The right story travels further.  
**Copy:** We bring brands and creators together through ideas built for real conversations. From creator selection to social-first content, our focus is making brand communication feel natural, relevant and clear.

Offer a simple text link to Studio. Avoid self-awarded superlatives, unverified client totals or claims of guaranteed growth.

### 6.6 Services — restrained text-led chapter

- Influencer & creator marketing — identify relevant creators and shape campaign collaborations.
- Creative strategy — turn a brief into a narrative and content direction.
- Social-first promotional content — creator videos, product storytelling and campaign formats.
- Campaign coordination — align collaborators, deliverables, schedules and approvals.
- Campaign measurement — plan reporting using agreed, actual metrics when data is available.

Present these as the proposed BrandFlow offering and confirm delivery capability before launch. Use an editorial list with subtle thumbnail reveal rather than a stack of generic icon cards.

### 6.7 Our approach

A linear four-step timeline or simple aligned text list:

1. **Understand** — learn the brand, audience and brief.
2. **Connect** — identify suitable creators and creative directions.
3. **Create** — coordinate story, content and reviews.
4. **Amplify** — support campaign publication and measure agreed results.

Keep terminology clear; avoid overpromising services BrandFlow does not yet provide.

### 6.8 Two collaboration paths

**For brands:** Have a campaign in mind? → Start a conversation.  
**For creators:** Make content with brands that fit your voice. → Join the creator network.

Brand enquiry is the primary homepage conversion. Creator application remains clear but secondary. Both have dedicated pages and accessible mobile actions.

### 6.9 Footer

**Closing statement:** Let's make something worth watching.  
Contact, social links, navigation, privacy, copyright and approved logo. Hide unavailable email and social channels rather than showing dead links or invented addresses. During launch preparation, an approved founder LinkedIn contact can be used as a fallback until BrandFlow's official channels are available.

## 7. Dedicated campaign case study

The KoPartner page is the most important proof of execution.

1. Campaign title, short verified context and format.
2. Full portrait film in the Flow Frame theatre; accessible playback and captions.
3. Creative concept: everyday creator-led storytelling with visible product integration.
4. Visual storyboard: 3–4 approved stills demonstrating the human hook, product moment and lifestyle context. Do not use third-party venue logos as client endorsements.
5. BrandFlow contribution: list only responsibilities confirmed by the team, e.g., creator outreach, concept, coordination, filming, editing or distribution when applicable.
6. Creator credits with permission; retain the original watermark unless its owner approves removal.
7. Outcome section: published reach/engagement/views and attribution only after client-approved data, evidence and measurement period exist. Omit if unavailable; never display invented figures.
8. More work or back to work, and a clear Let's talk CTA.

## 8. Other page requirements

**Work:** A project-first editorial index. Project cards link to individual detail pages. Categories and filters are optional P2 enhancements; if only one project, omit filters.

**Services:** Explain what the brand can request, deliverables, how collaboration begins and link to enquiry. Don't publish pricing until approved.

**Studio:** One mission statement, real founders/team with approved names, photographs and roles, working approach and link to campaigns. Do not claim team size, awards or past work without evidence.

**Creators:** Explain the application and selection process, realistic expectations, deliverable review and payment terms where applicable. CTA links to the existing approved Google Form, not an invented form URL. Don't promise automatic selection. Avoid publishing personal creator contact details. Keep partner campaign suitability and age requirements appropriate to the campaign; minors should not participate in restricted products and any permitted minor involvement requires applicable guardian consent and safeguards.

**Contact:** A functional enquiry form with Name, Brand/company, Work email, Service interest, Campaign message, optional budget range and timeline, and an explicit privacy acknowledgement. Make required fields clear. On success, show an honest confirmation; on failure, retain input and make retry possible. No fake send behavior. A direct verified contact link is a fallback.

## 9. Motion and interaction specification

| Trigger | Interaction | Constraint |
|---|---|---|
| Initial render | Headline and poster gently reveal | No blocking intro; visible content without JS |
| Scroll into view | Selective staggered reveals | 250–550ms; no hidden content if scripts fail |
| Reel hover | Small play indicator response | Hover is optional, not required |
| Reel activation | Frame-to-theatre expansion | 350–600ms, accessible modal and close |
| Project hover | Poster scale up to ~1.03 or muted preview | No layout shift, stop when offscreen |
| Navigation | Short route fade or frame wipe | Back/forward and focus handled |
| Link hover/focus | Underline or subtle state | Focus is as visible as pointer hover |
| Mobile scroll | Native scrolling or tested lightweight enhancements | Do not pin many screens or hijack gestures |
| Reduced-motion setting | Direct changes, poster instead of motion preview | All actions fully available |

Use CSS transforms and opacity for most motion. Use GSAP + ScrollTrigger for isolated editorial reveals and advanced frame transitions; use Lenis only for desktop smooth scrolling if tested and only when the visitor hasn't requested reduced motion. Use Framer Motion for route/dialog transitions only where it adds value; avoid two animation engines controlling the same properties. Avoid custom-cursor replacements for essential interaction, WebGL-heavy backgrounds, animated gradients, incessant marquees, and long forced intro sequences. A video-led website already has plenty of motion.

## 10. Technical architecture

Recommended implementation (not yet built):

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (with shared design tokens), server-rendered marketing pages.
- **Animation:** CSS, GSAP/ScrollTrigger, optional Lenis, optional Framer Motion as scoped above. Client components only where interaction is needed; cleanup scroll triggers and listeners on navigation.
- **Content:** Start with typed local project data or MDX in Git; introduce a small CMS only when non-technical publishing becomes necessary. Use approved content gates.
- **Backend:** Next.js route handler/server action to validate and record contact enquiries. Supabase PostgreSQL is an optional low-overhead persistence layer with server-only credentials and authenticated team access. Do not expose collected leads to the public.
- **Creator registration:** External approved Google Form; no clone of its questions needed at MVP.
- **Media:** Serve optimized poster images with next/image or equivalent. Host full approved video on controlled storage/CDN or streaming service; provide browser-compatible MP4, with adaptive delivery if volume warrants. Support byte-range seeking. Full source should not be downloaded on initial page load. Preview is a small muted derivative; preserve original campaign source separately.
- **Deployment:** Vercel or another configured Next.js host; custom domain, HTTPS, environment secrets, production and staging deployments.
- **Monitoring:** Privacy-aware analytics, error monitoring, server logs with minimal personal data. No analytics data claim without verification.

### Suggested component architecture

```
app/
  page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  services/page.tsx
  about/page.tsx
  creators/page.tsx
  contact/page.tsx
  privacy/page.tsx
  api/enquiry/route.ts
components/
  Header.tsx
  Menu.tsx
  Hero.tsx
  FlowFrame.tsx
  VideoTheatre.tsx
  CampaignFeature.tsx
  WorkGrid.tsx
  ServiceList.tsx
  StudioManifesto.tsx
  CollaborationCTA.tsx
  EnquiryForm.tsx
  Footer.tsx
content/
  projects.ts
  services.ts
  site.ts
public/
  brand/       # approved BrandFlow logo and icons
  campaign/    # optimized approved posters, captions and preview
```

### Content schemas

`Campaign`: slug, title, clientName, shortDescription, category, format, durationSeconds, posterURL, previewURL?, fullVideoURL, captionsURL?, contribution[], approvedCredits[], approvedResults[]?, publishedDate?, publicationStatus, permissionsConfirmed.

`Enquiry`: id, name, company, email, serviceInterest, brief, budgetRange?, timeline?, privacyAcknowledged, createdAt, status. Limit inputs, validate server-side, rate limit submissions, add accessible anti-spam protections and restrict access. Follow your posted retention and deletion process.

`SiteConfig`: approved brand logo, canonical domain, verified contact routes, social links, Google Form URL, feature flags and analytics settings.

## 11. Nonfunctional requirements and targets

- **Performance targets:** LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at 75th percentile once real field data is available; use mobile lab tests as launch proxies, not proof of field compliance.
- Use poster-first loading, compressed responsive AVIF/WebP images, defer noncritical animations and analytics, avoid unnecessary JS. Aim for initial hero poster <= 250KB and short preview <= 1.5MB where quality allows. No full-film preload.
- **Responsive:** Test 320, 375, 390, 768, 1024, 1440 and 1920px widths; portrait/landscape mobile; no layout overflow. No content depends exclusively on hovering.
- **Accessibility:** Aim for WCAG 2.2 AA; semantic landmarks, logical headings, contrast, focus order, keyboard controls, meaningful alt text and skip link. Caption dialogue and meaningful audio when present; consider transcript. Include reduced-motion treatment.
- **SEO:** Unique page titles/descriptions, canonical URLs, sitemap, robots directives, Open Graph images and truthful Organization/VideoObject structured data where metadata and eligibility are available. No fabricated review or ratings schema.
- **Privacy and security:** HTTPS, input validation, rate limiting, least-privilege secrets, stated data use/retention, accessible consent where necessary, no unapproved self-hosted campaign assets or audio. Verify client, creator, music, image and video usage rights before public launch.
- **Availability:** Core pages render even if video, analytics or animation fails; clear poster and links remain. Avoid blocking third-party embeds.

## 12. Launch acceptance criteria (P0)

- [ ] Approved logo, copy and consistent light editorial design across all P0 pages.
- [ ] Homepage identifies the agency and provides a visible campaign CTA above the fold.
- [ ] Watch reel opens the actual approved video; portrait is correctly maintained; close, pause, seek, captions and fullscreen work where available.
- [ ] Reduced motion and keyboard-only journeys are usable; modal focus restores and page scroll unlocks.
- [ ] Real KoPartner case study contains approved context, stills and credits; no fake metrics, fake client logos or unverified responsibilities.
- [ ] Work, Services, Studio, Creators and Contact paths resolve and work on desktop and mobile.
- [ ] Creator CTA opens the real approved Google Form; brand enquiry validates, persists/sends through a configured backend and offers honest feedback.
- [ ] No placeholder contact addresses, dead social links or publishable filler pages.
- [ ] Initial render never downloads the entire campaign film; poster fallback is functional.
- [ ] Manual visual checks at mobile/tablet/desktop; no overlaps, clipped text, inaccessible controls or unexpected scroll locking.
- [ ] Test keyboard, reduced motion, low bandwidth, autoplay denial, media error, form validation, duplicate submission, network failure and navigation back/forward.
- [ ] All public assets, audio and case study facts cleared by responsible owners; privacy content reviewed.
- [ ] SEO/share preview metadata and analytics events verified before public launch.

## 13. Analytics plan

Track page view (privacy-aware), hero_reel_open, video_play, video_25/50/75/complete (once per session per film), work_open, brand_enquiry_start, brand_enquiry_success, creator_apply_click, and optionally verified creator submission where consent and integration permit. Do not count an external form click as an application. Do not send contact fields or other personal information to analytics. Establish baseline traffic and conversion, then set targets.

## 14. Delivery plan and scope

| Phase | Output |
|---|---|
| 1. Content readiness | Logo, permissions, campaign brief, credits, approved footage, poster, captions, creator form and contact destination |
| 2. Experience design | Desktop/mobile wireframes for homepage and case study; typography and motion prototypes |
| 3. MVP development | Shared layout, all P0 routes, Flow Frame player, campaign data, working enquiry and creator link |
| 4. QA & deployment | Real device verification, accessibility, media optimization and functional form tests; stage and approve |
| 5. Growth | More approved campaigns, genuine metrics, expanded work index, commissioned agency showreel, optional CMS and articles |

Suggested effort: roughly 2–3 focused weeks for a small development team, depending on rights clearance, content availability, scope and review cycles. This is a planning assumption, not a committed deadline.

**Out of scope for MVP:** Creator login/dashboard, brand portal, automated influencer sourcing, payments, marketplace, CRM integrations beyond approved enquiry handling, advanced WebGL, an agency-wide montage made from imaginary campaigns, and auto-generated performance statistics. Add these only to solve a validated need.

## 15. Developer implementation brief

Build an original BrandFlow multi-page portfolio, not a Cuberto or BASIC/DEPT replica. The website must feel like a contemporary creative studio with strong typography, off-white canvas, actual creator-led campaign imagery, ink-black video theatre and a measured orange accent. Lead with the real KoPartner collaboration. The homepage is a gateway to work, not a sales dashboard. Create one excellent campaign experience instead of filling the site with fabricated examples. Use portrait-conscious video rendering, accessible play and close controls, real routing, a real brand enquiry workflow and an approved creator form link. Visual motion must be refined and optional. Implement and test the acceptance criteria before publication.

### Final inputs required from BrandFlow before launch

- Original approved logo (preferably SVG or transparent PNG) and final tagline approval.
- Confirm the exact KoPartner collaboration scope, permission to publish, client/creator credits and optional real campaign results.
- Original/approved campaign footage and any required caption transcript or cleared soundtrack; approval to use derivative thumbnails and previews.
- Working BrandFlow Google Form URL for creators, verified enquiry email or configured backend destination, official social links or approved temporary founder contact.
- Team founder names/roles/photos, confirmed services and any approved additional campaign assets.
- Approved domain, privacy policy information and data handling process.

**Note:** This PRD proposes the design, content and technology. It does not claim that a website has been implemented, footage edited, rights verified, or campaign outcomes measured.


## Responsive Design & Section-Specific Behavior

The BrandFlow website must deliver a premium, device-specific experience across all screen sizes. Mobile layouts should be intentionally designed rather than compressed versions of desktop layouts.

### 1. Responsive Breakpoints

- Small mobile: 320px–479px
- Mobile: 480px–767px
- Tablet: 768px–1023px
- Desktop: 1024px–1439px
- Large desktop: 1440px and above

Use fluid typography with CSS `clamp()`, responsive spacing, flexible containers and adaptive grids.

### 2. Navigation

**Desktop**
- Minimal horizontal navigation.
- Animated hover states and magnetic CTA interactions.
- Smooth transitions between pages.

**Tablet**
- Reduced navigation spacing.
- Switch to a compact menu when required.

**Mobile**
- Hamburger menu with an animated full-screen overlay.
- Large, touch-friendly navigation links.
- Disable cursor-dependent effects.
- Prevent background scrolling while the menu is open.

### 3. Hero Section

**Desktop**
- Oversized editorial typography.
- Cinematic video or interactive visual composition.
- Layered elements and subtle parallax effects.

**Tablet**
- Reduce typography and animation complexity.
- Maintain balanced proportions between text and visuals.

**Mobile**
- Stack content vertically.
- Prioritize headline, description and primary CTA.
- Use optimized video or static image fallbacks.
- Avoid forced full-screen heights and clipped typography.

### 4. Creator Showcase

**Desktop**
- Three or four-column creator grid.
- Varied editorial layouts with featured creator cards.
- Hover-based profile previews and subtle image transitions.

**Tablet**
- Two-column creator grid.
- Maintain consistent image proportions.

**Mobile**
- Single-column featured cards or two-column compact cards.
- Optional swipeable creator collections with scroll snapping.
- Display essential creator information without requiring hover.
- Maintain readable names, follower counts and profile links.

### 5. Campaign Highlights

**Desktop**
- Alternating image-and-text layouts.
- Large campaign imagery with editorial typography.
- GSAP-powered scroll reveals and controlled parallax.

**Tablet**
- Simplified split layouts with reduced spacing.

**Mobile**
- Stack campaign visuals above descriptions.
- Keep campaign objectives and verified results clearly visible.
- Replace pinned scroll animations with natural vertical scrolling.

### 6. Reels & Video Showcase

**Desktop**
- Curated video grid with controlled hover previews.
- Support vertical 9:16 video formats.

**Tablet**
- Two-column video layout or horizontal carousel.

**Mobile**
- Swipeable video carousel with visible navigation indicators.
- Tap-to-play functionality.
- Lazy-load videos and avoid simultaneous autoplay.
- Preserve aspect ratios without cropping important content.

### 7. Services Section

**Desktop**
- Interactive service cards or editorial accordion layouts.
- Animated visual previews.

**Tablet**
- Two-column service layout.

**Mobile**
- Single-column cards or expandable accordions.
- All essential information must remain accessible without hover.

### 8. Statistics & Brand Partners

**Desktop**
- Horizontal statistics layout.
- Subtle animated counters and partner logo marquee.

**Tablet**
- Two-column statistics grid.

**Mobile**
- Compact two-column grid or vertically stacked metrics.
- Slower, lightweight logo animations.
- Display only verified campaign statistics.

### 9. Contact & CTA Section

**Desktop**
- Split layout with strong typography and contact form.
- Interactive CTA hover effects.

**Mobile**
- Vertically stacked content.
- Full-width form fields and primary buttons.
- Minimum 44px touch targets.
- Clear validation messages and accessible labels.

### 10. Footer

**Desktop**
- Multi-column layout with navigation, social links and contact information.

**Tablet**
- Two-column layout.

**Mobile**
- Stacked sections or expandable navigation groups.
- Clearly visible contact information and social links.

### 11. Responsive Animation Strategy

- Use Lenis for smooth scrolling on supported devices while preserving natural touch scrolling.
- Use GSAP ScrollTrigger with breakpoint-specific configurations through `gsap.matchMedia()`.
- Use Framer Motion for component transitions and lightweight interactions.
- Disable custom cursors, magnetic effects and hover-dependent interactions on touch devices.
- Reduce parallax intensity and remove unnecessary pinned sections on mobile.
- Use Three.js or React Three Fiber selectively, with static fallbacks for low-performance devices.
- Respect `prefers-reduced-motion`.
- Prevent conflicts between animation libraries.

### 12. Responsive Acceptance Criteria

- No unintended horizontal scrolling at any supported breakpoint.
- No overlapping text, clipped content or broken layouts.
- No essential functionality dependent exclusively on hover.
- Consistent visual hierarchy across devices.
- Optimized image and video loading.
- Accessible keyboard navigation and touch interactions.
- Target Lighthouse mobile performance of 90+ where practical.
- Target Core Web Vitals: LCP ≤ 2.5s, CLS ≤ 0.1 and INP ≤ 200ms.

Test the implementation at widths of 320px, 375px, 390px, 768px, 1024px, 1440px and 1920px.

The mobile experience must receive the same design attention as the desktop experience, maintaining BrandFlow's premium creative identity without sacrificing usability or performance.

The animation libraries and multi-video layouts above are options for future content. The current single-film release uses native scrolling, CSS transitions, a still gallery and on-demand playback. Performance figures are measurement targets.

## Creator archive

The homepage and Creators page share a warm-white editorial archive for Azmat Ali, Anushri, Sujata, Ravinder Singh and Altaf Shaikh. The section pins on desktops at 1200px and above using GSAP ScrollTrigger. Scroll and chapter buttons advance and reverse the same sequence. Tablet, mobile, reduced-motion and dependency-failure layouts show all chapters in document order.

The archive uses existing Instagram portraits and verified covers. Azmat and Anushri have two selectable covers linked to their original Reels. Sujata has two selectable Reel covers and a photo from her public Instagram posts. Keep filming, usage permission and media approval records before adding hosted clips. Approved video assets, larger portraits, additional photographs and verified view counts remain content inputs. Current playback opens on Instagram. Native scrolling and CSS control the supporting interactions within the existing server-rendered site.


### Studio to creator archive

The homepage places the revised Art of Influence sculpture directly before the archive on the same warm-white canvas. The supplied Studio animation provides the larger logo poses and the final Grow composition. Desktop visitors can scroll or choose a named chapter beside the caption. The Studio remains readable as four chapters on mobile and with reduced motion enabled.

The archive uses a reversible GSAP scroll playhead. The current chapter fades out before the next chapter fades in, so headings and metadata never overlap. Creator names sit beside the media with room for every letter. Featured photography and Reel covers are distinct. All chapters use the same desktop composition with profile information on the left, photography in the center and Reels on the right. Chapters with a small profile portrait keep it close to source size and show a direct Instagram Reels link in the right column. The source portraits are small Instagram images. Replace them with higher-resolution approved portraits when available. Reel covers open on Instagram until approved video files are supplied.

The archive uses DM Serif Display for creator names and Manrope for metadata. Azmat’s main visual is a Reel still from DhhW-8ERdq8, and the alternate visible cover is DhiLG8GvNEw. Anushri’s main visual comes from carousel Dha9JmgI179. Sujata’s feature comes from [post DhkvP31n9OF](https://www.instagram.com/_sssujataaa_/p/DhkvP31n9OF/). Her two Reel covers link to [DhOMzZKNOzT](https://www.instagram.com/_sssujataaa_/reel/DhOMzZKNOzT/) and [DhO7Vo7t-Of](https://www.instagram.com/_sssujataaa_/reel/DhO7Vo7t-Of/), displayed at 94K and 18.4K views on Instagram on 30 December 2026.

Ravinder Singh and Altaf Shaikh each have a feature image and two selectable public Instagram Reel covers. The chosen Reels displayed 197M and 251K views for Ravinder and 39M and 646K for Altaf on 30 December 2026.

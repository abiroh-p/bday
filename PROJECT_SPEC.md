# 🌌 Project Spec: "Under the Stars" — Cinematic Birthday Experience

A production-ready, Azure-deployable interactive birthday website built with Next.js. This document is the single source of truth for implementation — hand this directly to Codex/an engineering agent.

---

## 1. Project Summary

Build an **unforgettable, premium-quality interactive birthday website** that feels like a cinematic emotional storytelling experience rather than a static webpage — comparable in polish to Apple product pages, Awwwards-winning sites, Stripe landing pages, Linear.app, and modern Framer sites.

The visitor should feel like they are walking through memories beneath a beautiful night sky, scrolling through a movie-like narrative that ends in a memorable surprise.

**Non-negotiables:**
- No generic/basic birthday template. This is a full storytelling experience.
- Every animation must have narrative purpose — prioritize emotional storytelling over effect-spam.
- Must build cleanly with `npm run build` and deploy without extra config to **Azure Static Web Apps** or **Azure App Service**.
- Lighthouse scores > 90 across Performance, Accessibility, Best Practices, SEO.

---

## 2. Tech Stack (Locked)

| Layer | Choice |
|---|---|
| Framework | Next.js (latest, **App Router**) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Scroll-based animation | GSAP + ScrollTrigger |
| Smooth scroll | Lenis |
| Icons | React Icons |
| Optional micro-animations | Lottie (lazy-loaded, only if lightweight) |
| Images | `next/image` exclusively |
| Hosting target | Azure Static Web Apps (preferred) or Azure App Service — no code changes required to switch between them |

**Dependency rule:** Avoid packages known to break Azure builds (native bindings requiring build tools not present in Azure's build image, packages requiring server-only Node APIs incompatible with static export, etc.). Prefer well-maintained, pure-JS/TS packages. Pin exact versions in `package.json` (no floating `^`/`~` on animation-critical libs) to avoid breaking changes during Azure CI builds.

---

## 3. Folder Structure

```
birthday-experience/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                  # composes all sections
│   ├── globals.css
│   └── loading.tsx
├── components/
│   ├── loader/
│   │   └── StarLoader.tsx
│   ├── cursor/
│   │   └── GlowCursor.tsx
│   ├── background/
│   │   ├── NightSky.tsx          # stars, shooting stars, nebula
│   │   ├── FloatingParticles.tsx # fireflies, dust, petals
│   │   └── AuroraGradient.tsx
│   ├── sections/
│   │   ├── IntroSection.tsx
│   │   ├── MemoryBalloons.tsx
│   │   ├── JourneyTimeline.tsx
│   │   ├── MemoryWall.tsx
│   │   ├── ReasonsFlipCards.tsx
│   │   ├── FunnyChat.tsx
│   │   ├── WishConstellation.tsx
│   │   ├── FloatingQuotes.tsx
│   │   ├── BirthdayCake.tsx
│   │   ├── FinalLetter.tsx
│   │   └── LastSurprise.tsx
│   ├── ui/
│   │   ├── GlowButton.tsx
│   │   ├── GlassCard.tsx
│   │   ├── TypewriterText.tsx
│   │   └── SoundToggle.tsx
│   └── effects/
│       ├── Confetti.tsx
│       ├── Fireworks.tsx
│       ├── HeartParticles.tsx
│       └── StarFormation.tsx     # forms text out of stars for finale
├── hooks/
│   ├── useLenis.ts
│   ├── useScrollTrigger.ts
│   ├── useSound.ts
│   └── useReducedMotion.ts
├── lib/
│   ├── content.ts                # ⭐ ALL customizable copy/photos/names live here
│   ├── constants.ts
│   └── utils.ts
├── public/
│   ├── images/                   # placeholder folders, see §9
│   ├── audio/
│   └── fonts/
├── types/
│   └── content.ts
├── .env.example
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── staticwebapp.config.json      # Azure SWA routing/config
├── README.md
└── package.json
```

**Architecture rules:**
- No inline styles — Tailwind utility classes or CSS modules only.
- No repeated markup — extract shared UI into `components/ui/`.
- All personal content (name, dates, photos, messages, quotes, reasons, chat messages, wishes) lives in `lib/content.ts` as a single typed config object — nothing hardcoded inside components. This is the ONE file a non-technical person edits to customize the whole site.
- Every animated background/particle component must respect `prefers-reduced-motion` via `useReducedMotion.ts`.

---

## 4. Design System

**Theme:** Magical night. Dreamy, elegant, warm, soft, emotional, modern.

**Colors**
- Background: Deep Midnight `#050816`
- Accents: Purple, Pink, Gold, Soft Blue, Lavender, White
- Use glowing gradients, glassmorphism (`backdrop-blur` + translucent surfaces), soft shadows, blur, depth
- Never harsh/saturated colors — everything glows softly

**Typography**
- Elegant serif or refined display font for headlines (e.g., a warm script/serif pairing)
- Clean sans-serif for body text
- Generous letter-spacing and line-height for a premium feel

**Motion principles**
- Smooth easing curves only (no linear, no abrupt cuts)
- Fade, blur, scale, rotation, parallax, floating — used purposefully per section
- Every scroll transition should feel like a scene change in a film
- Target 60fps; use `will-change`, `transform`/`opacity` animations only where possible, avoid layout-thrashing properties

---

## 5. Global Systems

### 5.1 Loader
- Black screen → stars slowly appear → loading animation plays
- On complete: a single glowing star falls, screen slowly reveals Intro section
- Implement as `app/loading.tsx` + a `StarLoader` component gating first paint

### 5.2 Background (persistent across whole site)
- Animated night sky: twinkling stars, shooting stars, moving clouds, floating glowing particles, moonlight glow, distant nebula effect, subtle parallax
- Should be a fixed/sticky layer (`NightSky.tsx`) rendered once in `layout.tsx`, with intensity/color shifting subtly per section (e.g., darker + more stars during Wish Constellation)
- Additional ambient layer: floating petals, sparkles, dust particles, fireflies, soft fog, moving gradients, animated aurora (`FloatingParticles.tsx`, `AuroraGradient.tsx`)
- Use canvas or lightweight SVG/CSS particles — NOT heavy WebGL/three.js unless performance budget clearly allows it. Prioritize Lighthouse score.

### 5.3 Custom Cursor
- Glowing custom cursor, leaves a trailing sparkle
- Desktop only; disabled on touch devices
- Component: `GlowCursor.tsx`

### 5.4 Sound
- Background ambient piano loop
- Hover sounds, page/section transition sounds, balloon pop, firework burst, cake celebration sound
- Global mute/unmute toggle (`SoundToggle.tsx`), persists user preference in-memory (no localStorage requirement, but may use it since this is a real deployed site, not a Claude artifact)
- Autoplay must be gesture-triggered (comply with browser autoplay policies) — tie audio start to the "Begin Our Journey" click

### 5.5 Smooth Scroll & Scroll Animation
- Lenis for buttery smooth scrolling, wired through `useLenis.ts`
- GSAP ScrollTrigger drives section-level cinematic transitions (fade/blur/scale/rotate/parallax)
- Framer Motion drives component-level micro-interactions (hover, tap, viewport-enter)

---

## 6. Section-by-Section Spec

### Section 0 — Intro
- Opens in complete darkness; tiny stars appear one by one
- Ambient piano begins (on first user gesture)
- Typewriter animation, paced with pauses:
  1. "Hey..."
  2. "There is someone really special..."
  3. "And today..."
  4. "is her birthday."
- Glowing title fades in: **"Happy Birthday, {Name}"**
- Subtext: today's date
- Floating sparkles around the text
- Glowing CTA button: **"Begin Our Journey →"** → smooth cinematic scroll to Section 1

### Section 1 — Floating Memory Balloons
- Dozens of balloons rise slowly (looping, staggered, varied speed/drift)
- Some balloons are interactive "memory" balloons: click → opens modal/card with photo + caption + small animation
- Some balloons release confetti or stars on click; some play a small sound
- Data-driven from `content.ts` (`memories[]` array: image, caption, effect type)

### Section 2 — Our Journey (Timeline)
- Elegant vertical timeline, alternating left/right layout
- Milestones animate into view on scroll (GSAP ScrollTrigger)
- Default milestone set (customizable): We met → First selfie → Late-night conversations → Crazy adventures → Countless laughs → Today
- Each node: photo, description, animated connector line, glowing node marker

### Section 3 — Memory Wall
- Scrapbook aesthetic: polaroid cards "taped" at slight rotations, paper texture background
- Each photo randomly rotated a few degrees on load
- Hover: zoom, shadow lift, tilt, caption slides upward
- Responsive masonry/grid layout

### Section 4 — Reasons You're Amazing
- Up to 50 interactive 3D flip cards (data-driven length, default a manageable subset like 12–20 with easy extension in `content.ts`)
- Front: ♡ "Click Me" · Back: a heartfelt reason
- Cards animate in on viewport entry, gentle hover glow, subtle idle floating motion
- Use CSS 3D transforms (`perspective`/`rotateY`) for the flip, Framer Motion for entrance/idle

### Section 5 — Funny Conversations
- Recreated messaging UI: animated chat bubbles, typing indicator, messages appearing sequentially
- Voice-note bubble animation (waveform, no real audio required unless provided), reaction emojis, read receipts
- Content-driven from `content.ts` (`chatMessages[]`: sender, text/type, timestamp, reaction)

### Section 6 — Wish Constellation
- Sky darkens further; stars animate connecting into constellation shapes
- Each constellation is clickable → reveals a birthday wish (glass card overlay)
- Content-driven from `content.ts` (`wishes[]`: constellation points/shape id, wish text)

### Section 7 — Floating Quotes
- Inspirational quotes float slowly upward inside glass cards with ambient particles around them
- Content-driven from `content.ts` (`quotes[]`)

### Section 8 — Birthday Cake (Centerpiece)
- Realistic-feeling layered cake illustration (SVG/CSS), animated flickering candle flames with soft glow
- Button: **"Blow the Candles"**
- On click, sequence: candles extinguish → smoke wisp animation → confetti explosion → fireworks → balloons released → background music shifts/swells → subtle screen shake → camera zoom effect
- This is the emotional peak before the final letter — pace the animation sequence generously (don't rush it)

### Section 9 — Final Letter
- Handwritten-style letter, paper "unfolds" on scroll into view
- Ink writing animation (text reveals as if being written live — SVG stroke animation or progressive reveal)
- Signature animation at the end
- Content-driven from `content.ts` (`letter: { body, signature }`)

### Section 10 — Last Surprise (Finale)
- Button appears: **"One Last Surprise 🎁"**
- On click: entire site fades to black
- Stars gather and form text: **"Happy Birthday, {Name}"**
- Stars rearrange to form: **"Thank you for being the most amazing {relationship}."**
- Finally, a glowing heart forms from stars
- Everything slowly fades to a soft, warm close (return to a calm final state, not an abrupt cutoff)
- Implement via `StarFormation.tsx` — canvas-based particle system where individual stars animate from scattered positions to text-outline/heart-outline target positions

---

## 7. Micro-Interactions

- **Buttons:** hover scale, glow, ripple on click, subtle magnetic cursor-follow effect
- **Images:** tilt-on-hover, dynamic shadow, scale
- **Cards:** spring-based bounce entrance, floating idle motion
- All micro-interactions built with Framer Motion `whileHover`/`whileTap`/`variants`; keep transitions under ~300ms for responsiveness, longer (600ms+) for cinematic section transitions

---

## 8. Accessibility & Responsiveness

- Fully responsive: desktop, tablet, mobile — animations preserved but complexity/particle count reduced on smaller/lower-power devices
- Respect `prefers-reduced-motion`: provide a reduced-motion fallback (crossfades instead of complex transforms, particles reduced/disabled)
- Sufficient color contrast for all text over glowing/dark backgrounds
- Keyboard navigable interactive elements (balloons, flip cards, constellation points, buttons) with visible focus states
- Semantic HTML structure; alt text for all images (sourced from `content.ts`)
- ARIA labels on custom controls (sound toggle, custom cursor doesn't replace native cursor semantics)

---

## 9. Content & Customization

All customizable content — names, dates, photos, memory captions, timeline milestones, reasons, chat messages, wishes, quotes, letter text — lives in **`lib/content.ts`** as a single typed export, so the whole experience can be personalized by editing one file.

Example shape:

```ts
export const siteContent = {
  recipientName: "REPLACE_ME",
  relationship: "REPLACE_ME (e.g. best friend, sister)",
  birthdayDate: "REPLACE_ME",
  memories: [
    { id: "1", image: "/images/memories/placeholder-1.jpg", caption: "REPLACE_ME" },
  ],
  timeline: [
    { title: "We met", description: "REPLACE_ME", image: "/images/timeline/placeholder-1.jpg" },
  ],
  reasons: ["REPLACE_ME"],
  chatMessages: [{ sender: "you", text: "REPLACE_ME", type: "text" }],
  wishes: [{ id: "1", text: "REPLACE_ME" }],
  quotes: ["REPLACE_ME"],
  letter: { body: "REPLACE_ME", signature: "REPLACE_ME" },
} as const;
```

Placeholder image folders (`public/images/memories/`, `/timeline/`, `/wall/`) should include clearly named placeholder assets (or a README noting expected filenames/dimensions) so a non-technical user knows exactly what to swap in.

---

## 10. Performance & SEO

- All images via `next/image` with proper `sizes`, lazy loading, and compressed source assets (WebP preferred)
- Dynamic `import()` with `next/dynamic` for heavy/below-the-fold sections (Wish Constellation, Star Formation finale, Lottie assets) to reduce initial bundle
- Code-split per section where sensible
- Minimize particle/canvas work on initial paint; defer non-critical background effects until after loader
- Metadata via Next.js `metadata` API in `app/layout.tsx` (title, description, OG tags)
- Target Lighthouse ≥ 90 on Performance, Accessibility, Best Practices, SEO

---

## 11. Azure Deployment Requirements

- Must build successfully via `npm run build` with **no manual post-build steps**
- No dependency on Node APIs incompatible with static hosting if targeting Azure Static Web Apps (prefer static export or hybrid rendering compatible with SWA's Next.js support)
- Include `staticwebapp.config.json` with correct routing fallback for the App Router (SPA-style fallback to `/` or Next's SWA-recommended config)
- Also support Azure App Service deployment (Node runtime) without code changes — document both paths
- No secrets required for core functionality; `.env.example` should list any optional integrations (e.g., analytics) as opt-in, never required for build/run
- Avoid native-binding npm packages that commonly fail in Azure's Oryx build environment (e.g., avoid `node-sass`, prefer Tailwind; avoid `sharp`-dependent custom image pipelines beyond what `next/image` needs by default — verify `sharp` installs cleanly in Azure Oryx or provide a fallback)

---

## 12. Deliverables

1. Full Next.js + TypeScript source code implementing all sections above
2. `README.md` covering: project overview, local setup, available scripts, folder structure explanation, how to customize content (`lib/content.ts` and `public/images`)
3. **Deployment instructions** in README (or separate `DEPLOYMENT.md`) covering:
   - Azure Static Web Apps deployment (via GitHub Actions or Azure CLI, using Student subscription)
   - Azure App Service deployment as an alternative path
   - Required build command / output directory settings for each
4. `.env.example` with any optional environment variables clearly documented (should be empty/minimal if no external services are required)
5. `staticwebapp.config.json` preconfigured for Azure SWA
6. Clean, typed, componentized, commented codebase — no placeholder logic left unfinished, only placeholder *content* (photos/text) clearly marked as such

---

## 13. Definition of Done

- [ ] `npm run build` succeeds with zero errors/warnings
- [ ] All 11 sections implemented and scroll-linked per spec
- [ ] Global background (night sky + particles), loader, custom cursor, and sound system all working
- [ ] `lib/content.ts` is the single edit point for all personal content
- [ ] Responsive on mobile/tablet/desktop; reduced-motion fallback works
- [ ] Lighthouse scores ≥ 90 across all four categories
- [ ] Deploys cleanly to Azure Static Web Apps AND Azure App Service with documented steps
- [ ] README + deployment docs + env template included

# AMETHYST WEBSITE - COMPLETE CODEBASE & DESIGN SYSTEM BUNDLE

> **Target Model:** Gemini (Argon / 2.0 / 1.5 Pro / Flash / Advanced)
> **Goal:** Comprehensive visual & UX elevation: typography, micro-interactions, layout polish, color harmony, glassmorphism, responsive behavior, and modern aesthetics.
> **Project Context:** Amethyst — Personal Autonomous AI Operating System (Local-first, zero-telemetry, private).

---

## 🎯 SYSTEM PROMPT FOR GEMINI:
You are an elite principal UI/UX designer and frontend engineer specializing in award-winning web design (Awwwards, Apple, Linear, IntegratedBio, Stripe, and Vercel design aesthetic).

Your objective is to deeply analyze, critique, and provide concrete visual improvements for the Amethyst website components and stylesheets below:
1. **Visual Polish & Depth**: Implement rich aesthetics, subtle glassmorphism, ambient glow, refined borders (1px border-white/10 or dark/0.06), and balanced negative space.
2. **Typography & Rhythm**: Elevate the editorial Montserrat + Inter pairing, improving heading leading, tracking, optical scale, and contrast.
3. **Motion & Micro-interactions**: Smooth hover transitions, tactile button physics, refined enter states with spring curves, and delightful interactive states.
4. **Color Harmony**: Balance the signature Amethyst `#873FFF` purple, electric lime `#D5F278`, deep obsidian `#181F2F`, and clean canvas `#F7F7F5`.
5. **Component Redesigns**: Provide improved drop-in replacements for any component, focusing on Hero, Interactive Demos, Cards, Terminal, and Navbars.

When suggesting improvements, provide clear rationale and drop-in code replacements for the modified CSS and JSX files.

---

## 📋 TABLE OF CONTENTS

1. [DESIGN SYSTEM SPECIFICATION (`AGENTS.md`)](#agents-md)
2. [PACKAGE CONFIGURATION (`package.json`)](#package-json)
3. [GLOBAL CSS & DESIGN TOKENS (`src/index.css`)](#src-index-css)
4. [APP & WORKBENCH STYLING (`src/App.css`)](#src-app-css)
5. [MODULE CSS: IN-VIEW TITLE (`src/components/ui/in-view-title.module.css`)](#src-components-ui-in-view-title-module-css)
6. [MODULE CSS: TEXT REVEAL (`src/components/ui/text-reveal.module.css`)](#src-components-ui-text-reveal-module-css)
7. [MAIN APP CONTAINER (`src/App.jsx`)](#src-app-jsx)
8. [NAVIGATION BAR (`src/components/Navbar.jsx`)](#src-components-navbar-jsx)
9. [HERO & ABOUT ORCHESTRATION (`src/components/HeroAboutExperience.jsx`)](#src-components-heroaboutexperience-jsx)
10. [PAGE TRANSITIONS (`src/components/SectionTransition.jsx`)](#src-components-sectiontransition-jsx)
11. [SKY GRADIENT WEBGL/CSS CANVAS (`src/components/SkyGradient.jsx`)](#src-components-skygradient-jsx)
12. [ATMOSPHERIC HORIZON TRANSITION (`src/components/transitions/AtmosphericHorizon.jsx`)](#src-components-transitions-atmospherichorizon-jsx)
13. [SECTION: ABOUT INTRO & METRICS (`src/components/sections/AboutIntroSection.jsx`)](#src-components-sections-aboutintrosection-jsx)
14. [SECTION: PRODUCT STORY & CORE VALUE (`src/components/sections/ProductStorySection.jsx`)](#src-components-sections-productstorysection-jsx)
15. [SECTION: LIVE DEMO & PLAYGROUND (`src/components/sections/LiveDemoSection.jsx`)](#src-components-sections-livedemosection-jsx)
16. [SECTION: INTEGRATIONS & CONNECTIVITY (`src/components/sections/ConnectsToAppsSection.jsx`)](#src-components-sections-connectstoappssection-jsx)
17. [SECTION: HOW IT WORKS ARCHITECTURE (`src/components/sections/HowItWorksSection.jsx`)](#src-components-sections-howitworkssection-jsx)
18. [SECTION: CUSTOMER STORIES & BENCHMARKS (`src/components/sections/CustomerStoriesSection.jsx`)](#src-components-sections-customerstoriessection-jsx)
19. [SECTION: FAQ ACCORDION (`src/components/sections/FaqSection.jsx`)](#src-components-sections-faqsection-jsx)
20. [SECTION: INSTALL & QUICKSTART CLI (`src/components/sections/InstallSection.jsx`)](#src-components-sections-installsection-jsx)
21. [SECTION: MEET YOUR FIRST BOT / AI WORKER (`src/components/sections/MeetYourFirstBotSection.jsx`)](#src-components-sections-meetyourfirstbotsection-jsx)
22. [SECTION: MEET THE TEAM / FOUNDERS (`src/components/MeetTheTeam.jsx`)](#src-components-meettheteam-jsx)
23. [PAGE: 404 NOT FOUND (`src/components/NotFound.jsx`)](#src-components-notfound-jsx)
24. [POPOVER: TABLE OF CONTENTS HUD (`src/components/contents/ContentsPopover.jsx`)](#src-components-contents-contentspopover-jsx)
25. [DATA: TABLE OF CONTENTS SECTIONS (`src/components/contents/contentsData.jsx`)](#src-components-contents-contentsdata-jsx)
26. [VISUALS: INVESTORS & LOGOS (`src/components/InvestorVisuals.jsx`)](#src-components-investorvisuals-jsx)
27. [VISUALS: SHIMMER PLACEHOLDERS (`src/components/ShowcaseShimmer.jsx`)](#src-components-showcaseshimmer-jsx)
28. [UI PRIMITIVE: ORGANIC BUTTON (`src/components/ui/OrganicButton.jsx`)](#src-components-ui-organicbutton-jsx)
29. [UI PRIMITIVE: ORGANIC CARD (`src/components/ui/OrganicCard.jsx`)](#src-components-ui-organiccard-jsx)
30. [UI PRIMITIVE: ORGANIC CARD SMALL (`src/components/ui/OrganicCardSmall.jsx`)](#src-components-ui-organiccardsmall-jsx)
31. [UI PRIMITIVE: BORDER BEAM (`src/components/ui/BorderBeam.jsx`)](#src-components-ui-borderbeam-jsx)
32. [UI PRIMITIVE: ANIMATED BEAM (`src/components/ui/AnimatedBeam.jsx`)](#src-components-ui-animatedbeam-jsx)
33. [UI PRIMITIVE: SHINY TEXT (`src/components/ui/AnimatedShinyText.jsx`)](#src-components-ui-animatedshinytext-jsx)
34. [UI PRIMITIVE: CANDY BUTTON (`src/components/ui/CandyButton.jsx`)](#src-components-ui-candybutton-jsx)
35. [UI PRIMITIVE: GENERATE CTA BUTTON (`src/components/ui/GenerateButton.jsx`)](#src-components-ui-generatebutton-jsx)
36. [UI PRIMITIVE: STATS COUNTER (`src/components/ui/StatsCounter.jsx`)](#src-components-ui-statscounter-jsx)
37. [UI PRIMITIVE: AMETHYST CORE SCULPTURE (`src/components/ui/AmethystCoreSculpture.jsx`)](#src-components-ui-amethystcoresculpture-jsx)
38. [UI PRIMITIVE: IN-VIEW TITLE (`src/components/ui/InViewTitle.jsx`)](#src-components-ui-inviewtitle-jsx)
39. [UI PRIMITIVE: TEXT ANIMATE (`src/components/ui/TextAnimate.jsx`)](#src-components-ui-textanimate-jsx)
40. [UI PRIMITIVE: TEXT REVEAL (`src/components/ui/TextReveal.jsx`)](#src-components-ui-textreveal-jsx)
41. [UI PRIMITIVE: SCROLL TEXT REVEAL (`src/components/ui/ScrollTextReveal.jsx`)](#src-components-ui-scrolltextreveal-jsx)
42. [UI PRIMITIVE: MORPH TEXT (`src/components/ui/MorphText.jsx`)](#src-components-ui-morphtext-jsx)
43. [UI PRIMITIVE: FAQ ACCORDION ITEM (`src/components/ui/FaqAccordion.jsx`)](#src-components-ui-faqaccordion-jsx)
44. [UI PRIMITIVE: HORIZONTAL ICONIC SKELETON (`src/components/ui/HorizontalIconicSkeleton.jsx`)](#src-components-ui-horizontaliconicskeleton-jsx)
45. [TOKENS: MOTION CURVES & TIMING (`src/components/ui/motion-tokens.js`)](#src-components-ui-motion-tokens-js)
46. [LIBRARY: UTILS & CLSX MERGE (`src/lib/utils.js`)](#src-lib-utils-js)
47. [LIBRARY: REVEAL & VIEWPORT CONFIG (`src/lib/reveal.js`)](#src-lib-reveal-js)
48. [SECTION: OVERVIEW SECTION (FULL VIEW) (`src/components/sections/OverviewSection.jsx`)](#src-components-sections-overviewsection-jsx)
49. [COMPONENT: AGENT WORKSPACE (RICH HUD) (`src/components/AgentWorkspaceSection.jsx`)](#src-components-agentworkspacesection-jsx)
50. [COMPONENT: ABOUT SECTION (EXPANDED) (`src/components/AboutSection.jsx`)](#src-components-aboutsection-jsx)
51. [COMPONENT: BUILD IN PRODUCTION HERO (`src/components/BuildInProduction.jsx`)](#src-components-buildinproduction-jsx)
52. [COMPONENT: HERO SECTION STANDALONE (`src/components/HeroSection.jsx`)](#src-components-herosection-jsx)

---


<a id="agents-md"></a>
## File 1/52: DESIGN SYSTEM SPECIFICATION
**Path:** `AGENTS.md`

```markdown
# Design System & UI Specifications

This document defines the typography, sizing scale, layout geometry, color palette, and animation tokens for the Amethyst website.

---

## 1. Typography

The design system pairs **Montserrat** (editorial display headings) with **Inter** (clean, high-legibility body and UI).

- **Google Fonts Import URL:**
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400&display=swap" rel="stylesheet" />
  ```

### Font Families
- **Primary / Display:** `Montserrat, sans-serif` (`font-heading`, CSS var: `--font-montserrat`)
- **Secondary / Body & UI:** `Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` (`font-body`, CSS var: `--font-inter`)
- **Monospace / Labels:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` (`font-mono`)

---

## 2. Type Scale & Usage Rules

| Role | Font Family | Size | Weight | Line Height | Tracking | Tailwind Classes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | Montserrat | `clamp(2.5rem, 5.5vw, 5.2rem)` | `400` / `500` (Light subtitle) | `1.04` | `-0.035em` | `font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[1.04] tracking-[-0.035em]` |
| **Section H2** | Montserrat | `2rem - 3rem` (32px - 48px) | `500` | `1.15` | `-0.025em` | `font-heading text-3xl sm:text-5xl font-medium tracking-tight` |
| **Bento Card Title H3** | Montserrat | `1.125rem - 1.25rem` (18px - 20px) | `600` | `1.25` | `-0.015em` | `font-heading text-lg sm:text-xl font-semibold tracking-tight` |
| **Editorial Subtext** | Inter | `0.875rem - 0.95rem` (14px - 15px) | `400` | `1.6` | `0` | `font-body text-sm sm:text-[15px] leading-relaxed text-white/90` |
| **Body Paragraph** | Inter | `0.875rem - 1rem` (14px - 16px) | `400` | `1.55` | `0` | `font-body text-sm sm:text-base text-white/70 leading-relaxed` |
| **Nav Links** | Inter / Mono | `0.6875rem - 0.75rem` (11px - 12px) | `500` | `1.0` | `+0.05em` | `font-mono text-[11px] sm:text-xs uppercase tracking-wider` |
| **Pill Button Labels** | Montserrat / Mono | `0.6875rem - 0.75rem` (11px - 12px) | `600` | `1.0` | `+0.1em` | `font-mono text-[11px] sm:text-xs uppercase tracking-widest` |
| **Status / Micro Badges** | Monospace | `0.625rem - 0.6875rem` (10px - 11px) | `500` | `1.0` | `+0.08em` | `font-mono text-[10px] sm:text-[11px] uppercase tracking-wider` |

### Editorial 2-Line Rule
- Hero H1 containers must maintain `max-w-5xl` to ensure the headline flows horizontally across **2 lines max** (never 4-6 lines).

---

## 3. Color Tokens

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Canvas Background** | `#F5F6F4` / `#EDEDEA` | Light off-white frame behind hero card (RGB: `247, 247, 245`) |
| **Outer Bezel Border** | `#181F2F` / `#161C2A` | Screen bezel border framing the canvas |
| **Page Outer Background** | `#0E131F` | Deep dark obsidian surrounding the framed screen |
| **Nav Capsule Background** | `#ECEEEA` | Light pill container on top navigation |
| **Nav Capsule Text** | `#181F2F` | Dark charcoal uppercase navigation text |
| **Dark Button Pill** | `#18202F` | Primary interactive buttons ("Work With Us", "Discover Amethyst") |
| **Dark Button Hover** | `#121622` / `#0E131F` | Hover state for dark buttons |
| **Accent Lime Button** | `#D5F278` | Circular arrow CTA button |
| **Amethyst Brand Purple** | `#873FFF` | Logo color & primary amethyst gemstone accent |
| **Sky Gradient Stops** | `["#B9C8F2", "#6E7FBF", "#4A5AA0", "#33406E"]` | WebGL shader palette stops |

---

## 4. Concentric Geometry & Border Radii (IntegratedBio-Aligned)

- **Canvas Frame:** `w-full h-screen bg-[#F7F7F5]`
- **Hero Stage Frame (`.background_frame`):**
  - **Desktop (>= 1025px):** `inset: 12px`, `height: calc(100lvh - 24px)`, `width: calc(100% - 24px)`
  - **Mobile (< 1025px):** `inset: 8px`, `height: calc(100lvh - 16px)`, `width: calc(100% - 16px)`
  - **Docked Corner Radius:** `20px` (`rounded-[20px]`)
  - **Overflow:** `hidden`
- **Blooming Aperture (`clip-path: inset(...)`):**
  - **Seed Capsule State:** `inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)` (exact `190px × 88px` capsule with 100% circular ends)
  - **Docked State:** `inset(calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) round 20px)`
  - **Mid-Expansion Curvature:** Interpolates smoothly from `200px` down to `20px`, ensuring corners are prominent rounded squircles across all intermediate frames and never sharp/square.
- **Interactive Button Pills:** `9999px` (`rounded-full`)

---

## 5. Animation Physics & Transitions

- **Opening Motion Duration:** `2.0s`
- **Easing Curve:** `cubic-bezier(0.85, 0, 0.15, 1)` (`expo.inOut` from IntegratedBio GSAP implementation)
- **Sequence:**
  1. Default page background is `#F7F7F5` on initial load (zero dark flicker on reload).
  2. Phase 0 (`0ms - 400ms`): Screen is completely clean off-white canvas; seed pill aperture is hidden (`opacity: 0`).
  3. Phase 1 (`400ms - 1050ms`): Centered seed capsule (`190px × 88px`, `round 200px`) smoothly fades in (`opacity: 1`), holding a poised breath.
  4. Phase 2 (`1050ms - 3050ms`): Fluid clip-path blooming begins with `expo.inOut`. Symmetrical 9-token calculation ensures continuous sub-pixel interpolation without layout reflows or square corner clamping.
  5. Phase 3 (`2200ms`): Navigation, headline, subtext, and CTA glide into place with upward stagger (`y: 16px -> 0`, `opacity: 0 -> 1`).
  6. Button Press Feedback: `transform: scale(0.97)` on `:active` with `160ms ease-out`.

```

---

<a id="package-json"></a>
## File 2/52: PACKAGE CONFIGURATION
**Path:** `package.json`

```json
{
  "name": "amethyst-website",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "@phosphor-icons/react": "^2.1.10",
    "@radix-ui/react-slot": "^1.4.0",
    "@tailwindcss/vite": "^4.3.3",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "framer-motion": "^14.0.0",
    "lenis": "^1.3.26",
    "lucide-react": "^1.52.0",
    "motion": "^14.0.0",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "tailwind-merge": "^3.7.0",
    "tailwindcss": "^4.3.3"
  },
  "devDependencies": {
    "@types/react": "^19.2.18",
    "@types/react-dom": "^19.2.7",
    "@vitejs/plugin-react": "^6.1.1",
    "oxlint": "^1.81.0",
    "puppeteer-core": "^25.13.0",
    "vite": "^8.3.0"
  }
}

```

---

<a id="src-index-css"></a>
## File 3/52: GLOBAL CSS & DESIGN TOKENS
**Path:** `src/index.css`

```css
@import "tailwindcss";

@theme {
  --font-montserrat: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-inter: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-heading: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

  /* Core Brand & Surface Tokens */
  --color-canvas: #F7F7F5;
  --color-canvas-subtle: #EFECE6;
  --color-ink: #121621;
  --color-ink-muted: #5A6275;
  --color-amethyst: #873FFF;
  --color-amethyst-deep: #5E17EB;
  --color-obsidian: #0B0D13;
  --color-obsidian-elevated: #121621;
}

:root {
  font-family: var(--font-body);
  color-scheme: light;

  /* Slower, Cinematic Luxury Easing Curves */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-cinematic: cubic-bezier(0.19, 1, 0.22, 1); /* Ultra-long, velvety tail */
  --ease-silk: cubic-bezier(0.25, 1, 0.5, 1);

  /* Architectural Breathing Room Tokens */
  --section-pad-y: clamp(7rem, 14vh, 13rem);
  --section-pad-x: clamp(1.5rem, 6vw, 6rem);
  --stage-gap: clamp(3rem, 6vw, 6.5rem);

  /* Tactile Multi-Layered Shadows */
  --shadow-ceramic: 
    0 2px 4px rgba(18, 22, 33, 0.03),
    0 12px 32px -6px rgba(18, 22, 33, 0.05),
    0 32px 64px -16px rgba(18, 22, 33, 0.06),
    inset 0 1px 0 0 rgba(255, 255, 255, 0.9);

  --shadow-obsidian-glass:
    0 1px 0 0 rgba(255, 255, 255, 0.09) inset,
    0 -1px 0 0 rgba(0, 0, 0, 0.55) inset,
    0 28px 68px -16px rgba(0, 0, 0, 0.72),
    0 0 0 1px rgba(255, 255, 255, 0.07);
}

body {
  margin: 0;
  padding: 0;
  background-color: var(--color-canvas);
  color: var(--color-ink);
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  overflow-x: clip;
}

::selection {
  background-color: rgba(135, 63, 255, 0.14);
  color: #5E17EB;
}

#root {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* --------------------------------------------------
   Spacious Layout Containers
-------------------------------------------------- */
.section-spacious {
  padding-top: var(--section-pad-y);
  padding-bottom: var(--section-pad-y);
  padding-left: var(--section-pad-x);
  padding-right: var(--section-pad-x);
}

/* --------------------------------------------------
   Typography Hierarchy
-------------------------------------------------- */
.font-heading {
  font-family: var(--font-heading);
  letter-spacing: -0.035em;
  font-optical-sizing: auto;
}

.heading-display {
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1.06;
}

.heading-section {
  font-family: var(--font-heading);
  font-weight: 600;
  letter-spacing: -0.032em;
  line-height: 1.14;
}

.font-body {
  font-family: var(--font-body);
  letter-spacing: -0.011em;
  line-height: 1.7;
}

.font-mono {
  font-family: var(--font-mono);
  font-feature-settings: "zero" 1, "ss01" 1;
}

/* --------------------------------------------------
   Glass & Tactile Surfaces (Slow, Weighty Hover Physics)
-------------------------------------------------- */
.surface-ceramic {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.76) 100%);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid rgba(24, 31, 47, 0.065);
  box-shadow: var(--shadow-ceramic);
  /* Only transition shadow & border on CSS to prevent fighting JS transform animations */
  transition: 
    box-shadow 0.85s var(--ease-cinematic),
    border-color 0.65s var(--ease-silk),
    background-color 0.65s var(--ease-silk);
}

.surface-ceramic:hover {
  border-color: rgba(135, 63, 255, 0.24);
  box-shadow: 
    0 4px 8px rgba(18, 22, 33, 0.03),
    0 24px 48px -12px rgba(135, 63, 255, 0.09),
    0 40px 80px -20px rgba(18, 22, 33, 0.08),
    inset 0 1px 0 0 rgba(255, 255, 255, 0.98);
}

.surface-obsidian {
  background: radial-gradient(130% 110% at 50% 0%, rgba(135, 63, 255, 0.14) 0%, rgba(18, 22, 33, 0.95) 58%, rgba(11, 13, 19, 0.99) 100%);
  backdrop-filter: blur(28px) saturate(190%);
  -webkit-backdrop-filter: blur(28px) saturate(190%);
  box-shadow: var(--shadow-obsidian-glass);
}

.surface-hud-pill {
  background: rgba(255, 255, 255, 0.80);
  backdrop-filter: blur(24px) saturate(200%);
  -webkit-backdrop-filter: blur(24px) saturate(200%);
  border: 1px solid rgba(24, 31, 47, 0.075);
  box-shadow: 
    0 8px 28px -4px rgba(18, 22, 33, 0.06),
    0 2px 4px rgba(18, 22, 33, 0.03),
    inset 0 1px 0 0 rgba(255, 255, 255, 0.9);
}

/* --------------------------------------------------
   Single-Pass Text & Section Reveal Mechanics (Anti-Flicker)
-------------------------------------------------- */
.text-reveal-word {
  clip-path: inset(-0.18em -0.04em -0.18em -0.04em);
  overflow: visible !important;
  display: inline-block;
  position: relative;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.text-reveal-overlay {
  pointer-events: none;
  inset: -0.14em 0;
  position: absolute;
  width: 100%;
  height: 100%;
  transform-origin: center bottom;
  z-index: 10;
  will-change: transform;
  backface-visibility: hidden;
}

/* Single-pass stage reveal class — locks at 100% and never replays unless unmounted */
@keyframes stageRevealUp {
  0% {
    opacity: 0;
    transform: translate3d(0, 36px, 0) scale(0.985);
    filter: blur(10px);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
    filter: blur(0px);
  }
}

.animate-stage-enter {
  animation: stageRevealUp 1.15s var(--ease-cinematic) forwards;
  animation-iteration-count: 1;
  backface-visibility: hidden;
  will-change: transform, opacity, filter;
}

/* --------------------------------------------------
   Slow Luxury Shimmer & Ambient Keyframes
-------------------------------------------------- */
@keyframes shimmerSweep {
  0% { transform: translate3d(-130%, 0, 0) skewX(-15deg); }
  45%, 100% { transform: translate3d(230%, 0, 0) skewX(-15deg); }
}

.shimmer-effect {
  position: relative;
  overflow: hidden;
}

.shimmer-effect::after {
  content: '';
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  width: 55%;
  transform: translate3d(-130%, 0, 0) skewX(-15deg);
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.05) 25%,
    rgba(255, 255, 255, 0.22) 50%,
    rgba(255, 255, 255, 0.05) 75%,
    rgba(255, 255, 255, 0) 100%
  );
  animation: shimmerSweep 5.5s infinite var(--ease-cinematic);
  pointer-events: none;
}

/* --------------------------------------------------
   Overview Stage HUD Auto-Hide (Slow Cinematic Glide)
-------------------------------------------------- */
#navbar-container,
.contents-trigger-widget {
  transition: 
    opacity 0.85s var(--ease-cinematic),
    transform 0.85s var(--ease-cinematic),
    filter 0.85s var(--ease-cinematic);
  will-change: transform, opacity, filter;
  backface-visibility: hidden;
}

body.in-overview-stage #navbar-container {
  opacity: 0 !important;
  pointer-events: none !important;
  filter: blur(12px) !important;
  transform: translate3d(0, -32px, 0) scale(0.96) !important;
}

body.in-overview-stage .contents-trigger-widget {
  opacity: 0 !important;
  pointer-events: none !important;
  filter: blur(12px) !important;
  transform: translate3d(32px, -50%, 0) scale(0.96) !important;
}

/* --------------------------------------------------
   Slower, Calmer Data-Flow & Breathing Animations
-------------------------------------------------- */
@keyframes flowDash {
  from { stroke-dashoffset: 36; }
  to { stroke-dashoffset: 0; }
}

.animate-flow-dash {
  animation: flowDash 2.4s linear infinite;
}

@keyframes softFloat {
  0%, 100% { transform: translate3d(0, 0px, 0); }
  50% { transform: translate3d(0, -8px, 0); }
}

.animate-soft-float {
  animation: softFloat 6.5s var(--ease-in-out) infinite;
}

@keyframes pulseGlow {
  0%, 100% {
    transform: scale(1);
    box-shadow: 
      0 1px 0 0 rgba(255, 255, 255, 0.35) inset,
      0 10px 30px -6px rgba(135, 63, 255, 0.22),
      0 0 0 1px rgba(135, 63, 255, 0.28);
  }
  50% {
    transform: scale(1.028);
    box-shadow: 
      0 1px 0 0 rgba(255, 255, 255, 0.5) inset,
      0 18px 48px -6px rgba(135, 63, 255, 0.42),
      0 0 0 6px rgba(135, 63, 255, 0.09);
  }
}

.animate-pulse-glow {
  animation: pulseGlow 5.2s var(--ease-in-out) infinite;
}
```

---

<a id="src-app-css"></a>
## File 4/52: APP & WORKBENCH STYLING
**Path:** `src/App.css`

```css
.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}

```

---

<a id="src-components-ui-in-view-title-module-css"></a>
## File 5/52: MODULE CSS: IN-VIEW TITLE
**Path:** `src/components/ui/in-view-title.module.css`

```css
.wrap {
  min-width: 0;
}

.clip {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
  padding: 0.08em 0.14em 0.2em;
  margin: -0.08em -0.14em -0.2em;
}

.lineClip {
  display: block;
  overflow: hidden;
  padding: 0.06em 0.12em 0.18em;
  margin: -0.06em -0.12em -0.18em;
}

.clip > span,
.lineClip > span,
.blurWord,
.trackWord,
.trackWord > span {
  display: inline-block;
}

.trackWord {
  white-space: nowrap;
}

.wipe {
  padding: 0.1em 0.12em 0.22em;
  margin: -0.1em -0.12em -0.22em;
  mask-image: linear-gradient(90deg, #000 44%, transparent 56%);
  mask-size: 230% 100%;
  mask-repeat: no-repeat;
  mask-position: var(--wipe, 0%) 0;
  -webkit-mask-image: linear-gradient(90deg, #000 44%, transparent 56%);
  -webkit-mask-size: 230% 100%;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: var(--wipe, 0%) 0;
}

.pending .part {
  animation: settle 0.4s cubic-bezier(0.16, 1, 0.3, 1) 2.4s forwards;
}

@keyframes settle {
  to {
    opacity: 1;
    transform: none;
    filter: none;
    --wipe: 0%;
    mask-image: none;
    -webkit-mask-image: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .part {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
    mask-image: none !important;
    -webkit-mask-image: none !important;
  }
  .pending .part {
    animation: none;
  }
}

```

---

<a id="src-components-ui-text-reveal-module-css"></a>
## File 6/52: MODULE CSS: TEXT REVEAL
**Path:** `src/components/ui/text-reveal.module.css`

```css
.reveal {
  margin: 0;
  overflow: visible;
  color: inherit;
  text-wrap: balance;
}

.line {
  display: block;
}

/* The clip hides the rise below the line through a feathered bottom edge, so a blurred word surfaces softly instead of being cut by a hard line.
   Padding with matching negative margins leaves room for descenders and the blur without changing layout. */
.clip {
  display: inline-block;
  vertical-align: top;
  padding: 0.1em 0.16em 0.24em;
  margin: -0.1em -0.16em -0.24em;
  mask-image: linear-gradient(#000 calc(100% - 0.18em), transparent);
  -webkit-mask-image: linear-gradient(#000 calc(100% - 0.18em), transparent);
}

/* Three tracks: rise settles longest, fade finishes first, blur clears between them. */
.word {
  display: inline-block;
  animation:
    rise 1.6s cubic-bezier(0.16, 1, 0.3, 1) var(--reveal-delay, 0s) backwards,
    fade 1.1s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0s) backwards,
    focus 1.4s cubic-bezier(0.16, 1, 0.3, 1) var(--reveal-delay, 0s) backwards;
}

.srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
  user-select: none;
}

@keyframes rise {
  from {
    transform: translateY(0.62em);
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

@keyframes focus {
  from {
    filter: blur(var(--reveal-blur, 4px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .clip {
    mask-image: none;
    -webkit-mask-image: none;
  }
  .word {
    animation: fade 0.16s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  }
}

```

---

<a id="src-app-jsx"></a>
## File 7/52: MAIN APP CONTAINER
**Path:** `src/App.jsx`

```jsx
import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import SectionTransition from './components/SectionTransition';
import HeroAboutExperience from './components/HeroAboutExperience';
import MeetTheTeam from './components/MeetTheTeam';
import NotFound from './components/NotFound';
import ProductStorySection from './components/sections/ProductStorySection';
import LiveDemoSection from './components/sections/LiveDemoSection';
import ConnectsToAppsSection from './components/sections/ConnectsToAppsSection';
import HowItWorksSection from './components/sections/HowItWorksSection';
import CustomerStoriesSection from './components/sections/CustomerStoriesSection';
import FaqSection from './components/sections/FaqSection';
import InstallSection from './components/sections/InstallSection';
import MeetYourFirstBotSection from './components/sections/MeetYourFirstBotSection';
import ContentsPopover from './components/contents/ContentsPopover';
import Footer from './components/Footer';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';



export default function App() {
  const lenisRef = useRef(null);

  const isDirectOpen =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).get('state') === 'open' ||
      new URLSearchParams(window.location.search).get('state') === '3');

  const initialSection =
    typeof window !== 'undefined' &&
    (window.location.hash === '#team' ||
      new URLSearchParams(window.location.search).get('section') === 'team')
      ? 'team'
      : 'home';

  const [activeSection, setActiveSection] = useState(initialSection);
  const [isContentsOpen, setIsContentsOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [bootComplete, setBootComplete] = useState(
    () => isDirectOpen || initialSection === 'team'
  );
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    const search = new URLSearchParams(window.location.search);
    return (
      (path !== '/' && path !== '') ||
      search.get('page') === '404' ||
      search.get('state') === '404'
    );
  });

  // Initialize Lenis smooth scroll engine
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let frameId;
    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  const handleScrollToExplore = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      document.getElementById('mobile-about')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('about');
    if (el) {
      const target = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.15;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.4 });
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' });
      }
    }
  };

  // Section Switch Navigation Trigger
  const handleNavigate = useCallback(
    (targetSection, callback) => {
      if (targetSection === activeSection) {
        callback?.();
        return;
      }

      setIsTransitioning(true);
      setActiveSection(targetSection);
      callback?.();
    },
    [activeSection]
  );

  // Sync section hash in browser URL
  useEffect(() => {
    if (activeSection === 'team') {
      window.history.replaceState(null, '', '#team');
    } else if (activeSection === 'home' && window.location.hash === '#team') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [activeSection]);

  // Route & popstate listener for custom 404 page & section back/forward
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname;
      const search = new URLSearchParams(window.location.search);
      setIsNotFound(
        (path !== '/' && path !== '') ||
          search.get('page') === '404' ||
          search.get('state') === '404'
      );

      if (window.location.hash === '#team') {
        setActiveSection('team');
      } else if (!window.location.hash || window.location.hash === '#') {
        setActiveSection('home');
      }
    };
    window.addEventListener('popstate', checkRoute);
    return () => window.removeEventListener('popstate', checkRoute);
  }, []);

  // Always start at the top on initial load / refresh
  useEffect(() => {
    if (isNotFound) return;
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      if (window.location.hash && window.location.hash !== '#team') {
        window.history.replaceState(null, '', window.location.pathname);
      }
      const scrollParam = new URLSearchParams(window.location.search).get('scroll');
      const targetScroll = scrollParam ? parseInt(scrollParam, 10) : 0;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetScroll, { immediate: true });
      }
      window.scrollTo({ top: targetScroll, left: 0, behavior: 'instant' });
      const frameId = requestAnimationFrame(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetScroll, { immediate: true });
        }
        window.scrollTo(0, targetScroll);
      });
      return () => cancelAnimationFrame(frameId);
    }
  }, [isNotFound]);

  // If visiting /404 or any unknown path, render custom 404 error page
  if (isNotFound) {
    return <NotFound onNavigateHome={() => setIsNotFound(false)} />;
  }

  const renderSection = (sectionId) => {
    if (sectionId === 'home') {
      return (
        <div className="w-full min-h-screen flex flex-col">
          <HeroAboutExperience
            onExploreClick={handleScrollToExplore}
            onBootComplete={handleBootComplete}
            hasBooted={bootComplete}
          />
      
          <ProductStorySection />
          <LiveDemoSection />
          <ConnectsToAppsSection />
          <HowItWorksSection />
          <CustomerStoriesSection />
          <FaqSection />
          <InstallSection />
          <MeetYourFirstBotSection />
          <Footer onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        </div>
      );
    }
    return <MeetTheTeam onBackHome={() => handleNavigate('home')} />;
  };

  return (
    <main className="w-full min-h-screen bg-[#F7F7F5] text-[#181F2F] selection:bg-[#873FFF] selection:text-white font-body flex flex-col">
      {/* FIXED MORPHING NAVBAR WITH LOGO-FIRST ENTER ANIMATION */}
      <Navbar
        bootComplete={bootComplete}
        isTransitioning={isTransitioning}
        currentSection={activeSection}
        onNavigate={handleNavigate}
        onOpenContents={() => setIsContentsOpen(true)}
      />

      {/* PHYSICAL DECK SLIDE TRANSITION */}
      <SectionTransition
        currentSection={activeSection}
        renderSection={renderSection}
        onTransitionChange={setIsTransitioning}
        onSettled={() => setIsTransitioning(false)}
      />

      {/* FLOATING TABLE OF CONTENTS POPOVER (Hidden during hero animation and transitions) */}
      <AnimatePresence>
        {activeSection === 'home' && bootComplete && !isTransitioning && (
          <ContentsPopover
            isOpen={isContentsOpen}
            onOpenChange={setIsContentsOpen}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

```

---

<a id="src-components-navbar-jsx"></a>
## File 8/52: NAVIGATION BAR
**Path:** `src/components/Navbar.jsx`

```jsx
import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function Navbar({
  bootComplete = false,
  isTransitioning = false,
  currentSection = 'home',
  onNavigate,
  onOpenContents,
}) {
  const isDirectOpen =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).get('state') === 'open' ||
      new URLSearchParams(window.location.search).get('state') === '3');
  const isPreOpened =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('nav') === 'open';

  const [isOpen, setIsOpen] = useState(isPreOpened);
  const [enterPhase, setEnterPhase] = useState(() =>
    isDirectOpen ? 'expanded' : 'hidden'
  );

  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(380);

  // Synchronize enter animation: Logo drops in first, then expands to full bar
  useEffect(() => {
    if (!bootComplete || isTransitioning) {
      setEnterPhase('hidden');
      return;
    }
    if (isDirectOpen) {
      setEnterPhase('expanded');
      return;
    }
    if (currentSection !== 'home') {
      setEnterPhase('expanded');
      return;
    }

    // Step 1: Logo capsule drops in
    setEnterPhase('logo');

    // Step 2: Expands horizontally into the full floating island bar
    const expandTimer = setTimeout(() => {
      setEnterPhase('expanded');
    }, 450);

    return () => clearTimeout(expandTimer);
  }, [bootComplete, isDirectOpen, currentSection, isTransitioning]);

  // Measure content height dynamically to support responsive layout and avoid layout projection bugs
  useEffect(() => {
    if (!contentRef.current) return;
    const updateHeight = () => {
      if (contentRef.current) {
        const h = contentRef.current.offsetHeight || contentRef.current.scrollHeight;
        if (h > 50) {
          setContentHeight(h);
        }
      }
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(contentRef.current);
    window.addEventListener('resize', updateHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'Home', section: 'home' },
    { label: 'Contents', action: 'contents' },
    { label: 'Meet The Team', section: 'team' },
    { label: 'Open Source', href: 'https://github.com/Wayn-Git/Amethyst' },
  ];

  const handleNavClick = (item, e) => {
    setIsOpen(false);

    if (item.href && item.href.startsWith('http')) return;

    e?.preventDefault();

    if (item.action === 'contents') {
      if (currentSection !== 'home') {
        onNavigate?.('home', () => {
          setTimeout(() => onOpenContents?.(), 300);
        });
      } else {
        onOpenContents?.();
      }
      return;
    }

    if (item.section) {
      if (item.section !== currentSection) {
        onNavigate?.(item.section);
      } else if (item.section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* Dimmed Backdrop when menu is open */}
      <div
        className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-[3px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Centered Morphing Navigation Bar / Card (Floating Fixed Island) */}
      <div
        id="navbar-container"
        className={`fixed top-6 sm:top-8 inset-x-0 z-50 flex justify-center pointer-events-none transition-all ease-out ${
          enterPhase === 'hidden' || !bootComplete || isTransitioning
            ? 'opacity-0 pointer-events-none -translate-y-8 scale-90 duration-150'
            : 'opacity-100 pointer-events-auto translate-y-0 scale-100 duration-300'
        }`}
      >
        <motion.nav
          initial={
            isDirectOpen
              ? { width: '330px', height: 60, opacity: 1, y: 0, scale: 1 }
              : { width: 60, height: 60, opacity: 0, y: -24, scale: 0.8 }
          }
          animate={{
            width:
              enterPhase === 'logo' || enterPhase === 'hidden' || !bootComplete || isTransitioning
                ? 60
                : isOpen
                ? 'min(720px, calc(100vw - 32px))'
                : 330,
            height: isOpen ? contentHeight + 60 : 60,
            opacity: enterPhase === 'hidden' || !bootComplete || isTransitioning ? 0 : 1,
            y: enterPhase === 'hidden' || !bootComplete || isTransitioning ? -24 : 0,
            scale: enterPhase === 'hidden' || !bootComplete || isTransitioning ? 0.8 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 280,
            damping: 24,
            mass: 0.85,
          }}
          className="pointer-events-auto bg-[#F7F7F5] rounded-[24px] border border-black/[0.08] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] overflow-hidden"
        >
          {/* TOP BAR ROW: Logo, Product Name, Hamburger / Close Button */}
          <div
            className={`w-full h-[60px] flex items-center select-none transition-all duration-300 relative ${
              enterPhase === 'logo'
                ? 'justify-center px-0'
                : 'justify-between px-5 sm:px-6'
            }`}
          >
            {/* Left / Center: Official Amethyst Logo with smooth rotation & scroll to top */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                if (currentSection !== 'home') {
                  onNavigate?.('home');
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`flex h-[60px] w-[60px] items-center justify-center cursor-pointer group transition-all duration-300 ${
                enterPhase === 'logo' ? 'mx-auto' : '-ml-2'
              }`}
              title="Amethyst Home"
            >
              <motion.div
                initial={isPreOpened ? { rotate: -180 } : { rotate: 0 }}
                animate={{
                  rotate: isOpen ? -180 : 0,
                  scale: enterPhase === 'logo' ? [0.6, 1.15, 1] : 1,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                whileHover={{ rotate: 180, scale: 0.95 }}
                className="flex items-center justify-center"
              >
                <img
                  src="/logo.svg"
                  alt="Amethyst Logo"
                  className="w-[26px] h-[26px] object-contain select-none"
                />
              </motion.div>
            </a>

            {/* Center: Brand Name (Montserrat bold uppercase tracking) */}
            <motion.span
              animate={{
                opacity: enterPhase === 'expanded' ? 1 : 0,
                scale: enterPhase === 'expanded' ? 1 : 0.8,
                x: enterPhase === 'expanded' ? 0 : -10,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`font-heading font-extrabold text-[15px] sm:text-base tracking-[0.18em] uppercase text-[#181F2F] whitespace-nowrap ${
                enterPhase === 'logo' ? 'hidden' : 'inline-block'
              }`}
            >
              AMETHYST
            </motion.span>

            {/* Right: Morphing Hamburger into exact ✕ Close Button */}
            <motion.div
              animate={{
                opacity: enterPhase === 'expanded' ? 1 : 0,
                scale: enterPhase === 'expanded' ? 1 : 0.8,
                x: enterPhase === 'expanded' ? 0 : 10,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`items-center ${enterPhase === 'logo' ? 'hidden' : 'flex'}`}
            >
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                className="group relative h-[60px] w-[60px] -mr-2 cursor-pointer flex items-center justify-center select-none"
              >
                <div className="absolute inset-0 m-2.5 flex items-center justify-center rounded-xl transition-colors duration-200 group-hover:bg-black/5" />
                <motion.span
                  initial={isPreOpened ? { rotate: 45, y: 0 } : { rotate: 0, y: -4.5 }}
                  animate={
                    isOpen
                      ? { rotate: 45, y: 0 }
                      : { rotate: 0, y: -4.5 }
                  }
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="absolute h-[1.8px] w-[19px] rounded-full bg-[#181F2F]"
                />
                <motion.span
                  initial={isPreOpened ? { rotate: -45, y: 0 } : { rotate: 0, y: 4.5 }}
                  animate={
                    isOpen
                      ? { rotate: -45, y: 0 }
                      : { rotate: 0, y: 4.5 }
                  }
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="absolute h-[1.8px] w-[19px] rounded-full bg-[#181F2F]"
                />
              </button>
            </motion.div>
          </div>

          {/* EXPANDED CONTENT: Navigation List, Featured Story Card, Footer Strip */}
          <motion.div
            ref={contentRef}
            initial={isPreOpened ? { opacity: 1 } : { opacity: 0 }}
            animate={{
              opacity: isOpen ? 1 : 0,
            }}
            transition={{
              duration: isOpen ? 0.22 : 0.14,
              ease: 'easeOut',
            }}
            style={{
              pointerEvents: isOpen ? 'auto' : 'none',
            }}
            className="w-[min(720px,calc(100vw-32px))] px-6 sm:px-8 pt-2 pb-7"
          >
            {/* Two-Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
              {/* Left Column: Navigation Links */}
              <div className="md:col-span-5 flex flex-col space-y-4 py-1">
                {navLinks.map((item) => {
                  const isActive = item.section ? currentSection === item.section : false;
                  return (
                    <a
                      key={item.label}
                      href={item.href || '#'}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`font-heading font-medium text-lg sm:text-[19px] tracking-tight hover:text-[#873FFF] hover:translate-x-1 transition-all duration-150 inline-flex items-center gap-2.5 cursor-pointer ${
                        isActive
                          ? 'text-[#873FFF] font-semibold'
                          : 'text-[#181F2F]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] shrink-0" />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Right Column: Architectural Grey Desktop App Skeleton */}
              <div className="md:col-span-7">
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-xs bg-white border border-black/[0.08] flex flex-col justify-between p-4 select-none">
                  {/* Subtle Shimmer */}
                  <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-35 z-10" />

                  {/* Window Title Bar Skeleton */}
                  <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                    </div>
                    <div className="h-4 w-28 sm:w-36 rounded-md bg-neutral-200 border border-black/[0.03]" />
                    <div className="h-4 w-10 rounded bg-neutral-200" />
                  </div>

                  {/* Body Wireframe Grid */}
                  <div className="grid grid-cols-12 gap-3 py-2 flex-1 items-center">
                    {/* Left Rail */}
                    <div className="col-span-4 space-y-2">
                      <div className="h-2.5 w-full rounded bg-neutral-300/80" />
                      <div className="h-2 w-4/5 rounded bg-neutral-200" />
                      <div className="h-2 w-3/4 rounded bg-neutral-200" />
                    </div>

                    {/* Right Main Viewport */}
                    <div className="col-span-8 p-3 rounded-xl bg-neutral-50 border border-black/[0.04] space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="h-3 w-24 rounded bg-neutral-300" />
                        <div className="h-5 w-12 rounded bg-neutral-200" />
                      </div>
                      <div className="h-2 w-full rounded bg-neutral-200" />
                      <div className="h-2 w-5/6 rounded bg-neutral-200" />
                    </div>
                  </div>

                  {/* Footer Status Wireframe */}
                  <div className="flex items-center justify-between pt-2 border-t border-black/[0.04]">
                    <div className="h-2 w-20 rounded bg-neutral-200" />
                    <div className="h-2 w-12 rounded bg-neutral-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Metadata Strip matching reference */}
            <div className="mt-7 pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 font-heading text-[11px] font-medium tracking-[0.12em] text-[#181F2F]/65">
              <span>
                THE PERSONAL AI OPERATING SYSTEM
              </span>
              <span className="hidden sm:inline-block">
                LAUNCHING 2026
              </span>
              <a
                href="#beta"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 hover:text-[#873FFF] transition-colors cursor-pointer group"
              >
                <span className="uppercase text-[#181F2F] group-hover:text-[#873FFF] transition-colors">BETA APPLICATION</span>
                <span className="w-2 h-2 rounded-[3px] bg-[#873FFF] shadow-[0_0_8px_rgba(135,63,255,0.45)] inline-block shrink-0 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>
        </motion.nav>
      </div>
    </>
  );
}

```

---

<a id="src-components-heroaboutexperience-jsx"></a>
## File 9/52: HERO & ABOUT ORCHESTRATION
**Path:** `src/components/HeroAboutExperience.jsx`

```jsx
import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from 'motion/react';
import SkyGradient from './SkyGradient';
import AtmosphericHorizon from './transitions/AtmosphericHorizon';
import AboutIntroSection from './sections/AboutIntroSection';
import OrganicButton from './ui/OrganicButton';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

// Easing tokens from Emil Kowalski design system
const EASE_SMOOTH_OUT = [0.22, 1, 0.36, 1];

export default function HeroAboutExperience({
  onExploreClick,
  onBootComplete,
  hasBooted = false,
}) {
  const heroRunwayRef = useRef(null);

  // 1. Initial Hero Boot / Opening Animation States
  const urlParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('state')
      : null;
  const isDirectOpen = urlParam === 'open' || urlParam === '3' || hasBooted;
  const isDirectPill = urlParam === 'pill' || urlParam === '1';

  const initialPhase = isDirectOpen ? 'open' : isDirectPill ? 'pill' : 'blank';
  const [phase, setPhase] = useState(initialPhase);
  const [showContent, setShowContent] = useState(isDirectOpen);
  const [replayKey, setReplayKey] = useState(0);

  const onBootCompleteRef = useRef(onBootComplete);
  useEffect(() => {
    onBootCompleteRef.current = onBootComplete;
  }, [onBootComplete]);

  // Responsive desktop detection
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth >= 1024;
    return true;
  });

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // 2. Phased Hero boot-up sequence on initial mount
  useEffect(() => {
    if (isDirectOpen) {
      onBootCompleteRef.current?.();
      return;
    }
    if (isDirectPill) return;

    // Phase 0 -> Phase 1: Blank off-white canvas to centered seed capsule (300ms)
    const pillTimer = setTimeout(() => {
      setPhase('pill');
    }, 300);

    // Phase 1 -> Phase 2: Poised breath, then fluid clip-path blooming begins outward (850ms)
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 850);

    // Phase 2 -> Phase 3: Card expansion completes across 2.0s (850ms + 2000ms = 2850ms)
    // and settles into docked squircle corners. Now trigger the headline text unmasking:
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 2850);

    // Phase 3 -> Phase 4: Only after the card has docked and the headline text reveal animation
    // has gracefully unmasked (duration 1.0s - 1.2s), notify parent so the Navbar and Contents appear.
    const bootTimer = setTimeout(() => {
      onBootCompleteRef.current?.();
    }, 3900);

    return () => {
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
      clearTimeout(bootTimer);
    };
  }, [replayKey, isDirectOpen, isDirectPill]);

  // =========================================================================
  // HARDWARE-ACCELERATED MOTION SCROLL RUNWAY (motion.dev + Spring Physics)
  // Target hero runway to drive kinetic dissolution as about section overlaps
  // =========================================================================
  const { scrollYProgress } = useScroll({
    target: heroRunwayRef,
    offset: ['start start', 'end end'],
  });

  // Butter-smooth spring damping physics across 60/120Hz refresh rates
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    mass: 0.15,
    restDelta: 0.0001,
  });

  // Stage 1: Hero Subtext & CTA Fade Out rapidly as scroll begins (0.0 -> 0.18)
  const heroBottomOpacity = useTransform(smoothProgress, [0, 0.18], [1, 0]);
  const heroBottomY = useTransform(smoothProgress, [0, 0.18], ['0px', '28px']);

  // Stage 2: Hero Headline Kinetic 3D Dissolution (0.06 -> 0.52)
  // Line 1 drifts upper-left with expanding tracking and GPU blur
  const line1X = useTransform(smoothProgress, [0.06, 0.52], ['0px', '-90px']);
  const line1Y = useTransform(smoothProgress, [0.06, 0.52], ['0px', '-110px']);
  const line1Spacing = useTransform(smoothProgress, [0.06, 0.52], ['-0.035em', '0.16em']);
  const line1Blur = useTransform(smoothProgress, [0.06, 0.52], ['blur(0px)', 'blur(24px)']);
  const line1Opacity = useTransform(smoothProgress, [0.06, 0.48], [1, 0]);

  // Line 2 drifts lower-right with expanding tracking and GPU blur
  const line2X = useTransform(smoothProgress, [0.06, 0.52], ['0px', '90px']);
  const line2Y = useTransform(smoothProgress, [0.06, 0.52], ['0px', '-70px']);
  const line2Spacing = useTransform(smoothProgress, [0.06, 0.52], ['-0.035em', '0.18em']);
  const line2Blur = useTransform(smoothProgress, [0.06, 0.52], ['blur(0px)', 'blur(24px)']);
  const line2Opacity = useTransform(smoothProgress, [0.06, 0.48], [1, 0]);

  // Stage 3: Stage Cosmos Background Dim and 3D falloff
  const stageBgOpacity = useTransform(smoothProgress, [0.12, 0.65], [1, 0.15]);
  const stageScale = useTransform(smoothProgress, [0.12, 0.65], [1, 0.96]);

  return (
    <div className="relative w-full bg-[#F7F7F5]">
      {/* ===================================================================
          HERO STAGE RUNWAY
          Extended 260vh-280vh runway ensures generous, cinematic daylight transition
         =================================================================== */}
      <section
        id="hero-runway"
        ref={heroRunwayRef}
        className="relative w-full h-[260vh] sm:h-[280vh]"
      >
        {/* Sticky Pinned Hero Viewport with Responsive 100dvh on mobile */}
        <div className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden select-none z-10 bg-[#F7F7F5]">
          <div className="absolute inset-2 sm:inset-2.5 md:inset-3 rounded-[16px] sm:rounded-[20px] overflow-hidden pointer-events-none">
            {/* Animated Visual Canvas with hardware-accelerated clipPath opening */}
            <motion.div
              key={replayKey}
              initial={
                isDirectOpen
                  ? false
                  : {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
              }
              animate={
                phase === 'blank'
                  ? {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
                  : phase === 'pill'
                    ? {
                        clipPath:
                          'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                        opacity: 1,
                      }
                    : {
                        clipPath:
                          'inset(calc(0% - 0px) calc(0% - 0px) calc(0% - 0px) calc(0% - 0px) round 20px)',
                        opacity: 1,
                      }
              }
              transition={
                isDirectOpen
                  ? { duration: 0 }
                  : phase === 'pill'
                    ? {
                        opacity: { duration: 0.5, ease: 'easeOut' },
                      }
                    : phase === 'open'
                      ? {
                          clipPath: { duration: 2.0, ease: [0.76, 0, 0.24, 1] },
                        }
                      : { duration: 0 }
              }
              className="relative w-full h-full overflow-hidden bg-[#07090E] pointer-events-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]"
            >
              {/* Outer Card Bezel Border (fades in gracefully as card blooms) */}
              <div
                className={`absolute inset-0 pointer-events-none rounded-none sm:rounded-[20px] border border-white/10 transition-opacity duration-1000 z-30 ${
                  phase === 'open' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Dark Cosmic Sky WebGL Shader Layer */}
              <motion.div
                style={{ opacity: stageBgOpacity, scale: stageScale }}
                className="absolute inset-0 pointer-events-none will-change-transform origin-center"
              >
                <SkyGradient speed={phase === 'open' ? 90 : 120} />
                {/* Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent pointer-events-none" />
              </motion.div>

              {/* Hero Editorial Content & Kinetic Dissolution Typography */}
              <AnimatePresence>
                {showContent && phase === 'open' && (
                  <motion.div
                    initial={isDirectOpen ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: EASE_SMOOTH_OUT }}
                    className="absolute inset-0 z-20 w-full h-full p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between pointer-events-auto"
                  >
                    {/* Main Editorial Headline with Slow Restrained Clip-Blur Reveal (text-reveal.md) */}
                    <div className="my-auto text-center mx-auto will-change-transform max-w-5xl pt-4 sm:pt-8">
                      <h1 className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[1.04] text-white drop-shadow-md tracking-[-0.035em] flex flex-col items-center">
                        <span className="overflow-hidden inline-block pb-1">
                          <motion.span
                            initial={isDirectOpen ? false : { y: '115%', opacity: 0, filter: 'blur(16px)' }}
                            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 1.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                              x: line1X,
                              y: line1Y,
                              letterSpacing: line1Spacing,
                              filter: line1Blur,
                              opacity: line1Opacity,
                            }}
                            className="inline-block will-change-transform"
                          >
                            One mind for your
                          </motion.span>
                        </span>
                        <span className="overflow-hidden inline-block pb-1 mt-0.5 sm:mt-1.5">
                          <motion.span
                            initial={isDirectOpen ? false : { y: '115%', opacity: 0, filter: 'blur(16px)' }}
                            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 1.4, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                              x: line2X,
                              y: line2Y,
                              letterSpacing: line2Spacing,
                              filter: line2Blur,
                              opacity: line2Opacity,
                            }}
                            className="font-light opacity-95 inline-block will-change-transform"
                          >
                            digital life.
                          </motion.span>
                        </span>
                      </h1>
                    </div>

                    {/* Bottom Row in Hero: Subtext on Left + Cult UI OrganicButton on Right */}
                    <motion.div
                      style={{
                        opacity: heroBottomOpacity,
                        y: heroBottomY,
                      }}
                      className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 pt-2 pointer-events-auto will-change-transform"
                    >
                      {/* Left: Editorial Subtext */}
                      <div className="max-w-md">
                        <p className="font-body text-white/90 text-xs sm:text-[15px] leading-relaxed tracking-normal font-normal drop-shadow">
                          Multimodal intelligence datasets and AI-driven local runtime for personal operating systems.
                        </p>
                      </div>

                      {/* Right: Cult UI OrganicButton themed to Amethyst */}
                      <div className="self-end md:self-auto flex items-center">
                        <OrganicButton
                          href="https://github.com/Wayn-Git/Amethyst"
                          label="Explore on GitHub"
                          variantColor="amethyst"
                          size={isDesktop ? 'md' : 'sm'}
                          icon={
                            <GitHubIcon className="w-4 h-4 text-white group-hover/organic:rotate-12 transition-transform duration-200" />
                          }
                        />
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          RISING ABOUT EXPERIENCE (Direct UnitedCarriers Architecture)
          Positioned with synchronized negative margin to sweep seamlessly
          over the pinned hero, guided by the astronomical Atmospheric Horizon.
         =================================================================== */}
      <div
        id="about"
        className="relative z-20 w-full"
        style={{
          marginTop: isDesktop ? '-160vh' : '-120vh',
        }}
      >
        {/* Leading Atmospheric Horizon Sunrise Arch */}
        <AtmosphericHorizon />

        {/* Full-Space 2-Column About Intro Section */}
        <AboutIntroSection />
      </div>
    </div>
  );
}

```

---

<a id="src-components-sectiontransition-jsx"></a>
## File 10/52: PAGE TRANSITIONS
**Path:** `src/components/SectionTransition.jsx`

```jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';

/**
 * SectionTransition — "the deck turns like a wheel"
 *
 * One master clock (progress 0 → 1, linear) drives every pixel. There are no
 * setTimeout phases and no React re-renders while it plays: each property reads
 * the clock through its own eased window, and the windows deliberately overlap,
 * so the motion never stops-and-starts between "lift", "slide" and "place".
 *
 *   Times are in seconds (see TL below). The whoosh is unchanged; the landing
 *   is what got slower and softer:
 *
 *   0.00 ─ 0.40  outgoing page lifts off the surface and recedes (scale, radius)
 *   0.08 ─ 0.95  …while it tips back on a horizontal axis, like a card rolling
 *                over the top of a wheel, and dims into the backdrop
 *   0.13 ─ 1.00  both cards travel; the seam between them leaks a little light
 *   0.95         text/entrance animations in the new section may start (phase
 *                flips to "landing", see useSectionPhase)
 *   0.25 ─ 1.90  incoming content "exhales" (inner scale 1.08 → 1)
 *   0.80 ─ 1.90  incoming card docks slowly: scale → 1, radius → 0, brightness → 1
 *
 * Details that keep it seamless:
 *  - Layers are keyed by section id, so the outgoing section is never remounted
 *    and the incoming one is never remounted at hand-off (state, GSAP, videos
 *    and observers survive). Only wrapper styles change.
 *  - A spacer keeps the document height while the stage is fixed, so the
 *    scrollbar (and therefore the layout width) never changes mid-flight.
 *  - Direction-aware: pass `order` and moving backwards plays in reverse.
 *  - Interruptible: if `currentSection` changes mid-flight, the latest target
 *    is played right after the current transition settles.
 *  - prefers-reduced-motion: swaps instantly.
 *
 * Props
 *  currentSection  id of the section that should be on screen
 *  renderSection   (id) => ReactNode
 *  order           optional array of ids in page order (direction + HUD numbers)
 *  titles          optional { [id]: 'Title' } shown in the HUD
 *  duration        seconds, default TL.total (1.9). Scales the whole timeline.
 *  accent          colour of the light in the seam, default Amethyst violet
 *  zIndex          stacking order while the stage is fixed, default 30
 *  onSettled       (id) => void — e.g. ScrollTrigger.refresh()
 */

// ─── Tokens ────────────────────────────────────────────────────────────────
const PAPER = '#F7F7F5';
const OBSIDIAN = '#0E131F';
const RECESS = 0.86; // scale of a card while it is "in the deck"
const RADIUS = 28; // px, corner radius while in the deck
const TILT = 7; // deg of rotateX at the peak
const REACH = 104; // % of height travelled; just over 100 so cards fully clear
const PERSPECTIVE = 1600; // px

// Timeline, in seconds. Scaled to a crisp 1.0s duration for punchy, responsive section switching.
const TL = {
  total: 1.0,
  recede: [0.0, 0.22],
  travel: [0.08, 0.55],
  tiltOut: [0.05, 0.5],
  tiltIn: [0.15, 0.8],
  dimOut: [0.08, 0.5],
  dimIn: [0.22, 1.0],
  exhale: [0.15, 1.0],
  dock: [0.45, 1.0], // the crisp landing
  hudIn: [0.05, 0.2],
  hudOut: [0.8, 1.0],
  reveal: 0.5, // when the new section's own entrances may begin
};

// ─── Math helpers ──────────────────────────────────────────────────────────
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;
const pct = (v) => `${Math.round(v * 1000) / 1000}%`; // no 1e-14% noise
const span = (p, a, b, fn) => {
  const t = clamp01((p - a) / (b - a));
  return fn ? fn(t) : t;
};

// Tiny cubic-bezier solver (same maths as CSS), so we can use designer curves
// inside a single linear clock.
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t;
  const Y = (t) => ((ay * t + by) * t + cy) * t;
  const dX = (t) => (3 * ax * t + 2 * bx) * t + cx;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = X(t) - x;
      if (Math.abs(err) < 1e-5) return Y(t);
      const d = dX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 24; i++) {
      const v = X(t);
      if (Math.abs(v - x) < 1e-5) break;
      if (v < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return Y(t);
  };
}

const EASE = {
  recede: bezier(0.22, 1, 0.36, 1), // quick lift, soft landing
  travel: bezier(0.62, 0, 0.14, 1), // slow release, fast middle, long tail
  dock: bezier(0.4, 0, 0.1, 1), // gentle in, very long settle
  soft: bezier(0.45, 0, 0.2, 1),
};

/**
 * Pure function of the master clock. Returns every animated value.
 * p: 0..1   d: +1 (going forward / down the page) or -1 (going back)
 */
function frame(p, d) {
  const t = p * TL.total;
  const at = ([a, b], fn) => span(t, a, b, fn);

  const recede = at(TL.recede, EASE.recede);
  const q = at(TL.travel, EASE.travel); // travel
  const dock = at(TL.dock, EASE.dock);
  const exhale = at(TL.exhale, EASE.dock);
  const dimOut = at(TL.dimOut, EASE.soft);
  const dimIn = at(TL.dimIn, EASE.dock);
  const tiltOut = at(TL.tiltOut, EASE.soft);
  const tiltIn = at(TL.tiltIn, EASE.dock);
  const seam = Math.max(0, Math.sin(Math.PI * at(TL.travel)));

  return {
    // outgoing card
    fy: pct(-d * q * REACH),
    fs: lerp(1, RECESS, recede),
    fr: d * TILT * tiltOut,
    frad: RADIUS * recede,
    fdim: 0.6 * dimOut,
    // incoming card
    ty: pct(d * (1 - q) * REACH),
    ts: lerp(RECESS, 1, dock),
    tr: -d * TILT * (1 - tiltIn),
    trad: RADIUS * (1 - dock),
    tdim: 0.5 * (1 - dimIn),
    tin: lerp(1.08, 1, exhale),
    // light in the seam between the cards (follows the gap as it sweeps up)
    sy: pct(d * (1 - 2 * q) * REACH * 0.5),
    so: 0.42 * Math.pow(seam, 1.4),
    // wayfinding
    hud: Math.min(at(TL.hudIn), 1 - at(TL.hudOut)),
  };
}

function usePick(source, key) {
  return useTransform(source, (o) => o[key]);
}

const useIsoLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Resting styles. Empty object => no transform inline style, so fixed/sticky children work at rest.
const IDLE_CARD = {};
const IDLE_INNER = {};

// ─── Phase: lets a section time its own entrances ──────────────────────────
// 'idle'    resting on screen (also what you get with no transition running)
// 'moving'  being carried in; still arriving, hold your entrance animations
// 'landing' travel is over and the card is docking; play your entrances now
// 'leaving' the outgoing page
const PhaseContext = createContext('idle');
export const useSectionPhase = () => useContext(PhaseContext);
// Convenience: false only while the section is still being carried in.
// True on a direct page load (no transition), while landing, and at rest.
export const useLanded = () => useContext(PhaseContext) !== 'moving';

// ─── One page of the deck ──────────────────────────────────────────────────
function Layer({ role, phase, scrollY, styles, children }) {
  const isFrom = role === 'from';
  const isTo = role === 'to';
  const moving = role !== 'idle';
  const cardStyle = isFrom ? styles.from : isTo ? styles.to : IDLE_CARD;

  return (
    <motion.div
      className={
        moving
          ? "absolute inset-0 isolate overflow-hidden origin-center bg-[#F7F7F5] ring-1 ring-white/10 shadow-[0_50px_140px_-30px_rgba(0,0,0,0.85)]"
          : "relative w-full min-h-screen bg-[#F7F7F5]"
      }
      style={{
        ...cardStyle,
        zIndex: isTo ? 2 : 1,
        willChange: moving ? 'transform' : undefined,
        backfaceVisibility: moving ? 'hidden' : undefined,
      }}
    >
      {/* The outgoing page keeps showing exactly what was on screen. */}
      <div
        style={
          isFrom
            ? { transform: `translate3d(0, ${-scrollY}px, 0)` }
            : undefined
        }
      >
        <motion.div style={isTo ? { scale: styles.toInner } : IDLE_INNER}>
          <PhaseContext.Provider value={phase}>{children}</PhaseContext.Provider>
        </motion.div>
      </div>

      {moving && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[999]"
          style={{
            background: OBSIDIAN,
            opacity: isFrom ? styles.fromDim : styles.toDim,
          }}
        />
      )}
    </motion.div>
  );
}

// ─── Component ─────────────────────────────────────────────────────────────
export default function SectionTransition({
  currentSection,
  renderSection,
  order,
  titles,
  duration = TL.total,
  accent = '#8B7CF6',
  zIndex = 30,
  onSettled,
  onTransitionChange,
}) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(currentSection); // what is committed
  const [run, setRun] = useState(null); // { from, to, scrollY, height } | null
  const [landed, setLanded] = useState(false); // travel finished, now docking

  const stageRef = useRef(null);
  const settledRef = useRef(onSettled);
  useEffect(() => {
    settledRef.current = onSettled;
  });

  useEffect(() => {
    onTransitionChange?.(run !== null);
  }, [run, onTransitionChange]);

  // Master clock + direction, and every value derived from them.
  const progress = useMotionValue(0);
  const dir = useMotionValue(1);
  const f = useTransform([progress, dir], ([p, d]) => frame(p, d));

  const fy = usePick(f, 'fy');
  const fs = usePick(f, 'fs');
  const fr = usePick(f, 'fr');
  const frad = usePick(f, 'frad');
  const fdim = usePick(f, 'fdim');
  const ty = usePick(f, 'ty');
  const ts = usePick(f, 'ts');
  const tr = usePick(f, 'tr');
  const trad = usePick(f, 'trad');
  const tdim = usePick(f, 'tdim');
  const tin = usePick(f, 'tin');
  const sy = usePick(f, 'sy');
  const so = usePick(f, 'so');
  const hud = usePick(f, 'hud');

  const styles = {
    from: { y: fy, scale: fs, rotateX: fr, borderRadius: frad },
    to: { y: ty, scale: ts, rotateX: tr, borderRadius: trad },
    fromDim: fdim,
    toDim: tdim,
    toInner: tin,
  };

  // 1) A new target arrived → snapshot the page and start a run. Runs in a
  //    layout effect so the swap to the fixed stage happens before first paint.
  useIsoLayoutEffect(() => {
    if (run || currentSection === shown) return;

    if (reduceMotion) {
      setShown(currentSection);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      settledRef.current?.(currentSection);
      return;
    }

    const a = order ? order.indexOf(shown) : -1;
    const b = order ? order.indexOf(currentSection) : -1;
    dir.set(a > -1 && b > -1 && b < a ? -1 : 1);
    progress.set(0);
    setLanded(false);

    setRun({
      from: shown,
      to: currentSection,
      scrollY: window.scrollY,
      height: stageRef.current ? stageRef.current.offsetHeight : 0,
    });
  }, [currentSection, shown, run, order, reduceMotion, dir, progress]);

  // 2) Play the clock. On completion, hand off synchronously (flushSync) so
  //    there is never a frame between "animation over" and "page in flow".
  useEffect(() => {
    if (!run) return undefined;
    // One re-render, once, when the card has finished travelling.
    let revealed = false;
    const stopWatching = progress.on('change', (v) => {
      if (!revealed && v >= TL.reveal / TL.total) {
        revealed = true;
        setLanded(true);
      }
    });
    const controls = animate(progress, 1, {
      duration,
      ease: 'linear',
      onComplete: () => {
        flushSync(() => {
          setShown(run.to);
          setRun(null);
          setLanded(false);
        });
        progress.set(0);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        settledRef.current?.(run.to);
      },
    });
    return () => {
      stopWatching();
      controls.stop();
    };
  }, [run, duration, progress]);

  const running = run !== null;
  const ids = running ? [run.from, run.to] : [shown];

  const num = (id) => {
    const i = order ? order.indexOf(id) : -1;
    return i > -1 ? String(i + 1).padStart(2, '0') : null;
  };
  const showHud = running && (order || titles);

  return (
    <>
      {/* Keeps the scrollbar (and layout width) identical while the stage is fixed. */}
      {running ? (
        <div key="spacer" aria-hidden style={{ height: run.height }} />
      ) : null}

      <div
        key="stage"
        ref={stageRef}
        aria-busy={running}
        data-transition={!running ? 'idle' : landed ? 'landing' : 'moving'}
        inert={running ? true : undefined}
        className={
          running
            ? 'fixed inset-0 overflow-hidden select-none'
            : 'relative w-full min-h-screen'
        }
        style={{
          background: running ? OBSIDIAN : PAPER,
          perspective: running ? PERSPECTIVE : undefined,
          zIndex: running ? zIndex : undefined,
        }}
      >
        {/* Light leaking through the gap between the two pages */}
        {running && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              y: sy,
              opacity: so,
              background: `radial-gradient(60% 15% at 50% 50%, ${accent} 0%, transparent 72%)`,
            }}
          />
        )}

        {ids.map((id) => (
          <Layer
            key={id}
            role={running ? (id === run.from ? 'from' : 'to') : 'idle'}
            phase={
              !running ? 'idle' : id === run.from ? 'leaving' : landed ? 'landing' : 'moving'
            }
            scrollY={running ? run.scrollY : 0}
            styles={styles}
          >
            {renderSection(id)}
          </Layer>
        ))}

        {/* Wayfinding: blends against whatever is behind it, light or dark */}
        {showHud && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-[calc(3.5vh-8px)] z-[1000] flex justify-center text-[12px] tracking-wide text-white mix-blend-difference tabular-nums"
            style={{ opacity: hud }}
          >
            <div className="flex items-center gap-3">
              {num(run.from) && <span>{num(run.from)}</span>}
              <span className="relative block h-px w-20 overflow-hidden bg-white/30">
                <motion.span
                  className="absolute inset-0 bg-white"
                  style={{ scaleX: progress, originX: 0 }}
                />
              </span>
              {num(run.to) && <span>{num(run.to)}</span>}
              {titles?.[run.to] && (
                <span className="ml-2 opacity-70">{titles[run.to]}</span>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}
```

---

<a id="src-components-skygradient-jsx"></a>
## File 11/52: SKY GRADIENT WEBGL/CSS CANVAS
**Path:** `src/components/SkyGradient.jsx`

```jsx
import React, { useRef, useEffect } from 'react';

// Responsive Cosmic Video Background with Rich CSS Fallback for Mobile
export default function SkyGradient({
  className = '',
  style = {},
  paused = false,
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [paused]);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1E1145] via-[#0E131F] to-[#07090E] ${className}`}>
      {/* Dynamic Cosmic Gradient Glows (Instant Render on All Phones) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(135,63,255,0.22),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(88,101,242,0.18),transparent_60%)] pointer-events-none" />

      {/* Optimized HTML5 Video with Full iOS/Android Mobile Inline Playback */}
      <video
        ref={videoRef}
        src="/background/Night sky (1).mp4"
        autoPlay
        loop
        muted
        playsInline
        webkit-playsinline="true"
        preload="auto"
        className="w-full h-full object-cover select-none pointer-events-none opacity-85 will-change-transform"
        style={style}
      />
    </div>
  );
}

```

---

<a id="src-components-transitions-atmospherichorizon-jsx"></a>
## File 12/52: ATMOSPHERIC HORIZON TRANSITION
**Path:** `src/components/transitions/AtmosphericHorizon.jsx`

```jsx
/**
 * AtmosphericHorizon
 * Celestial curved planetary horizon dome inspired by UnitedCarriers and orbital sunrise.
 * Utilizes the high-resolution optical diffusion texture (/hero-blur.png)
 * enhanced with Amethyst violet (#873FFF) glowing ionosphere drop-shadow,
 * cyan atmospheric corona, and seamless daylight fusion.
 */
export default function AtmosphericHorizon({ className = '' }) {
  return (
    <div
      className={`relative w-full pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        // 143rem scale aligned with UnitedCarriers' 1430px astronomical light dome
        height: 'clamp(900px, 120vh, 1440px)',
        marginBottom: '-1px',
        isolation: 'isolate',
      }}
    >
      {/* 1. Ambient Planetary Corona (Deep Violet/Cyan Space Glow expanding outward) */}
      <div
        className="absolute inset-x-0 bottom-0 w-full h-[85%] pointer-events-none opacity-85"
        style={{
          background:
            'radial-gradient(ellipse 80% 65% at 50% 100%, rgba(135, 63, 255, 0.45) 0%, rgba(56, 189, 248, 0.25) 45%, rgba(0, 0, 0, 0) 75%)',
          filter: 'blur(50px)',
        }}
      />

      {/* 2. Authentic High-Res Optical Atmospheric Horizon Dome */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          transformOrigin: '50% 100%',
          transform: 'scale(1.22, 0.72)',
          filter:
            'drop-shadow(0 -12px 35px rgba(135, 63, 255, 0.7)) drop-shadow(0 -2px 10px rgba(56, 189, 248, 0.55))',
        }}
      >
        <img
          src="/hero-blur.png"
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-bottom block"
        />
      </div>

      {/* 3. Luminous Apex Highlight (Subtle orbital rim brightness along center) */}
      <div
        className="absolute inset-x-0 bottom-[18%] sm:bottom-[22%] h-[120px] pointer-events-none opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 100%, rgba(255, 255, 255, 0.8) 0%, rgba(135, 63, 255, 0.2) 50%, transparent 80%)',
          filter: 'blur(25px)',
        }}
      />

      {/* 4. Seamless Base Fusion: Smooth blend into Amethyst daylight canvas (#F7F7F5) */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(247, 247, 245, 0) 0%, rgba(247, 247, 245, 0.8) 70%, #F7F7F5 100%)',
        }}
      />
    </div>
  );
}

```

---

<a id="src-components-sections-aboutintrosection-jsx"></a>
## File 13/52: SECTION: ABOUT INTRO & METRICS
**Path:** `src/components/sections/AboutIntroSection.jsx`

```jsx
'use client';

import { useRef } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import StatsCounter from '../ui/StatsCounter';
import ScrollTextReveal from '../ui/ScrollTextReveal';
import AmethystCoreSculpture from '../ui/AmethystCoreSculpture';

/**
 * Architectural CTA Button (Crisp rounded-lg 8px corners)
 */
function ArchitecturalButton({ href, children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 18, mass: 0.5 });

  const handlePointerMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.14);
    y.set((e.clientY - centerY) * 0.18);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className="group relative inline-flex items-center gap-3 rounded-xl border border-black/20 hover:border-[#181F2F] bg-white hover:bg-[#181F2F] px-6 sm:px-7 py-3 sm:py-3.5 text-[#181F2F] hover:text-white shadow-2xs transition-colors duration-300 active:scale-[0.98] cursor-pointer"
    >
      {children}
    </motion.a>
  );
}

export default function AboutIntroSection() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const isHeadlineInView = useInView(headlineRef, {
    once: true,
    margin: '0px 0px -50px 0px',
  });

  // Calibrated scroll window: starts when the section settles into view ('start 45%')
  // and tracks all the way until the bottom of the tall section reaches 'end 85%'
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 45%', 'end 85%'],
  });

  const metrics = [
    {
      value: 0,
      unit: 'ms',
      label: 'Cloud egress latency — all processing executes in-memory on your host',
      decimals: 0,
    },
    {
      value: 100,
      unit: '%',
      label: 'Air-gapped telemetry freedom — zero tracking cookies, zero remote logging',
      decimals: 0,
    },
    {
      value: 30,
      unit: '+',
      label: 'Direct native OS integrations across filesystem, window manager, and shell',
      decimals: 0,
    },
    {
      value: 2.4,
      unit: 'x',
      label: 'Throughput acceleration via direct GPU memory mapping and zero network hops',
      decimals: 1,
    },
  ];

  const headlineLines = [
    { text: 'Autonomous', color: 'text-[#8E95A5]', weight: 'font-medium', delay: 0.12 },
    { text: 'Core.', color: 'text-[#8E95A5]', weight: 'font-medium', delay: 0.26 },
    { text: 'You Own', color: 'text-[#181F2F]', weight: 'font-bold', delay: 0.40, extraTop: true },
    { text: 'The Intelligence.', color: 'text-[#181F2F]', weight: 'font-bold', delay: 0.54 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F7F7F5] text-[#181F2F] pt-20 sm:pt-28 pb-36 sm:pb-48 md:pb-60 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
        {/* ===================================================================
            LEFT COLUMN: VERTICALLY CENTERED STICKY ANCHOR
            Uses min-h-[calc(100dvh-3rem)] + justify-center + pt-10 so the crystal
            and headline sit comfortably centered in the viewport, never jammed at the top.
           =================================================================== */}
        <div className="lg:col-span-5 lg:sticky lg:top-8 lg:min-h-[calc(100dvh-2rem)] self-start flex flex-col justify-center z-10 py-8 lg:pt-14">
          {/* Original Amethyst Logo — Parts Grow Sequentially One by One on Scroll */}
          <div className="relative w-full max-w-[280px] sm:max-w-[300px] mb-4 sm:mb-6 -ml-2 select-none">
            <AmethystCoreSculpture
              scrollYProgress={scrollYProgress}
              className="w-full"
            />
          </div>

          {/* Original High-Impact Editorial Statement */}
          <div ref={headlineRef} className="flex flex-col mt-1 select-none">
            {headlineLines.map((line, i) => (
              <span
                key={i}
                className={`overflow-hidden inline-block ${
                  line.extraTop ? 'mt-2 sm:mt-3' : ''
                }`}
              >
                <motion.span
                  initial={{ y: '115%', opacity: 0, filter: 'blur(14px)' }}
                  animate={
                    isHeadlineInView
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '115%', opacity: 0, filter: 'blur(14px)' }
                  }
                  transition={{
                    duration: 1.35,
                    delay: line.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`font-heading ${line.weight} text-3xl sm:text-5xl lg:text-[3.15rem] leading-[0.98] tracking-[-0.04em] uppercase ${line.color} inline-block will-change-transform`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </div>

          {/* Editorial Sub-Caption */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isHeadlineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 1.2, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-sm sm:text-[15px] text-neutral-500 leading-relaxed mt-4 sm:mt-5 max-w-sm"
          >
            A sovereign intelligence engine running 100% in-memory on your physical machine.
          </motion.p>
        </div>

        {/* ===================================================================
            RIGHT COLUMN: EXTENDED SCROLL RUNWAY (MANIFESTO + SPACIOUS METRICS)
            Extra top & vertical padding gives the user plenty of scroll time
            to watch all 4 crystal parts assemble and hold on the left.
           =================================================================== */}
        <div className="lg:col-span-7 flex flex-col lg:pl-8 pt-6 lg:pt-28 pr-6 sm:pr-0">
          {/* Main Editorial Manifesto Paragraph */}
          <ScrollTextReveal
            text="With every model running local and zero data leaving your machine, your digital life moves the way you demand: predictably, transparently, and without excuses."
            className="font-body text-xl sm:text-2xl md:text-[28px] font-medium leading-[1.4] tracking-[-0.015em]"
            offset={['start 88%', 'end 35%']}
          />

          {/* Secondary Body Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.25, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-base sm:text-lg md:text-xl font-normal text-neutral-600 leading-relaxed mt-6 sm:mt-8"
          >
            That means no telemetry pipelines between vendors. No delays lost in cloud handoffs.
            Just one unified intelligence runtime, accountable directly to you.
          </motion.p>

          {/* Crisp Rounded-LG Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10"
          >
            <ArchitecturalButton href="#demo">
              <span className="font-mono text-xs sm:text-[13px] uppercase tracking-wider font-medium">
                Learn more about architecture
              </span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </ArchitecturalButton>
          </motion.div>

          {/* =================================================================
              EXTENDED KINETIC METRIC STATS RUNWAY
              Generous py-20 sm:py-28 spacing gives a long, unhurried scroll track
             ================================================================= */}
          <div className="flex flex-col divide-y divide-black/[0.08] mt-24 sm:mt-36">
            {metrics.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1.1, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="py-20 sm:py-28 flex flex-col group relative"
              >
                {/* Kinetic Expanding Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 1.35, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-[#873FFF]/50 via-black/15 to-transparent origin-left"
                />

                <div className="flex items-baseline gap-2">
                  <span className="font-heading font-bold text-6xl sm:text-8xl lg:text-[7.5rem] tracking-[-0.04em] text-[#181F2F] leading-none group-hover:text-[#873FFF] transition-colors duration-400">
                    <StatsCounter
                      value={item.value}
                      duration={2.4}
                      decimals={item.decimals}
                    />
                  </span>
                  <span className="font-heading font-medium text-4xl sm:text-6xl text-[#873FFF]">
                    {item.unit}
                  </span>
                </div>

                <p className="font-body text-base sm:text-xl font-medium text-neutral-500 mt-4 max-w-xl group-hover:text-neutral-800 transition-colors duration-200">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

<a id="src-components-sections-productstorysection-jsx"></a>
## File 14/52: SECTION: PRODUCT STORY & CORE VALUE
**Path:** `src/components/sections/ProductStorySection.jsx`

```jsx
import React from 'react';
import { motion } from 'framer-motion';
import InViewTitle from '../ui/InViewTitle';
import {
  GoalProgressSkeleton,
  VaultEnclaveSkeleton,
  ExecutionPolicySkeleton,
  CommunicationRouterSkeleton,
  BrowserSandboxSkeleton,
} from '../ui/FeatureSkeletons';

// Viewport trigger configuration for reliable, fluid scroll reveals
const viewportConfig = { once: true, amount: 0.15 };

export default function ProductStorySection() {
  return (
    <section
      id="product-story"
      className="w-full text-[#181F2F] overflow-hidden relative selection:bg-[#873FFF] selection:text-white border-t border-black/[0.06]"
    >
      {/* =====================================================================
          STORY BLOCK 1: Proactively helps with your goals and suggests ideas
          Layout: Visual on Left (GoalProgressSkeleton), Text on Right
          Background: Cool White / Slate Silk (#F2F4F7)
         ===================================================================== */}
      <div className="w-full bg-[#F2F4F7] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual: Tailored Goal Progress Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <GoalProgressSkeleton />
            </div>

            {/* Text: Headline + Paragraph on Right */}
            <div className="lg:col-span-6 lg:pl-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Proactively helps with your goals and suggests ideas"
                lines={['Proactively helps with your', 'goals and suggests ideas']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Amethyst helps you stay on top of things, takes tasks and projects off your plate, and turns long-term goals into real progress. It learns from conversations, reflects on what matters and gets sharper, coming back with ideas built around what you actually need, ready to act on them under your direction.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 2: Your data is kept secure and private
          Layout: Text on Left, Visual on Right (VaultEnclaveSkeleton)
          Background: Warm White / Ivory Silk (#FAF8F5)
         ===================================================================== */}
      <div className="w-full bg-[#FAF8F5] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text: Headline + Paragraph on Left */}
            <div className="lg:col-span-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Your data is kept secure and private"
                lines={['Your data is kept', 'secure and private']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Save your logins to a secure credential store Amethyst can’t see, with 1Password integration coming soon. When shopping, a one-time card number is generated at checkout so your real card stays hidden from the merchant and your agent. Eligible purchases are covered by Amethyst's local protection, a first for AI agents, and your conversations are not shared with external ad systems.
              </motion.p>
            </div>

            {/* Visual: Secure Hardware Enclave Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <VaultEnclaveSkeleton />
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 3: Stay in control of what your agent does
          Layout: Visual on Left (ExecutionPolicySkeleton), Text on Right
          Background: Soft Cool Grey (#F0F2F5)
         ===================================================================== */}
      <div className="w-full bg-[#F0F2F5] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual: Deterministic Policy Gate Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <ExecutionPolicySkeleton />
            </div>

            {/* Text: Headline + Paragraph on Right */}
            <div className="lg:col-span-6 lg:pl-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Stay in control of what your agent does"
                lines={['Stay in control of', 'what your agent does']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Set clear limits on what Amethyst can and can't do without asking. Define exactly which actions require approval, from sending emails to making purchases, and review actions taken in an easy-to-read audit history. Every mutating operation runs through a local sandbox, keeping you firmly in the driver's seat.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 4: Designed around the way you already communicate
          Layout: Text on Left, Visual on Right (CommunicationRouterSkeleton)
          Background: Pure Canvas Silk (#F7F7F5)
         ===================================================================== */}
      <div className="w-full bg-[#F7F7F5] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text: Headline + Paragraph on Left */}
            <div className="lg:col-span-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Designed around the way you already communicate"
                lines={['Designed around the way', 'you already communicate']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                No need to learn complicated prompt tricks or change how you talk. Reach Amethyst over WhatsApp, Telegram, or through our voice interface. Send voice notes while walking your dog or forward an email you don't have time to read, and Amethyst extracts the key details and acts on them.
              </motion.p>
            </div>

            {/* Visual: Multi-Channel Messaging Router Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <CommunicationRouterSkeleton />
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          STORY BLOCK 5: Shared Computer & Dedicated Browser Sandbox
          Layout: Visual on Left (BrowserSandboxSkeleton), Text on Right
          Background: Delicate Warm Grey (#EFECE6)
         ===================================================================== */}
      <div className="w-full bg-[#EFECE6]">
        <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual: Headless Browser & DOM Crawler Wireframe Skeleton */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <BrowserSandboxSkeleton />
            </div>

            {/* Text: Headline + Paragraph on Right */}
            <div className="lg:col-span-6 lg:pl-6">
              <InViewTitle
                as="h2"
                variant="line"
                text="Shared computer, seamless collaboration"
                lines={['Shared computer,', 'seamless collaboration']}
                className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Watch Amethyst browse the web in real-time inside an isolated browser session, or let it work quietly in the background without stealing your cursor. Hand off tasks smoothly—start something yourself and let Amethyst finish it, or vice versa, with zero context loss.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-sections-livedemosection-jsx"></a>
## File 15/52: SECTION: LIVE DEMO & PLAYGROUND
**Path:** `src/components/sections/LiveDemoSection.jsx`

```jsx
import React from 'react';
import { motion } from 'framer-motion';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

export default function LiveDemoSection() {
  return (
    <section
      id="demo"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F7F5] text-[#181F2F] border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading & Subtext */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">

          <motion.h2
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl text-[#181F2F] tracking-tight leading-[1.08] mb-5"
          >
            Full workspace runtime,{' '}
            <span className="font-light text-neutral-500 italic">zero remote handoffs.</span>
          </motion.h2>

          <motion.p
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto"
          >
            Every mutating command, disk modification, or API invocation runs through a
            deterministic permission checkpoint. Nothing modifies your files without your explicit permission.
          </motion.p>
        </div>

        {/* ===================================================================
            COMPLETE GREY SKELETON
            Simple, clean, beautiful architectural wireframe container
           =================================================================== */}
        <motion.div
          variants={enter}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="relative max-w-5xl mx-auto rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden select-none"
        >
          {/* Subtle Ambient Shimmer */}
          <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-40 z-10" />

          {/* Clean Window Title Bar */}
          <div className="h-11 px-4 bg-neutral-50 border-b border-black/[0.06] flex items-center justify-between">
            {/* 3 Grey Window Controls */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 inline-block" />
            </div>

            {/* Centered Search / URL Bar Skeleton */}
            <div className="h-5 w-44 sm:w-64 rounded-md bg-neutral-200/70 border border-black/[0.03]" />

            {/* Right Status Pill Skeleton */}
            <div className="h-5 w-14 rounded-full bg-neutral-200/70" />
          </div>

          {/* Skeleton Canvas Body */}
          <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
            {/* 1. Header Row Skeleton */}
            <div className="flex items-center justify-between pb-6 border-b border-black/[0.06]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-200 shrink-0" />
                <div className="space-y-2">
                  <div className="h-4 w-36 sm:w-48 rounded-md bg-neutral-300" />
                  <div className="h-2.5 w-24 sm:w-32 rounded-md bg-neutral-200" />
                </div>
              </div>
              <div className="h-9 w-24 sm:w-28 rounded-lg bg-neutral-200 shrink-0" />
            </div>

            {/* 2. Three Cards Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              <div className="rounded-xl border border-black/[0.06] bg-neutral-50/80 p-5 space-y-3.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-200" />
                <div className="h-3 w-3/4 rounded bg-neutral-300" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-neutral-200" />
                  <div className="h-2 w-4/5 rounded bg-neutral-200" />
                </div>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-neutral-50/80 p-5 space-y-3.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-200" />
                <div className="h-3 w-2/3 rounded bg-neutral-300" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-neutral-200" />
                  <div className="h-2 w-3/5 rounded bg-neutral-200" />
                </div>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-neutral-50/80 p-5 space-y-3.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-200" />
                <div className="h-3 w-4/5 rounded bg-neutral-300" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-neutral-200" />
                  <div className="h-2 w-1/2 rounded bg-neutral-200" />
                </div>
              </div>
            </div>

            {/* 3. Lower Content Split Skeleton */}
            <div className="flex flex-col md:flex-row gap-5 pt-2">
              {/* Left Side Rail Skeleton */}
              <div className="w-full md:w-1/3 space-y-2.5">
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
              </div>

              {/* Right Content Area Skeleton */}
              <div className="flex-1 rounded-xl border border-black/[0.06] bg-neutral-50/60 p-5 space-y-4">
                <div className="h-20 sm:h-24 w-full rounded-lg bg-neutral-200/70" />
                <div className="space-y-2">
                  <div className="h-2.5 w-full rounded bg-neutral-200" />
                  <div className="h-2.5 w-5/6 rounded bg-neutral-200" />
                  <div className="h-2.5 w-3/4 rounded bg-neutral-200" />
                  <div className="h-2.5 w-1/2 rounded bg-neutral-200" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-sections-connectstoappssection-jsx"></a>
## File 16/52: SECTION: INTEGRATIONS & CONNECTIVITY
**Path:** `src/components/sections/ConnectsToAppsSection.jsx`

```jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InViewTitle from '../ui/InViewTitle';

// Viewport trigger configuration for smooth scroll entry
const viewportConfig = { once: true, amount: 0.2 };
const snappySpring = { type: 'spring', stiffness: 450, damping: 30 };

// =============================================================================
// ACCURATE BRAND SVGS FROM THESVG.ORG / SIMPLE ICONS
// =============================================================================
function AppGlyph({ type }) {
  switch (type) {
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
        </svg>
      );

    case 'slack':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" />
          <path fill="#36C5F0" d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" />
          <path fill="#2EB67D" d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" />
          <path fill="#ECB22E" d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );

    case 'discord':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );

    case 'notion':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-black select-none">
          <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.213.98l14.523-.84c.84-.046.933-.56.933-1.167V6.354c0-.606-.233-.933-.746-.886l-15.177.886c-.56.047-.746.373-.746.934zm13.494.793c.094.42 0 .84-.42.887l-.746.14v10.171c-.56.327-1.167.514-1.634.514-.793 0-1.027-.234-1.634-1.027l-5.692-8.305v7.885l1.493.327s0 .746-.98.746l-3.313.187c-.094-.187 0-.653.373-.746l1.027-.28V9.102L7.674 8.962c-.094-.373.14-.84.607-.886l3.826-.234 5.972 8.725V8.868l-1.306-.14c-.094-.42.186-.793.653-.84z" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#0ACF83" d="M12 24a4 4 0 0 1-4-4v-4h4a4 4 0 0 1 0 8z" />
          <path fill="#A259FF" d="M4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" />
          <path fill="#F24E1E" d="M4 4a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" />
          <path fill="#FF7262" d="M12 0h4a4 4 0 0 1 0 8h-4V0z" />
          <path fill="#1ABCFE" d="M20 12a4 4 0 0 1-4 4h-4V8h4a4 4 0 0 1 4 4z" />
        </svg>
      );

    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
      );

    case 'linear':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M3.32 0C1.488 0 0 1.488 0 3.32v17.36C0 22.512 1.488 24 3.32 24h17.36c1.832 0 3.32-1.488 3.32-3.32V3.32C24 1.488 22.512 0 20.68 0H3.32zm9.834 5.166l6.68 6.68c.28.28.28.734 0 1.014l-6.68 6.68a.717.717 0 0 1-1.014 0l-6.68-6.68a.717.717 0 0 1 0-1.014l6.68-6.68c.28-.28.734-.28 1.014 0z" />
        </svg>
      );

    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.832.942z" />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.476-.15-.677.15-.2.301-.777.978-.952 1.179-.176.2-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.131-.614.136-.135.301-.351.451-.527.151-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.677-1.632-.927-2.234-.244-.587-.492-.507-.677-.517-.175-.01-.376-.01-.576-.01-.2 0-.527.075-.802.376-.276.301-1.053 1.028-1.053 2.508 0 1.48 1.078 2.909 1.229 3.11.15.2 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.722.23 1.378.198 1.897.12.578-.088 1.78-.727 2.03-1.43.25-.702.25-1.304.175-1.43-.075-.125-.276-.201-.576-.351m-5.419 6.848h-.004a10.36 10.36 0 0 1-5.275-1.442l-.378-.225-3.924 1.03 1.047-3.827-.246-.392a10.35 10.35 0 0 1-1.588-5.556c0-5.727 4.66-10.387 10.39-10.387a10.32 10.32 0 0 1 7.344 3.045 10.32 10.32 0 0 1 3.041 7.343c0 5.73-4.66 10.39-10.39 10.39M12 0C5.383 0 0 5.383 0 12c0 2.112.553 4.178 1.603 5.998L0 24l6.177-1.62A11.95 11.95 0 0 0 12 24c6.617 0 12-5.383 12-12S18.617 0 12 0" />
        </svg>
      );

    case 'gdrive':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#FFBA00" d="M8.2 14.2l3.8-6.6H20l-3.8 6.6H8.2z" />
          <path fill="#0066DA" d="M12 21l-3.8-6.8 3.8-6.6 3.8 6.6L12 21z" />
          <path fill="#00AC47" d="M4 14.2l4.2 6.8H16l-4.2-6.8H4z" />
        </svg>
      );

    case 'gdocs':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#4285F4" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
          <path fill="#A1C2FA" d="M14 2v6h6L14 2z" />
          <path fill="#FFFFFF" d="M8 13h8v1.5H8zm0 3h8v1.5H8zm0-6h5v1.5H8z" />
        </svg>
      );

    case 'safari':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#0066DA] select-none">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.89 6.11l-2.03 5.42a.5.5 0 0 1-.27.27l-5.42 2.03a.25.25 0 0 1-.31-.31l2.03-5.42a.5.5 0 0 1 .27-.27l5.42-2.03a.25.25 0 0 1 .31.31z" />
        </svg>
      );

    case 'health':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#FF2D55] select-none">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );

    case 'calendar':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <rect x="3" y="4" width="18" height="18" rx="4" fill="#FF3B30" />
          <path d="M3 9h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" fill="#FFFFFF" />
          <text x="12" y="18" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#181F2F" fontFamily="Inter, sans-serif">14</text>
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#007ACC] select-none">
          <path d="M23.15 2.587L18.21.21a1.49 1.49 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .32 8.688l3.666 3.307L.32 15.302a1 1 0 0 0 .007 1.427l1.322 1.202a1 1 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.49 1.49 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zM18.5 16.5l-6.5-4.5 6.5-4.5v9z" />
        </svg>
      );

    case 'obsidian':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#873FFF] select-none">
          <path d="M18.88 5.25l-4.13-4.13a1.5 1.5 0 0 0-2.12 0L3.12 10.63a1.5 1.5 0 0 0 0 2.12l8.25 8.25a1.5 1.5 0 0 0 2.12 0l7.39-7.39a1.5 1.5 0 0 0 0-2.12l-2-6.24zm-6.5 13.5l-7.19-7.19 7.88-7.88 3.56 3.56-4.25 11.51z" />
        </svg>
      );

    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white select-none">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );

    case 'raycast':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#FF6363] select-none">
          <path d="M17.18 5.63l1.19-1.19a.8.8 0 0 0 0-1.13L16.69 1.63a.8.8 0 0 0-1.13 0l-1.19 1.19 2.81 2.81zM1.63 16.69l1.68 1.68a.8.8 0 0 0 1.13 0l1.19-1.19-2.81-2.81-1.19 1.19a.8.8 0 0 0 0 1.13zm11.56-9.87L4.38 15.63l3.99 3.99 8.81-8.81-3.99-3.99z" />
        </svg>
      );

    case 'zoom':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M4.5 7.5A2.5 2.5 0 0 1 7 5h7a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5v-9zm13 2.657l4.086-2.92A1 1 0 0 1 23 8.05v7.9a1 1 0 0 1-1.414.814L17.5 13.843v-3.686z" />
        </svg>
      );

    case 'chrome':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#EA4335" d="M12 0C6.91 0 2.55 3.16.77 7.64l4.89 8.47L12 12V0z" />
          <path fill="#FBBC05" d="M23.23 7.64C21.45 3.16 17.09 0 12 0v12h11.23z" />
          <path fill="#34A853" d="M12 24c5.09 0 9.45-3.16 11.23-7.64H5.66L12 24z" />
          <circle cx="12" cy="12" r="5" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="4" fill="#1A73E8" />
        </svg>
      );

    case 'terminal':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-white stroke-2 select-none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );

    case 'notes':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <rect x="4" y="3" width="16" height="18" rx="3" fill="#FFF9E6" />
          <path d="M4 7h16" stroke="#FFE082" strokeWidth="2" />
          <path d="M8 11h8M8 15h5" stroke="#FFA000" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'reminders':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <rect x="4" y="4" width="16" height="16" rx="4" fill="#FFFFFF" />
          <circle cx="8" cy="8" r="2" fill="#007AFF" />
          <circle cx="8" cy="12" r="2" fill="#FF9500" />
          <circle cx="8" cy="16" r="2" fill="#FF2D55" />
          <line x1="12" y1="8" x2="18" y2="8" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="12" x2="18" y2="12" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="16" x2="18" y2="16" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current select-none opacity-80">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 7v5l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

// Complete interactive app directory with genuine human copy
const APPS_CATALOG = {
  slack: {
    name: 'Slack',
    category: 'Team Messaging',
    description: 'Summarizes unread channels, drafts contextual replies, and flags priority direct mentions locally on your device.',
  },
  gmail: {
    name: 'Gmail',
    category: 'Email & Drafts',
    description: 'Searches message threads, organizes inbox clutter, and drafts responses directly within your local encrypted sandbox.',
  },
  github: {
    name: 'GitHub',
    category: 'Source Control',
    description: 'Reviews incoming pull requests, audits code diffs, and triages issues against local git branches.',
  },
  notion: {
    name: 'Notion',
    category: 'Knowledge Base',
    description: 'Connects directly to your workspace databases to search research, project roadmaps, and documentation.',
  },
  figma: {
    name: 'Figma',
    category: 'Design Systems',
    description: 'Inspects design files, reads component specs, and extracts design tokens for your engineering workflow.',
  },
  vscode: {
    name: 'VS Code',
    category: 'Code Workspace',
    description: 'Inspects active codebases, reviews changes, and executes local test suites directly inside your editor session.',
  },
  linear: {
    name: 'Linear',
    category: 'Issue Tracking',
    description: 'Creates, links, and updates engineering tickets directly from your daily operating context.',
  },
  raycast: {
    name: 'Raycast',
    category: 'Keyboard Shortcuts',
    description: 'Triggers local scripts and system commands seamlessly via keyboard shortcuts.',
  },
  discord: {
    name: 'Discord',
    category: 'Community Chat',
    description: 'Monitors community announcements, filters discussions, and prepares responses in private local memory.',
  },
  telegram: {
    name: 'Telegram',
    category: 'Direct Messaging',
    description: 'Routes private alerts, reminders, and notifications through your personal messaging channels.',
  },
  obsidian: {
    name: 'Obsidian',
    category: 'Personal Notes',
    description: 'Links notes and queries your local markdown vault as persistent long-term memory.',
  },
  safari: {
    name: 'Safari',
    category: 'Browser Runtime',
    description: 'Automates web navigation, form actions, and research capture in an isolated local browser session.',
  },
  gdrive: {
    name: 'Google Drive',
    category: 'Cloud Files',
    description: 'Indexes documents and finds specific files across your cloud storage using fast on-device semantic search.',
  },
  gdocs: {
    name: 'Google Docs',
    category: 'Document Editor',
    description: 'Reads, exports, and edits document content locally with instant markdown conversion.',
  },
  calendar: {
    name: 'Calendar',
    category: 'Schedule & Events',
    description: 'Coordinates your schedule, detects meeting conflicts, and prepares daily agendas.',
  },
  whatsapp: {
    name: 'WhatsApp',
    category: 'Messaging & Audio',
    description: 'Transcribes voice notes and prepares message drafts without routing conversations through third parties.',
  },
  spotify: {
    name: 'Spotify',
    category: 'Media & Audio',
    description: 'Controls audio playback, queues tracks, and searches music directly from your workflow.',
  },
  health: {
    name: 'Apple Health',
    category: 'Health & Fitness',
    description: 'Privately reads and analyzes health metrics directly from your on-device HealthKit storage.',
  },
  zoom: {
    name: 'Zoom',
    category: 'Video Meetings',
    description: 'Transcribes live meetings locally, captures action items, and prepares post-call follow-up briefs.',
  },
  chrome: {
    name: 'Google Chrome',
    category: 'Web Browser',
    description: 'Interacts with open tabs, extracts table data, and executes automations with isolated permissions.',
  },
  terminal: {
    name: 'Terminal',
    category: 'System Shell',
    description: 'Executes approved local commands, inspects logs, and runs build pipelines in safe sandboxed containers.',
  },
  notes: {
    name: 'Apple Notes',
    category: 'Quick Scratchpad',
    description: 'Syncs quick thoughts, checklists, and code snippets straight into your daily operating memory.',
  },
  x: {
    name: 'X',
    category: 'Social Feeds',
    description: 'Drafts posts, tracks tech discussions, and monitors feeds for your review.',
  },
  reminders: {
    name: 'Reminders',
    category: 'Task Lists',
    description: 'Organizes daily action items, tracks deadlines, and triggers smart reminders at the right moment.',
  },
};

// 6x4 Grid of 24 fully interactive applications
const APP_GRID = [
  // ROW 0
  [
    { id: 'slack', name: 'Slack', bg: 'bg-[#1B1F38]', type: 'slack' },
    { id: 'gmail', name: 'Gmail', bg: 'bg-white', type: 'gmail' },
    { id: 'github', name: 'GitHub', bg: 'bg-[#161B22]', type: 'github' },
    { id: 'notion', name: 'Notion', bg: 'bg-white', type: 'notion' },
    { id: 'figma', name: 'Figma', bg: 'bg-[#0E0E0E]', type: 'figma' },
    { id: 'vscode', name: 'VS Code', bg: 'bg-[#1E1E1E]', type: 'vscode' },
  ],
  // ROW 1
  [
    { id: 'linear', name: 'Linear', bg: 'bg-[#181A26]', type: 'linear' },
    { id: 'raycast', name: 'Raycast', bg: 'bg-[#181920]', type: 'raycast' },
    { id: 'discord', name: 'Discord', bg: 'bg-[#5865F2]', type: 'discord' },
    { id: 'telegram', name: 'Telegram', bg: 'bg-[#2AABEE]', type: 'telegram' },
    { id: 'obsidian', name: 'Obsidian', bg: 'bg-[#1E1A2E]', type: 'obsidian' },
    { id: 'safari', name: 'Safari', bg: 'bg-white', type: 'safari' },
  ],
  // ROW 2
  [
    { id: 'gdrive', name: 'Google Drive', bg: 'bg-white', type: 'gdrive' },
    { id: 'gdocs', name: 'Google Docs', bg: 'bg-white', type: 'gdocs' },
    { id: 'calendar', name: 'Calendar', bg: 'bg-white', type: 'calendar' },
    { id: 'whatsapp', name: 'WhatsApp', bg: 'bg-[#25D366]', type: 'whatsapp' },
    { id: 'spotify', name: 'Spotify', bg: 'bg-[#1ED760]', type: 'spotify' },
    { id: 'health', name: 'Apple Health', bg: 'bg-white', type: 'health' },
  ],
  // ROW 3
  [
    { id: 'zoom', name: 'Zoom', bg: 'bg-[#2D8CFF]', type: 'zoom' },
    { id: 'chrome', name: 'Google Chrome', bg: 'bg-white', type: 'chrome' },
    { id: 'terminal', name: 'Terminal', bg: 'bg-[#181920]', type: 'terminal' },
    { id: 'notes', name: 'Apple Notes', bg: 'bg-white', type: 'notes' },
    { id: 'x', name: 'X', bg: 'bg-black', type: 'x' },
    { id: 'reminders', name: 'Reminders', bg: 'bg-white', type: 'reminders' },
  ],
];

export default function ConnectsToAppsSection() {
  const [selectedApp, setSelectedApp] = useState(APP_GRID[0][0]); // Default: Slack

  const appDetails = APPS_CATALOG[selectedApp.id] || {
    name: selectedApp.name,
    category: 'System Integration',
    description: 'Integrates natively into your personal workflow without telemetry or remote relays.',
  };

  return (
    <section
      id="integrations"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F7F5] border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* =================================================================
              Left Column: Editorial Display Title + Smoothly Animated Card
              (Zero vibe-coded indicator badges, pure typography)
             ================================================================= */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Clean Display Heading with NO tacky indicator badge above */}
            <InViewTitle
              as="h2"
              variant="line"
              text="Connects to your tools, strictly on your terms."
              lines={['Connects to your tools,', 'strictly on your terms.']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed mb-8"
            >
              Amethyst communicates directly with your applications on your device.
              No third-party relay servers, no cloud webhooks, and zero telemetry egress.
            </motion.p>

            {/* Smoothly Animated Active App Details Card */}
            <div className="rounded-2xl p-6 bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.05)] min-h-[148px] flex flex-col justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedApp.id}
                  initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-xs shrink-0 ${
                        selectedApp.bg || 'bg-black'
                      }`}
                    >
                      <AppGlyph type={selectedApp.type} />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-base text-[#181F2F]">
                        {appDetails.name}
                      </h4>
                      <p className="font-body text-xs text-neutral-500">
                        {appDetails.category}
                      </p>
                    </div>
                  </div>

                  <p className="font-body text-sm text-neutral-600 leading-relaxed">
                    {appDetails.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* =================================================================
              Right Column: 6x4 App Grid with Animated Selection Ring
              (Every single app is interactive with spring-gliding indicator)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex items-center justify-center relative py-4"
          >
            <div className="relative grid grid-cols-6 gap-3 sm:gap-4 md:gap-5 p-2 sm:p-4">
              {APP_GRID.map((row, rIdx) =>
                row.map((app, cIdx) => {
                  const isSelected = selectedApp.id === app.id;

                  return (
                    <motion.div
                      key={`${rIdx}-${cIdx}-${app.id}`}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={viewportConfig}
                      transition={{
                        delay: (rIdx * 6 + cIdx) * 0.012,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-center justify-center relative"
                    >
                      <motion.button
                        type="button"
                        onClick={() => setSelectedApp(app)}
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        transition={snappySpring}
                        className={`relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-[18px] sm:rounded-[20px] flex items-center justify-center cursor-pointer shadow-[0_4px_14px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] border border-black/[0.04] transition-shadow duration-200 ${app.bg}`}
                        aria-label={`Select ${app.name}`}
                        title={app.name}
                      >
                        <AppGlyph type={app.type} />

                        {/* Fluidly Gliding Amethyst Selection Indicator */}
                        {isSelected && (
                          <motion.div
                            layoutId="activeAppRing"
                            className="absolute -inset-1.5 rounded-[22px] sm:rounded-[24px] border-2 border-[#873FFF] shadow-[0_0_16px_rgba(135,63,255,0.28)] pointer-events-none"
                            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                          />
                        )}
                      </motion.button>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-sections-howitworkssection-jsx"></a>
## File 17/52: SECTION: HOW IT WORKS ARCHITECTURE
**Path:** `src/components/sections/HowItWorksSection.jsx`

```jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, HardDrive } from 'lucide-react';
import { enter, enterAt, SCROLL_VIEWPORT } from '../../lib/reveal';

// Modern Grey Skeleton 1: Autonomous Agent Daemon Runtime Wireframe
function AgentRuntimeWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.04] relative overflow-hidden select-none">
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
        </div>
        <div className="h-4 w-28 rounded bg-neutral-200/90" />
      </div>

      <div className="space-y-2.5 py-2">
        <div className="flex items-center justify-between">
          <div className="h-3 w-36 rounded bg-neutral-300" />
          <div className="h-3 w-14 rounded bg-neutral-200" />
        </div>
        <div className="h-2 w-48 rounded bg-neutral-200" />
        <div className="h-2 w-40 rounded bg-neutral-200" />
      </div>

      <div className="p-2.5 rounded-lg bg-white/80 border border-black/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neutral-400" />
          <div className="h-2.5 w-24 rounded bg-neutral-300" />
        </div>
        <div className="h-2 w-16 rounded bg-neutral-300" />
      </div>
    </div>
  );
}

// Modern Grey Skeleton 2: Unified Local Event Bus Wireframe (127.0.0.1)
function LocalHarnessWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.04] relative overflow-hidden select-none">
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
        <div className="h-3.5 w-24 rounded bg-neutral-300" />
        <div className="h-3 w-16 rounded bg-neutral-200" />
      </div>

      {/* Modular Hub Nodes Wireframe */}
      <div className="grid grid-cols-3 gap-2 py-1">
        <div className="p-2.5 rounded-lg bg-white/90 border border-black/[0.04] space-y-1.5 flex flex-col items-center text-center">
          <div className="w-5 h-5 rounded bg-neutral-200" />
          <div className="h-2 w-10 rounded bg-neutral-300" />
        </div>
        <div className="p-2.5 rounded-lg bg-white/90 border border-black/[0.04] space-y-1.5 flex flex-col items-center text-center">
          <div className="w-5 h-5 rounded bg-neutral-300" />
          <div className="h-2 w-12 rounded bg-neutral-300" />
        </div>
        <div className="p-2.5 rounded-lg bg-white/90 border border-black/[0.04] space-y-1.5 flex flex-col items-center text-center">
          <div className="w-5 h-5 rounded bg-neutral-200" />
          <div className="h-2 w-10 rounded bg-neutral-300" />
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-white/80 border border-black/[0.04] flex items-center justify-between">
        <div className="h-2.5 w-28 rounded bg-neutral-300" />
        <div className="h-2 w-12 rounded bg-neutral-300" />
      </div>
    </div>
  );
}

// Modern Grey Skeleton 3: Air-Gapped Local Storage Partition Wireframe
function StorageVaultWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.04] relative overflow-hidden select-none">
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded bg-neutral-300" />
          <div className="h-3 w-28 rounded bg-neutral-300" />
        </div>
        <div className="h-3 w-14 rounded bg-neutral-200" />
      </div>

      <div className="space-y-2 py-1">
        <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 border border-black/[0.03]">
          <div className="h-2 w-32 rounded bg-neutral-300" />
          <div className="h-2 w-10 rounded bg-neutral-200" />
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 border border-black/[0.03]">
          <div className="h-2 w-28 rounded bg-neutral-300" />
          <div className="h-2 w-12 rounded bg-neutral-200" />
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-white/80 border border-black/[0.04] flex items-center justify-between">
        <div className="h-2.5 w-32 rounded bg-neutral-300" />
        <div className="h-2 w-14 rounded bg-neutral-300" />
      </div>
    </div>
  );
}

export default function HowItWorksSection() {
  const cards = [
    {
      id: 'machine',
      icon: <Cpu className="w-4 h-4 text-neutral-600" />,
      title: 'Your agents, your machine',
      text: 'Bots run on the claude, codex, and grok CLIs already installed on your computer, using your logins and subscriptions, with zero proxy in the middle.',
      illustration: <AgentRuntimeWireframe />,
    },
    {
      id: 'harness',
      icon: <Terminal className="w-4 h-4 text-neutral-600" />,
      title: 'One local harness',
      text: 'A single lightweight daemon on 127.0.0.1 orchestrates every agent process and normalizes provider APIs into a unified reactive stream.',
      illustration: <LocalHarnessWireframe />,
    },
    {
      id: 'storage',
      icon: <HardDrive className="w-4 h-4 text-neutral-600" />,
      title: 'Nothing leaves unless you send it',
      text: 'Transcripts, keys, and events live in ~/.amethyst on your own SSD. Local-first is the architecture, not an optional toggle.',
      illustration: <StorageVaultWireframe />,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading with ZERO indicator badges */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-14 sm:mb-18 text-center max-w-3xl mx-auto"
        >
          <h2 className="font-heading font-medium text-3xl sm:text-5xl tracking-tight text-[#181F2F] mb-4">
            Ask in one line. It picks the tools. You see what it did.
          </h2>
          <p className="font-body text-base text-neutral-600 leading-relaxed">
            Deterministic state machines replace stochastic prompt chaining. You get predictable, verifiable steps every turn.
          </p>
        </motion.div>

        {/* 3 Pillars Grid with Modern Grey Skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.65, enterAt(idx, 0.1))}
              whileHover={{ y: -3, transition: { duration: 0.25 } }}
              className="flex flex-col group p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] transition-all duration-300"
            >
              {/* Wireframe Stage */}
              <div className="w-full mb-6">
                {card.illustration}
              </div>

              {/* Title with Icon */}
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="p-1.5 rounded-md bg-neutral-100 shrink-0">
                  {card.icon}
                </span>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-[#181F2F] tracking-tight">
                  {card.title}
                </h3>
              </div>

              {/* Body Text */}
              <p className="font-body text-xs sm:text-[13.5px] text-neutral-600 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-sections-customerstoriessection-jsx"></a>
## File 18/52: SECTION: CUSTOMER STORIES & BENCHMARKS
**Path:** `src/components/sections/CustomerStoriesSection.jsx`

```jsx
import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

export default function CustomerStoriesSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight">
            More customer stories
          </h2>
        </motion.div>

        {/* 4-Column Masonry Flow with Top & Bottom Fade Vignettes (PubQ Staggered Layout) */}
        <div className="relative h-[860px] sm:h-[940px] lg:h-[1020px] overflow-hidden select-none">
          {/* Top & Bottom Soft Vignette Gradients */}
          <div className="absolute top-0 inset-x-0 h-28 sm:h-36 bg-gradient-to-b from-[#F7F7F5] via-[#F7F7F5]/85 to-transparent pointer-events-none z-20" />
          <div className="absolute bottom-0 inset-x-0 h-36 sm:h-52 bg-gradient-to-t from-[#F7F7F5] via-[#F7F7F5]/90 to-transparent pointer-events-none z-20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {/* ============================================================
                COLUMN 1 (Staggered Offset: -mt-14 sm:-mt-20)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0)}
              className="flex flex-col gap-5 -mt-12 sm:-mt-16 lg:-mt-20"
            >
              {/* Card 1.1: Peek-in Quote Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;That&rsquo;s it... Every routine task has been delegated to local agents without complex configurations.&rdquo;
                </p>
              </div>

              {/* Card 1.2: Brand Logo & Person Pill Card (Exact PubQ Match) */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#181F2F] text-white flex items-center justify-center font-heading font-black text-xs tracking-wider shrink-0 shadow-xs">
                    SOBI
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[14px] text-[#181F2F]">
                      Bibbi Kesenci
                    </h3>
                    <p className="font-body text-xs text-neutral-500">
                      CEO, Sobi
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 1.3: Quote Card with Company Attribution */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                  &ldquo;We started with Amethyst in 2024, focused on their app. Since then, the partnership has grown &mdash; today Amethyst supports several of our developer workflows and sales channels.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Product Owner
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Global contract catering company
                  </p>
                </div>
              </div>

              {/* Card 1.4: Media Visual Card with Rounded-XL Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden min-h-[200px] bg-neutral-900 border border-black/[0.06] shadow-xs group cursor-pointer flex flex-col justify-between p-6">
                <img
                  src="/contents/robot-gripper.jpg"
                  alt="Sobi workspace"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 text-white font-heading font-black text-[10px] tracking-wider">
                    SOBI
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>
                <div className="relative z-10 text-white">
                  <span className="font-heading font-semibold text-xs text-white/90">
                    Sobi Robotics & Automation
                  </span>
                </div>
              </div>

              {/* Card 1.5: Deep Architecture Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                  &ldquo;The speed of local reasoning and zero dependency on remote clouds changed how our team ships code daily.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Staff Engineer
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Autonomous Systems Lab
                  </p>
                </div>
              </div>

              {/* Card 1.6: Bottom Peek Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;Routine data extraction used to take hours. Now it takes seconds right inside our terminal.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* ============================================================
                COLUMN 2 (Staggered Offset: -mt-4 sm:-mt-6)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.1)}
              className="flex flex-col gap-5 -mt-3 sm:-mt-5 lg:-mt-6"
            >
              {/* Card 2.1: Author Avatar Peek at Top */}
              <div className="p-5 sm:p-6 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-3.5">
                <img
                  src="/team/wendy.jpg"
                  alt="Manager"
                  className="w-9 h-9 rounded-full object-cover shrink-0"
                />
                <span className="font-body text-[12px] text-neutral-600 font-medium">
                  Manager, World of Food
                </span>
              </div>

              {/* Card 2.2: Quote Card with Philip Luu */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                  &ldquo;Everything&rsquo;s automated on our local machines, so tasks execute in seconds without waiting for queues. Both we and our team save hours each day.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/david.jpg"
                    alt="Philip Luu"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                      Philip Luu
                    </h4>
                    <p className="font-body text-[11px] text-neutral-500">
                      Owner, Rice & Noodles
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2.3: Visual Media Card with Rounded-XL Purple Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden min-h-[210px] bg-[#1A1F2C] border border-black/[0.06] shadow-sm group cursor-pointer flex flex-col justify-between p-6 text-white">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-45 group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: 'url(/about-rock-meadow.jpg)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E131F]/90 via-[#0E131F]/50 to-transparent" />

                <div className="relative z-10">
                  <span className="font-heading font-black text-xs tracking-wider uppercase text-white/90">
                    RICE & NOODLES
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div>
                    <h4 className="font-heading font-semibold text-sm sm:text-base text-white tracking-tight">
                      Rice & Noodles
                    </h4>
                    <p className="font-body text-[11px] text-white/70">
                      Read customer story
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>
              </div>

              {/* Card 2.4: Quote Card (Operations Lead) */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                  &ldquo;When we update schemas or product configs, it syncs everywhere instantly. If something fails, it alerts our team before any user notices.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Operations Lead
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Retail Operations
                  </p>
                </div>
              </div>

              {/* Card 2.5: Security & Privacy Quote with Kunal */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-5">
                  &ldquo;Having our company documentation indexed on-device means queries never leave our hardware perimeter.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/kunal_bagate.png"
                    alt="Security Analyst"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                      Marcus Vance
                    </h4>
                    <p className="font-body text-[11px] text-neutral-500">
                      Security Analyst, FinTech Group
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2.6: Bottom Peek Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;The agent just reads the diff, asks for permission, and commits. Clean and reliable.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* ============================================================
                COLUMN 3 (Staggered Higher: -mt-16 sm:-mt-22)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.2)}
              className="flex flex-col gap-5 -mt-14 sm:-mt-18 lg:-mt-22"
            >
              {/* Card 3.1: Cutoff Quote Snippet Peeking at Top */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13px] text-[#242A38] leading-[1.6] mb-3">
                  &ldquo;...sales channels. For us, Amethyst is an important part of modernizing and simplifying our autonomous delivery.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Product Owner
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Global contract catering company
                  </p>
                </div>
              </div>

              {/* Card 3.2: Taller Main Quote Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-8">
                  &ldquo;What really stands out is how intuitive and user-friendly the system is &mdash; both for our administrators and for our developers, who get a seamless experience throughout the entire execution journey.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Product Owner
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Global contract catering company
                  </p>
                </div>
              </div>

              {/* Card 3.3: Quote Card with Ronja Jännebring */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                  &ldquo;Whenever our suppliers update catalogs or terms, Amethyst indexes everything locally so we can cross-examine contracts in seconds.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/zuzanna.jpg"
                    alt="Ronja Jännebring"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                      Ronja J&auml;nnebring
                    </h4>
                    <p className="font-body text-[11px] text-neutral-500">
                      Manager, World of Food
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3.4: Brand Partnership Highlight */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="px-3 py-1 rounded-lg bg-[#181F2F] text-white font-heading font-black text-[11px] tracking-wider">
                    SOBI
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400">PARTNER 2024</span>
                </div>
                <p className="font-body text-[13px] text-[#242A38] leading-[1.5]">
                  Live across 4 operational hubs with zero downtime or cloud sync latency.
                </p>
              </div>

              {/* Card 3.5: Compliance Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-4">
                  &ldquo;The local-first architecture solved all our GDPR compliance bottlenecks overnight.&rdquo;
                </p>
                <div>
                  <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                    Chief Information Officer
                  </h4>
                  <p className="font-body text-[11px] text-neutral-500">
                    Nordic Retail Alliance
                  </p>
                </div>
              </div>

              {/* Card 3.6: Bottom Peek Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;Zero token costs on repetitive cron workflows saved our infrastructure budget.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* ============================================================
                COLUMN 4 (Staggered Offset: -mt-8 sm:-mt-12)
               ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.3)}
              className="flex flex-col gap-5 -mt-6 sm:-mt-9 lg:-mt-12"
            >
              {/* Card 4.1: Top Media Pill Peeking at Top with Rounded-XL Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden p-5 sm:p-6 bg-[#18202F] text-white flex items-center justify-between shadow-[0_8px_24px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                <div>
                  <span className="font-body text-xs sm:text-[13px] text-white/90">Read customer story</span>
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </div>
              </div>

              {/* Card 4.2: Infrastructure Quote Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-6">
                  &ldquo;We replaced five brittle cloud connectors with a single local daemon. Everything stays instantly responsive, even offline on a flight.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/felix.jpg"
                    alt="Felix S."
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                      Felix S.
                    </h4>
                    <p className="font-body text-[11px] text-neutral-500">
                      Infrastructure Lead, Sync Labs
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4.3: Secondary Quote Card with Bilal */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6] mb-5">
                  &ldquo;Local agent loops with human-in-the-loop approvals are the only architecture we trust to run shell commands in developer environments.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/team/bilal_rukundi.png"
                    alt="Bilal Rukundi"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-[13px] text-[#181F2F]">
                      Bilal Rukundi
                    </h4>
                    <p className="font-body text-[11px] text-neutral-500">
                      Core Architecture, Amethyst
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4.4: SOBI Centered Pill Card */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
                <div className="px-6 py-3 rounded-xl bg-[#181F2F] text-white font-heading font-black text-xs tracking-wider shadow-xs">
                  SOBI
                </div>
              </div>

              {/* Card 4.5: Studio / Workspace Media Card with Rounded-XL Arrow Button */}
              <div className="relative rounded-[22px] overflow-hidden min-h-[175px] bg-[#121622] border border-black/[0.06] shadow-xs group cursor-pointer flex flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-semibold text-xs sm:text-sm text-white/95">
                    Nexus Labs Case Study
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-[#873FFF] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>
                <p className="font-body text-[12px] text-white/70">
                  Read full autonomous deployment walkthrough
                </p>
              </div>

              {/* Card 4.6: Bottom Peek Quote */}
              <div className="p-6 sm:p-7 rounded-[22px] bg-white border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <p className="font-body text-[13.5px] text-[#242A38] leading-[1.6]">
                  &ldquo;An operating system that actually respects local privacy while staying genuinely helpful.&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-sections-faqsection-jsx"></a>
## File 19/52: SECTION: FAQ ACCORDION
**Path:** `src/components/sections/FaqSection.jsx`

```jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

const FAQ_ITEMS = [
  {
    id: '01',
    number: '01',
    question: 'What do I need to get started with Amethyst?',
    answer:
      'Amethyst runs with a single command on macOS, Linux, and Windows. You only need your computer and your favorite local model runtime (like Ollama or LM Studio) or LLM API keys (Claude, OpenAI, Groq).',
  },
  {
    id: '02',
    number: '02',
    question: 'How does local-first privacy protect my code and credentials?',
    answer:
      'Amethyst operates entirely on your local machine with an air-gapped SQLite database and OS Keychain storage. Zero source code, telemetry, or conversation transcripts are ever sent to central servers.',
  },
  {
    id: '03',
    number: '03',
    question: 'Can I run agents completely offline with zero API costs?',
    answer:
      'Yes. Amethyst includes native local-model support for Ollama, llama.cpp, and LM Studio. You can run air-gapped open-weight models like Llama 3, DeepSeek, and Mistral with 100% offline autonomy and zero subscription fees.',
  },
  {
    id: '04',
    number: '04',
    question: 'How do agents connect to my desktop applications?',
    answer:
      'Agents connect through local protocols and OS accessibility APIs to tools like VS Code, Git, Slack, Chrome, PostgreSQL, and terminal shells. Every mutating action requires explicit user permission before execution.',
  },
  {
    id: '05',
    number: '05',
    question: 'What happens when my computer sleeps or shuts down?',
    answer:
      'Because Amethyst runs locally on your device, active agent loops pause automatically when your machine sleeps. If you need 24/7 background agents, you can run the amethyst daemon on a home lab server or Docker container.',
  },
  {
    id: '06',
    number: '06',
    question: 'Is Amethyst free and open source?',
    answer:
      'Yes. Amethyst is 100% free and open source under the permissive MIT license. You own your code, your models, and your data forever with zero vendor lock-in.',
  },
];

export default function FaqSection() {
  // In the reference layout, item 02 is open by default
  const [openIndex, setOpenIndex] = useState(1);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 lg:py-36 px-4 sm:px-6 lg:px-12 relative overflow-hidden border-t border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* ============================================================
              LEFT COLUMN (Eyebrow, Multi-line Title, Subtext, Coral Button)
             ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7)}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              {/* Eyebrow tag */}
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-8 sm:mb-10">
                FAQS
              </p>

              {/* Exact multi-line headline format */}
              <h2 className="font-heading font-light sm:font-normal text-4xl sm:text-5xl lg:text-[56px] text-[#181F2F] leading-[1.08] tracking-[-0.03em] mb-10 sm:mb-12">
                If some
                <br />
                things
                <br />
                wouldn&rsquo;t be
                <br />
                clear, some
                <br />
                answers
              </h2>

              {/* Subtext */}
              <div className="font-body text-neutral-600 text-sm sm:text-base leading-relaxed mb-8 sm:mb-10">
                <p>Still need help?</p>
                <p>Join with us to find answers.</p>
              </div>

              {/* Architectural Community Button (#181F2F matching design system) */}
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#181F2F] text-white font-body font-medium text-sm tracking-tight shadow-[0_4px_16px_rgba(24,31,47,0.18)] hover:bg-[#121622] active:scale-[0.97] transition-all duration-200 cursor-pointer"
              >
                Join our community
              </a>
            </div>
          </motion.div>

          {/* ============================================================
              RIGHT COLUMN (Numbered Accordion Items 01 - 06)
             ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7, 0.1)}
            className="lg:col-span-7 flex flex-col border-t border-black/[0.08]"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={item.id}
                  className="border-b border-black/[0.08] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    className="w-full py-6 sm:py-7 flex items-start justify-between gap-4 text-left cursor-pointer group select-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4 sm:gap-6 flex-1 min-w-0 pr-4">
                      {/* Item Number (01, 02, etc.) */}
                      <span className="font-mono text-xs sm:text-sm text-neutral-400 pt-0.5 sm:pt-1 w-6 sm:w-8 shrink-0">
                        {item.number}
                      </span>

                      {/* Question Text */}
                      <div className="flex-1">
                        <span
                          className={`font-heading text-base sm:text-[18px] font-normal tracking-tight transition-colors duration-200 ${
                            isOpen
                              ? 'text-[#181F2F] font-medium'
                              : 'text-[#181F2F]/80 group-hover:text-[#181F2F]'
                          }`}
                        >
                          {item.question}
                        </span>

                        {/* Animated Answer Body */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.32,
                                ease: [0.23, 1, 0.32, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3 sm:pt-4 text-neutral-600 font-body text-sm sm:text-[14.5px] leading-relaxed max-w-xl">
                                {item.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Architectural Indicator: Hollow tick when closed, solid Amethyst purple tick when open */}
                    <div className="pt-1.5 sm:pt-2 shrink-0">
                      {isOpen ? (
                        <motion.span
                          layoutId={`indicator-${item.id}`}
                          className="w-2.5 h-2.5 rounded-[3px] bg-[#873FFF] shadow-[0_0_8px_rgba(135,63,255,0.4)] block"
                        />
                      ) : (
                        <span className="w-2.5 h-2.5 rounded-[3px] border border-black/30 block group-hover:border-black/60 transition-colors" />
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-sections-installsection-jsx"></a>
## File 20/52: SECTION: INSTALL & QUICKSTART CLI
**Path:** `src/components/sections/InstallSection.jsx`

```jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Apple,
  Smartphone,
  Terminal,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

function WindowsIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.8" />
    </svg>
  );
}

function LinuxTuxIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 7.5 7.8 8.4 8.3 9.1C6.9 10.3 6 12 6 14C6 14.9 6.2 15.7 6.6 16.4C5.1 17.3 4 19 4 21H6C6 19.3 7.3 18 9 18C9.3 18 9.7 18.1 10 18.2C10.6 18.7 11.3 19 12 19C12.7 19 13.4 18.7 14 18.2C14.3 18.1 14.7 18 15 18C16.7 18 18 19.3 18 21H20C20 19 18.9 17.3 17.4 16.4C17.8 15.7 18 14.9 18 14C18 12 17.1 10.3 15.7 9.1C16.2 8.4 16.5 7.5 16.5 6.5C16.5 4 14.5 2 12 2Z" />
    </svg>
  );
}

export default function InstallSection() {
  const [copiedMac, setCopiedMac] = useState(false);
  const [copiedLinux, setCopiedLinux] = useState(false);
  const [copiedWindows, setCopiedWindows] = useState(false);

  const handleCopy = (text, setCopied) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="install"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Clean Editorial Header (Zero indicator badges, zero circle pills) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-14 sm:mb-18"
        >
          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-3">
            Install once. Run everywhere.
          </h2>
          <p className="font-body text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed">
            Put Amethyst on the computer your agents run on, then pair your phone from it. Universal packages with zero external daemon requirements.
          </p>
        </motion.div>

        {/* 4 Clean Architectural Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Card 1: macOS */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.05)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
                <Apple className="w-5 h-5" />
              </div>

              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                macOS
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Apple Silicon & Intel</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Open Amethyst and it starts the host itself. Or install directly with Homebrew:
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#181F2F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
                <span className="truncate mr-2 select-all">brew install --cask amethyst</span>
                <button
                  type="button"
                  onClick={() => handleCopy('brew install --cask amethyst', setCopiedMac)}
                  className="text-white/50 hover:text-white transition-colors cursor-pointer shrink-0 p-1"
                  title="Copy command"
                >
                  {copiedMac ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-white/60 hover:text-white" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Downloading Amethyst for macOS (Apple Silicon & Intel .dmg)...')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <Apple className="w-3.5 h-3.5" />
              <span>Download for Mac</span>
            </button>
          </motion.div>

          {/* Card 2: Windows */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.1)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
                <WindowsIcon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                Windows
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Windows 10 / 11 (x64 / ARM)</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Run the installer and Amethyst starts the host itself. Automatically pairs with your local WSL2 environment.
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#181F2F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
                <span className="truncate mr-2 select-all">winget install Amethyst.App</span>
                <button
                  type="button"
                  onClick={() => handleCopy('winget install Amethyst.App', setCopiedWindows)}
                  className="text-white/50 hover:text-white transition-colors cursor-pointer shrink-0 p-1"
                  title="Copy command"
                >
                  {copiedWindows ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-white/60 hover:text-white" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Downloading Amethyst Installer for Windows (x64 / ARM64 .exe)...')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <WindowsIcon className="w-3.5 h-3.5" />
              <span>Download for PC</span>
            </button>
          </motion.div>

          {/* Card 3: Linux & Servers */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.15)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
                <LinuxTuxIcon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                Linux & Servers
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Debian · Ubuntu · Arch</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Desktop app plus headless daemon for cloud VPS and homelabs with zero display required:
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#181F2F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
                <span className="truncate mr-2 select-all">curl -fsSL https://get.amethyst.app | sh</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('curl -fsSL https://get.amethyst.app | sh', setCopiedLinux)
                  }
                  className="text-white/50 hover:text-white transition-colors cursor-pointer shrink-0 p-1"
                  title="Copy curl script"
                >
                  {copiedLinux ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-white/60 hover:text-white" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Linux Package: .deb, .rpm, and AppImage available on GitHub Releases.')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Server Docs & CLI</span>
            </button>
          </motion.div>

          {/* Card 4: Mobile Companion */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.2)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                iOS & Android
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Private Mobile Companion</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Pair your phone with your machine via encrypted peer-to-peer wireguard loop. Control tasks from anywhere.
              </p>

              <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.04] mb-6 space-y-1">
                <div className="h-2 w-32 rounded bg-neutral-300" />
                <div className="h-2 w-20 rounded bg-neutral-200" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Mobile companion pairing available in desktop app settings.')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get Mobile Companion</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-sections-meetyourfirstbotsection-jsx"></a>
## File 21/52: SECTION: MEET YOUR FIRST BOT / AI WORKER
**Path:** `src/components/sections/MeetYourFirstBotSection.jsx`

```jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Terminal, ArrowUpRight } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

// Architectural First Bot Runtime Skeleton Wireframe
function FirstBotRuntimeSkeleton() {
  return (
    <div className="relative w-full max-w-[520px] rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden select-none text-left">
      {/* Subtle Ambient Shimmer */}
      <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-35 z-10" />

      {/* Title Bar */}
      <div className="h-10 px-4 bg-neutral-50 border-b border-black/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
        </div>
        <div className="h-4 w-32 rounded bg-neutral-200" />
        <div className="h-4 w-12 rounded bg-neutral-200" />
      </div>

      {/* Terminal Wireframe Canvas */}
      <div className="p-6 space-y-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-neutral-800">
          <span className="text-neutral-400">$</span>
          <span className="font-semibold">amethyst bot init --local</span>
        </div>

        <div className="space-y-2 pt-2 border-t border-black/[0.04]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-[1px] bg-neutral-400" />
              <div className="h-2.5 w-36 rounded bg-neutral-300" />
            </div>
            <div className="h-2 w-16 rounded bg-neutral-200" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-[1px] bg-neutral-400" />
              <div className="h-2.5 w-44 rounded bg-neutral-300" />
            </div>
            <div className="h-2 w-12 rounded bg-neutral-200" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-[1px] bg-neutral-400" />
              <div className="h-2.5 w-40 rounded bg-neutral-300" />
            </div>
            <div className="h-2 w-14 rounded bg-neutral-200" />
          </div>
        </div>

        {/* Status Box */}
        <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.04] flex items-center justify-between mt-4">
          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded bg-neutral-300" />
            <div className="h-2.5 w-32 rounded bg-neutral-300" />
          </div>
          <div className="h-2 w-16 rounded bg-neutral-300" />
        </div>
      </div>
    </div>
  );
}

export default function MeetYourFirstBotSection() {
  const [downloadOS, setDownloadOS] = useState('macOS (Apple Silicon)');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const OS_OPTIONS = [
    'macOS (Apple Silicon)',
    'macOS (Intel)',
    'Windows (x64 / ARM)',
    'Ubuntu / Debian',
    'Fedora / Arch',
    'Docker Container',
  ];

  return (
    <section
      id="first-bot"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden flex flex-col items-center text-center"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center relative z-10">
        {/* Header Title (Zero indicator badges) */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-4"
        >
          Meet your first bot.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.1)}
          className="font-body text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed mb-8"
        >
          Free and open source under MIT. Connect your preferred model provider (Claude, OpenAI, Ollama) and start with a meaningful workflow in under two minutes.
        </motion.p>

        {/* Action Buttons: Architectural Dropdown + Secondary GitHub Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.15)}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-10 relative z-20"
        >
          {/* Platform Selector Dropdown */}
          <div className="relative inline-flex items-center">
            <button
              type="button"
              onClick={() => alert(`Starting download for Amethyst on ${downloadOS}...`)}
              className="px-5 py-3 rounded-l-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer border-r border-white/15"
            >
              Download for {downloadOS}
            </button>

            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="px-3 py-3 rounded-r-xl bg-[#181F2F] hover:bg-black text-white border-l-0 cursor-pointer flex items-center justify-center transition-colors"
              title="Select Platform"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute left-0 top-full mt-2 w-64 rounded-xl bg-[#181F2F] border border-white/10 p-2 shadow-2xl text-left z-30 font-body text-xs text-white"
                >
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-neutral-400 border-b border-white/10 mb-1">
                    Select Target OS
                  </div>
                  {OS_OPTIONS.map((os) => (
                    <button
                      key={os}
                      type="button"
                      onClick={() => {
                        setDownloadOS(os);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                        downloadOS === os
                          ? 'bg-white/20 text-white font-semibold'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{os}</span>
                      {downloadOS === os && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary GitHub Action */}
          <a
            href="https://github.com/Wayn-Git/Amethyst"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-black/15 bg-white hover:bg-neutral-50 text-[#181F2F] font-mono text-xs uppercase tracking-wider transition-colors shadow-2xs"
          >
            <span>View Source on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
          </a>
        </motion.div>

        {/* Documentation Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7, 0.2)}
          className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-neutral-600 mb-12"
        >
          <a
            href="https://github.com/Wayn-Git/Amethyst#installation"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Installation docs
          </a>
          <a
            href="https://discord.gg"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Discord community
          </a>
          <a
            href="https://github.com/Wayn-Git/Amethyst/issues"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Report an issue
          </a>
        </motion.div>

        {/* Architectural Grey Wireframe Skeleton (Replaces Cartoon Mascot) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.8, 0.25)}
          className="relative w-full flex justify-center mt-2"
        >
          <FirstBotRuntimeSkeleton />
        </motion.div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-meettheteam-jsx"></a>
## File 22/52: SECTION: MEET THE TEAM / FOUNDERS
**Path:** `src/components/MeetTheTeam.jsx`

```jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  OrganicCard,
  OrganicCardBody,
  OrganicCardBand,
  OrganicCardFooter,
  OrganicCardFooterLabel,
  OrganicCardFooterIcon,
} from './ui/OrganicCard';
import { OrganicButton } from './ui/OrganicButton';
import { InViewTitle } from './ui/InViewTitle';
import { TextReveal } from './ui/TextReveal';
import { PartnerLogo, PartnerVisual } from './InvestorVisuals';
import Footer from './Footer';
import { enter, enterAt, ENTER_EASE, PACE, SCROLL_VIEWPORT } from '../lib/reveal';


// Leadership Team data with authentic photos
const leadershipTeam = [
  {
    id: 'bilal',
    name: 'Bilal Rukundi',
    role: 'FOUNDER & CORE ENGINEERING · STUDENT',
    image: '/team/bilal_rukundi.png',
    objectPosition: 'center 20%',
    buttonTheme: 'lime',
    shortBio:
      'Bilal started Amethyst and built the parts it runs on — the vault, the agent loop, the permission gate, and the interface you actually use.',
    bioParagraphs: [
      'Bilal is a student who started Amethyst because he wanted one place for his own notes, links and files that an agent could genuinely work with — and that stayed on his machine.',
      'He built the core of it: the markdown vault and its semantic and keyword search, the Director loop that reasons through a request and picks the tools for it, and the permission gate that keeps reads, writes and shell commands on separate explicit approvals.',
      'He also owns the surface people judge the project by — the views, the motion, and the install path, so that cloning the repository and running it takes minutes rather than an afternoon.',
    ],
    linkedin: "https://www.linkedin.com/in/bilal-rukundi/",
  },
  {
    id: 'kunal',
    name: 'Kunal Bagate',
    role: 'QUALITY & RELIABILITY',
    image: '/team/kunal_bagate.png',
    objectPosition: 'center 5%',
    buttonTheme: 'dark',
    shortBio:
      'Kunal reproduces the thing that broke, files it properly, and checks the fix instead of assuming it worked.',
    bioParagraphs: [
      'Kunal handles testing and bug fixing across Amethyst. When something behaves badly, he turns it into a repeatable case: the exact steps, the state it needs, and what should have happened instead.',
      'That habit is what makes a fix count. He verifies the change against the original repro, checks the paths next to it that share the same assumption, and keeps the regression suite honest so the same bug does not come back wearing a new face.',
      'It is the least glamorous layer of the project and one of the most load-bearing — a personal AI you cannot trust to behave the same way twice is not worth running.',
    ],
    linkedin: "https://www.linkedin.com/in/kunal-bagate/",
  },
  {
    id: 'mohanish',
    name: 'Mohanish Kumar',
    role: 'DOCUMENTATION',
    image: '/team/mohanish_kumar.png',
    objectPosition: 'center 12%',
    buttonTheme: 'dark',
    shortBio:
      'Mohanish writes the guides that turn “clone and run” into something a stranger can follow without asking anyone.',
    bioParagraphs: [
      "Mohanish owns Amethyst's documentation — the quickstart, the architecture notes, and the explanations that sit between them.",
      "He writes from the reader's side: if a step only works for someone who already knows what the author meant, it is not finished. That means real commands, real output, and honest notes about what a feature does and does not do yet.",
      "On an open-source project the documentation is the front door. Most people who clone the repository never open an issue — they either get running from the README or they quietly leave."
    ],
    linkedin: "https://www.linkedin.com/in/mohanish-kumar-4b9622372/",
  },
  {
    id: 'vedant',
    name: 'Vedant Palai',
    role: 'REPOSITORY & RELEASES',
    image: null,
    objectPosition: 'center top',
    buttonTheme: 'dark',
    shortBio:
      'Vedant keeps the repository healthy — pull requests reviewed and landed, issues triaged and reported, and a changelog that says what changed and why.',
    bioParagraphs: [
      'Vedant looks after the GitHub side of Amethyst: reviewing pull requests, triaging issues, and reporting problems clearly enough that they can be acted on rather than argued about.',
      'He is the reason contribution stays possible as the project grows. A contribution that is never answered is a contributor lost, so his work is mostly about keeping the queue legible — what is open, what is blocked, and what is actually fixed.',
      'It also keeps the project honest with itself. A changelog and a clean issue trail are the only history an open-source project has, and they are what a stranger reads before deciding to trust the code.',
    ],
    linkedin: "https://www.linkedin.com/in/vedant-palai-4307b5377/",
  },
];


// Scientific & Technical Advisory Board (Matching IntegratedBio Image 2)
const advisoryBoard = [
  {
    id: 'salko',
    name: 'Salko Hajrić',
    role: 'FULL-STACK DEVELOPER',
    image: '/team/salko.png',
    objectPosition: 'center top',
    affiliation: 'DCCS IT Business Solutions',
    bio: 'Full-stack developer based in Tuzla, Bosnia and Herzegovina, with a background in web development and electrical engineering studies.',
    bioParagraphs: [
      'Salko is a full-stack developer at DCCS IT Business Solutions. His work spans the frontend and backend of web applications.',
      'His profile lists experience with JavaScript, Node.js, React, Next.js, NestJS, and SQL and NoSQL databases, alongside electrical engineering studies at the University of Tuzla.',
    ],
    linkedin: 'https://www.linkedin.com/in/salko-hajri%C4%87-3487101a6/',
  },
  {
    id: 'Mayur',
    name: 'Mayur Gund',
    role: 'CLOUD & SOFTWARE DEVELOPMENT',
    image: '/team/mayur_gund.png',
    objectPosition: 'center 12%',
    affiliation: '',
    bio: 'Technology practitioner based in Pune with interests in cloud computing, web development, and practical applications of artificial intelligence.',
    bioParagraphs: [
      'Mayur explores cloud technologies and software development, sharing perspectives on infrastructure resilience, cloud independence, and the evolving role of AI in development.',
      'His profile lists coursework and certifications in JavaScript, full-stack web development, generative AI, large language models, responsible AI, and AI/ML for geodata analysis.',
    ],
    linkedin: 'https://www.linkedin.com/in/mayurgund99/',
  },
  {
    id: 'vikramsinh',
    name: 'Vikramsinh Saste',
    role: 'HEAD OF AI/ML DEPARTMENT & AI EDUCATOR',
    image: '/team/vikramsinh.png',
    objectPosition: 'center top',
    affiliation: 'RIT Polytechnic, Lohagaon, Pune',
    bio: 'Electrical engineer turned AI educator, leading the AI/ML department at RIT Polytechnic and supporting practical, responsible AI learning.',
    bioParagraphs: [
      'Vikramsinh heads the AI/ML department at RIT Polytechnic in Lohagaon, Pune. His work connects engineering education with the practical application of artificial intelligence.',
      'Through workshops, mentorship, and public speaking, he supports students and educators in developing AI skills, with an emphasis on real-world problem solving and ethical development.',
      'He is also the founder of the Association of AI Educators, extending his focus on AI education and community building.',
    ],
    linkedin: 'https://www.linkedin.com/in/vikramsinhsaste/',
  },


  // {
  //   id: 'uri',
  //   name: 'Uri Alon, PhD',
  //   role: 'PROFESSOR AT THE WEIZMANN INSTITUTE OF SCIENCE',
  //   image: '/team/uri.jpg',
  //   affiliation: 'Weizmann Institute of Science',
  //   bio: 'Pioneer in systems biology and network motifs. Author of An Introduction to Systems Biology and recipient of the Michael Bruno Memorial Award.',
  //   bioParagraphs: [
  //     'Uri Alon discovered basic network motifs—the recurring regulatory circuits that govern information processing in complex living networks.',
  //     'He is a professor at the Weizmann Institute of Science, author of the landmark text An Introduction to Systems Biology, and a member of EMBO and the Israel Academy of Sciences.',
  //     'Uri advises Amethyst on topological agent networks, cyclic graph resilience, and modular self-stabilizing orchestration protocols.',
  //   ],
  //   linkedin: 'https://linkedin.com',
  // },
  // {
  //   id: 'tony',
  //   name: 'Yuhuai (Tony) Wu, PhD',
  //   role: 'CO-FOUNDER OF XAI',
  //   image: '/team/tony.jpg',
  //   affiliation: 'xAI Co-Founder',
  //   bio: 'Co-founder of xAI together with Elon Musk. Led pre- and post-training of Grok, AI expert reasoning, and co-created Minerva and AlphaGeometry.',
  //   bioParagraphs: [
  //     'Tony Wu co-founded xAI together with Elon Musk, leading pre- and post-training for Grok and directing frontier research in autonomous mathematical reasoning.',
  //     'During his research at Google Research and Stanford, he co-invented AlphaGeometry and Minerva, models capable of solving Olympiad-level mathematical and geometric problems.',
  //     'Tony advises Amethyst on localized inference kernel optimization, test-time compute scaling, and deterministic reasoning trees.',
  //   ],
  //   linkedin: 'https://linkedin.com',
  // },
];

// 10 Core Project Inspirations & Foundations (Matching Screenshot Layout: 4 + 4 + 2 Grid)
const inspirations = [
  {
    id: 'integrated-bio',
    name: 'Integrated Bio',
    description:
      'Integrated Biosciences pioneered computational biology with generative AI. Their precision visual engineering, concentric geometry, and squircle aperture physics served as our direct design inspiration.',
    website: 'https://integratedbio.com',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    description:
      'Frontier model intelligence and reasoning capabilities interface directly with Amethyst’s local-first streaming kernel for multi-step agent execution.',
    website: 'https://openai.com',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description:
      'Constitutional AI principles and verifiable guardrail protocols empower Amethyst’s private memory engine with deterministic self-verification.',
    website: 'https://anthropic.com',
  },
  {
    id: 'apple',
    name: 'Apple Intelligence',
    description:
      'Silicon-level cryptographic isolation and on-device neural processing inspire Amethyst’s zero-leak architecture, running models with near-zero latency.',
    website: 'https://apple.com',
  },
  {
    id: 'deepmind',
    name: 'Google DeepMind',
    description:
      'AlphaFold and Gemini research into structured search spaces and latent space planning guide Amethyst’s autonomous multi-agent task planning.',
    website: 'https://deepmind.google',
  },
  {
    id: 'linux',
    name: 'Linux Kernel',
    description:
      'Decades of UNIX philosophy and deterministic process scheduling inspire Amethyst’s sub-millisecond IPC bus and sandboxed agent process isolation.',
    website: 'https://kernel.org',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    description:
      'Open-source machine learning weights, quantization toolchains, and community model standards power Amethyst’s plug-and-play local model execution.',
    website: 'https://huggingface.co',
  },
  {
    id: 'mit',
    name: 'MIT CSAIL',
    description:
      'Foundational research in distributed memory consistency, program synthesis, and provable algorithmic bounds guide Amethyst’s private knowledge graphs.',
    website: 'https://csail.mit.edu',
  },
  {
    id: 'pytorch',
    name: 'PyTorch Foundation',
    description:
      'Dynamic compute graphs, accelerated linear algebra kernels, and custom autograd operators drive Amethyst’s localized neural inference execution.',
    website: 'https://pytorch.org',
  },
  {
    id: 'ollama',
    name: 'Ollama Runtime',
    description:
      'Zero-configuration local model orchestration, llama.cpp quantization bindings, and on-device inference power Amethyst’s offline capabilities.',
    website: 'https://ollama.com',
  },
];

function LinkedInIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74V9.77H5.06v8.73h2.8z" />
    </svg>
  );
}

// Portrait component with photo image and fallback
function PersonPortrait({
  image,
  name,
  className = 'w-full h-full',
  objectPosition = 'center top',
}) {
  const [imageError, setImageError] = useState(false);

  if (image && !imageError) {
    return (
      <img
        src={image}
        alt={name}
        onError={() => setImageError(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover select-none ${className}`}
      />
    );
  }

  return (
    <div className={`w-full h-full flex items-center justify-center bg-[#E5E9E7] text-[#181F2F] ${className}`}>
      <span className="font-heading font-semibold text-lg uppercase tracking-wider">
        {name?.slice(0, 2)}
      </span>
    </div>
  );
}

export default function MeetTheTeam({ onBackHome }) {
  const [selectedTeammate, setSelectedTeammate] = useState(null);
  const [activeInspirationIndex, setActiveInspirationIndex] = useState(0);
  const [inspirationDirection, setInspirationDirection] = useState(1);
  const [hoveredInspirationId, setHoveredInspirationId] = useState(null);
  const [hoveredAdvisorId, setHoveredAdvisorId] = useState('jim');

  // Lock body scroll when profile sidebar is open
  useEffect(() => {
    if (selectedTeammate) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedTeammate]);

  const activeInspiration = inspirations[activeInspirationIndex] || inspirations[0];

  const handleSelectInspiration = (index) => {
    if (index === activeInspirationIndex) return;
    setInspirationDirection(index > activeInspirationIndex ? 1 : -1);
    setActiveInspirationIndex(index);
  };

  const handleScrollToWhatWeDo = () => {
    document.getElementById('what-we-do-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#F7F7F5] min-h-screen text-[#181F2F] font-body selection:bg-[#873FFF] selection:text-white pb-0">
      {/* =========================================================================
          1. HEADER & HERO CANVAS (Spacious IntegratedBio Layout & Color Curtain TextReveal)
          ========================================================================= */}
      {/* =========================================================================
          1. HEADER & HERO CANVAS (Spacious IntegratedBio Layout & Motion TextReveal)
          ========================================================================= */}
      <section className="w-full pt-32 sm:pt-40 md:pt-44 pb-14 sm:pb-20">
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Top Framing border line with animated scaleX entrance */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={enter(1.1)}
            style={{ transformOrigin: 'left' }}
            className="w-full border-t border-black/[0.08]"
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.8, 0.1)}
            className="pt-6 sm:pt-8 mb-8 sm:mb-12 flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-[2px] bg-[#A78BFA] shrink-0"
              />
              <span className="font-mono text-xs uppercase tracking-wider text-[#181F2F]/70">
                AMETHYST TEAM & ADVISORY
              </span>
            </div>
            <span className="text-xs font-mono text-[#181F2F]/50 tracking-wider"> · 2026</span>
          </motion.div>

          {/* Display Typography: "About the Team" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(1.0, 0.15)}
            className="pb-8 sm:pb-12"
          >
            <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-normal tracking-[-0.035em] leading-[1.02] text-[#181F2F]">
              <TextReveal
                text="About the Team"
                as="span"
                delay={0.1}
                className="inline-block"
              />
            </h1>
          </motion.div>

          {/* Hairline Divider with ScaleX wipe */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={enter(1.1, 0.25)}
            style={{ transformOrigin: 'left' }}
            className="w-full border-t border-black/[0.08] my-8 sm:my-10"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.9, 0.3)}
            className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mb-8 sm:mb-10"
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={handleScrollToWhatWeDo}
              aria-label="Scroll to What We Do"
              className="w-12 h-12 rounded-xl bg-[#1C262B] text-white flex items-center justify-center hover:bg-[#873FFF] transition-all duration-300 cursor-pointer shadow-md shrink-0 group"
            >
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4 stroke-[2.2]" />
              </motion.div>
            </motion.button>

            <InViewTitle
              text="At Amethyst, we're engineering the personal AI operating system — uniting frontier neural models, deterministic kernels, and ambient human experience."
              variant="blur"
              as="p"
              duration={1.8}
              className="font-body text-base sm:text-lg text-[#181F2F]/75 max-w-xl leading-relaxed text-left sm:text-right"
            />
          </motion.div>

          {/* Hero Stage Banner matching reference screenshot aspect ratio and 20px radius */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={enter(1.2, 0.35)}
            whileHover={{ scale: 1.006, transition: { duration: 0.4 } }}
            style={{
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              WebkitClipPath: 'inset(0% 0% 0% 0% round 20px)',
            }}
            className="w-full aspect-[16/9] sm:aspect-[2.1/1] md:aspect-[2.35/1] max-h-[520px] rounded-[20px] overflow-hidden border border-black/[0.08] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.18)] relative [isolation:isolate] [transform:translateZ(0)] bg-[#0E131F]"
          >
            <video
              src="/background/Night sky (1).mp4"
              poster="/hero-ribbon.jpg"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          2. WHAT WE DO / MISSION STATEMENT (EXACT MATCH TO REFERENCE IMAGE 4)
          Solid Color Blocks Sequential Unmasking Animation & 100% Horizontal Space Utilization
          ========================================================================= */}
      <section id="what-we-do-section" className="w-full py-20 sm:py-28 lg:py-36 border-t border-black/[0.08]">
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Pill Eyebrow Badge matching Image 4 */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(0.85)}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs"
              >
                <span
                  className="w-2.5 h-2.5 rounded-[2px] bg-[#A78BFA] shrink-0"
                />
                <InViewTitle text="WHAT WE DO" variant="tracking" as="span" />
              </motion.div>
            </div>

            {/* Right Column: Giant Mission Statement spanning full available width */}
            <div className="lg:col-span-9">
              <InViewTitle
                text="At Amethyst, we build software where your information stays on your machine and an agent can actually do something with it — searchable, inspectable, and never locked behind someone else's server."
                variant="line"
                duration={1.8}
                lines={[
                  "At Amethyst, we build software where your information",
                  "stays on your machine and an agent can actually do something with it —",
                  "searchable, inspectable, and never locked behind someone else's server."
                ]}
                as="h2"
                className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-[46px] font-normal text-[#181F2F] leading-[1.18] tracking-tight w-full mb-12 sm:mb-16"
              />

              {/* Two-Column Editorial Copy & Connected Pill Button */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(1.1)}
                style={{ transformOrigin: 'left' }}
                className="w-full border-t border-black/[0.08]"
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start pt-8">
                <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 font-body text-sm sm:text-base text-[#181F2F]/70 leading-relaxed">
                  <motion.p
                    initial={{ opacity: 0, y: 24, filter: 'blur(3px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={SCROLL_VIEWPORT}
                    transition={enter(0.9)}
                  >
                    Amethyst is a personal knowledge base that runs on your own machine. Your notes, links, files and conversations live in one place you can read, edit and back up — and one agent works from that same place, using your tools and asking before it touches anything it shouldn't.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 24, filter: 'blur(3px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={SCROLL_VIEWPORT}
                    transition={enter(0.9, 0.15)}
                  >
                    We build it in the open so anyone can see exactly where their information goes. No hosted account, no upload, no vendor deciding what your memory is worth. If it works for you, you keep it. If it doesn't, you walk away with your files.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={SCROLL_VIEWPORT}
                  transition={enter(0.85, 0.2)}
                  className="md:col-span-4 flex items-start md:justify-end"
                >
                  <OrganicButton
                    href="https://github.com/Wayn-Git/Amethyst"
                    label="WORK WITH US"
                    variantColor="integrated"
                    size="md"
                    icon={
                      <ArrowRight className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                    }
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. LEADERSHIP TEAM GRID (Framed Hairline Arch + Cult UI OrganicCard)
          ========================================================================= */}
      <section id="leadership-section" className="w-full py-20 sm:py-28 lg:py-36 border-t border-black/[0.08]">
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Mission copy with Slow TextReveal */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.95)}
              className="lg:col-span-4 lg:sticky lg:top-36"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs mb-6">
                <span
                  className="w-2.5 h-2.5 rounded-[2px] bg-[#A78BFA] shrink-0"
                />
                <InViewTitle text="WHO BUILDS THIS" variant="tracking" as="span" />
              </div>

              <InViewTitle
                text="The four of us divide the system the way it's built: knowledge base and library, agent and tooling, interface and motion, backend and integrations. Each of us owns that layer from schema to screen."
                variant="word"
                duration={1.8}
                as="h2"
                className="font-heading font-medium text-2xl sm:text-3xl lg:text-[2.2rem] text-[#181F2F] leading-[1.2] tracking-tight mb-6"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(0.85, 0.15)}
                className="font-body text-sm sm:text-[15px] text-[#181F2F]/65 leading-relaxed"
              >
                Built in the open, end to end. Every line runs on your machine, and the source is there for you to read.
              </motion.p>
            </motion.div>

            {/* Right Column: 4 Teammates with Cult UI OrganicCard */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {leadershipTeam.map((member, idx) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 36, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '0px 0px -60px 0px', amount: 0.15 }}
                  transition={enter(0.95, enterAt(idx, 0.12))}
                  whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                  className="h-full"
                >
                  <OrganicCard
                    backgroundColor="#FFFFFF"
                    onClick={() => setSelectedTeammate(member)}
                    className="h-full border border-black/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_18px_38px_-8px_rgba(0,0,0,0.12)] transition-all duration-500 cursor-pointer"
                  >
                    <OrganicCardBody>
                      <div>
                        <div className="w-full aspect-[4/4.5] rounded-[22px] overflow-hidden relative border border-black/[0.08] bg-[#EAECE9] mb-5 p-1.5 shadow-xs">
                          <div className="w-full h-full rounded-[18px] overflow-hidden transition-transform duration-700 ease-out group-hover/organic-card:scale-105">
                            <PersonPortrait
                              image={member.image}
                              name={member.name}
                              objectPosition={member.objectPosition || 'center 15%'}
                            />
                          </div>

                          <motion.a
                            whileHover={{ scale: 1.15, rotate: 6 }}
                            whileTap={{ scale: 0.9 }}
                            href={member.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="absolute bottom-3.5 right-3.5 z-10 w-8 h-8 rounded-lg bg-[#181F2F]/85 text-white flex items-center justify-center hover:bg-[#873FFF] transition-colors shadow-sm"
                            title={`${member.name} LinkedIn`}
                          >
                            <LinkedInIcon className="w-4 h-4" />
                          </motion.a>
                        </div>

                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#181F2F]/55 mb-1.5 transition-colors group-hover/organic-card:text-[#873FFF]">
                          {member.role}
                        </p>
                        <h3 className="font-heading font-semibold text-xl sm:text-[22px] tracking-tight text-[#181F2F] group-hover/organic-card:text-[#873FFF] transition-colors duration-300">
                          {member.name}
                        </h3>
                        <p className="font-body text-xs sm:text-[14px] text-[#181F2F]/65 leading-relaxed mt-2.5 line-clamp-3">
                          {member.shortBio}
                        </p>
                      </div>
                    </OrganicCardBody>

                    <OrganicCardBand />

                    <OrganicCardFooter>
                      <OrganicCardFooterLabel>View Profile</OrganicCardFooterLabel>
                      <OrganicCardFooterIcon buttonTheme={member.buttonTheme} />
                    </OrganicCardFooter>
                  </OrganicCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. SCIENTIFIC ADVISORY BOARD (EXACT MATCH TO REFERENCE IMAGE 3)
          100% Full-Bleed Edge-to-Edge Rows + Continuous Sliding Hover Highlight + Shifting Arrow Button
          ========================================================================= */}
      <section className="w-full py-20 sm:py-28 lg:py-36 border-t border-black/[0.08]">
        {/* Section Title Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.85)}
          className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12 mb-10 flex items-center justify-between"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs">
            <span
              className="w-2.5 h-2.5 rounded-[2px] bg-[#A78BFA] shrink-0"
            />
            <span>MENTORS & CONTRIBUTORS</span>
          </div>
          <span className="font-mono text-xs text-[#181F2F]/40 tracking-wider">3 FELLOWS</span>
        </motion.div>

        {/* 100% Edge-to-Edge Full-Bleed Table matching Screenshot 3 */}
        <div className="w-full border-t border-b border-black/[0.08] divide-y divide-black/[0.08] relative">
          {advisoryBoard.map((advisor, idx) => {
            const isHovered = hoveredAdvisorId === advisor.id;
            return (
              <motion.div
                key={advisor.id}
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px -50px 0px', amount: 0.15 }}
                transition={enter(0.9, enterAt(idx, 0.12))}
                onMouseEnter={() => setHoveredAdvisorId(advisor.id)}
                onClick={() => setSelectedTeammate(advisor)}
                className="w-full relative cursor-pointer select-none group/advisor transition-colors duration-150"
              >
                {/* Continuous Sliding Background Highlight spanning 100% full viewport width */}
                {isHovered && (
                  <motion.div
                    layoutId="sab-hover-highlight"
                    className="absolute inset-0 bg-[#1a1035] z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 40 }}
                  />
                )}

                {/* Inner Content Grid aligned to 1524px container */}
                <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-7 flex items-center justify-between gap-6 relative z-10">
                  {/* Left: Avatar Thumbnail + Name */}
                  <div className="flex items-center gap-5 sm:gap-6 shrink-0 md:w-1/3">
                    <motion.div
                      animate={{ scale: isHovered ? 1.06 : 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      className="w-18 h-18 sm:w-22 sm:h-22 rounded-[20px] overflow-hidden bg-white shrink-0 border border-black/10 shadow-sm p-1.5"
                    >
                      <div className="w-full h-full rounded-[14px] overflow-hidden">
                        <PersonPortrait
                          image={advisor.image}
                          name={advisor.name}
                          objectPosition={advisor.objectPosition || 'center 15%'}
                        />
                      </div>
                    </motion.div>
                    <div>
                      <span
                        className={`font-heading font-semibold text-lg sm:text-[21px] tracking-tight block transition-colors duration-200 ${isHovered ? 'text-white' : 'text-[#181F2F]'
                          }`}
                      >
                        {advisor.name}
                      </span>
                      <span
                        className={`text-xs font-mono transition-colors duration-200 block md:hidden mt-0.5 ${isHovered ? 'text-[#C4B5FD]' : 'text-neutral-500'
                          }`}
                      >
                        {advisor.affiliation}
                      </span>
                    </div>
                  </div>

                  {/* Center: Monospace Role Tracking */}
                  <div className="flex-1 text-left hidden md:block px-6">
                    <span
                      className={`font-mono text-xs uppercase tracking-wider transition-colors duration-200 ${isHovered ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                    >
                      {advisor.role}
                    </span>
                  </div>

                  {/* Right: Squircle Arrow CTA Button with Persistent Hover Shift */}
                  <div>
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.08 : 1,
                        x: isHovered ? 6 : 0,
                        rotate: isHovered ? -5 : 0,
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className="w-11 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-200 bg-[#873FFF] text-white"
                    >
                      <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          5. OUR INSPIRATIONS (FULL-BLEED ENTIRE PAGE WIDTH & SLIGHT OVERLAP ON FOOTER)
          Full Width Edge-to-Edge Dark Section (#1C2627) with White Featured Card & 10 Inspiration Grid
          ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08, margin: '0px 0px -80px 0px' }}
        transition={enter(1.05)}
        className="w-full bg-gradient-to-br from-[#1a1035] via-[#241547] to-[#0E131F] text-white rounded-t-[32px] sm:rounded-t-[48px] rounded-b-[28px] sm:rounded-b-[44px] -mb-20 sm:-mb-24 md:-mb-28 relative z-20 shadow-[0_30px_80px_rgba(0,0,0,0.6)] border-t border-white/10 px-6 sm:px-12 lg:px-20 pt-12 sm:pt-16 pb-12 sm:pb-16 mt-16 sm:mt-24"
      >
        <div className="w-full max-w-[1600px] mx-auto">
          {/* Eyebrow Tag: [ ■ OUR INSPIRATIONS ] */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7)}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/[0.08] border border-white/10 text-white text-xs font-mono uppercase tracking-wider backdrop-blur-md mb-8"
          >
            <span
              className="w-2.5 h-2.5 rounded-[2px] bg-[#A78BFA] shrink-0"
            />
            <span>OUR INSPIRATIONS</span>
          </motion.div>

          {/* ScaleX Hairline Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(1.1)}
            style={{ transformOrigin: 'left' }}
            className="w-full border-t border-white/10 mb-8 sm:mb-10"
          />

          {/* WHITE FEATURED CARD with exact 3-column layout matching Reference Screenshot */}
          <div className="relative min-h-[220px] sm:min-h-[200px] overflow-hidden rounded-[24px] sm:rounded-[28px] w-full">
            <AnimatePresence mode="wait" custom={inspirationDirection}>
              <motion.div
                key={activeInspiration.id}
                custom={inspirationDirection}
                variants={{
                  enter: (dir) => ({
                    x: dir > 0 ? 40 : -40,
                    opacity: 0,
                    scale: 0.99,
                  }),
                  center: {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                  },
                  exit: (dir) => ({
                    x: dir > 0 ? -40 : 40,
                    opacity: 0,
                    scale: 0.99,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 32,
                }}
                className="bg-white text-[#181F2F] rounded-[24px] sm:rounded-[28px] p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 shadow-2xl w-full"
              >
                {/* Col 1: Clean Display Title */}
                <div className="w-full lg:w-[320px] shrink-0">
                  <motion.h3
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="font-heading font-medium text-2xl sm:text-3xl lg:text-[34px] tracking-tight text-[#181F2F] leading-tight"
                  >
                    {activeInspiration.name}
                  </motion.h3>
                </div>

                {/* Col 2: Description + Inline VISIT WEBSITE CTA */}
                <div className="flex-1 flex flex-col justify-between self-stretch pr-2 lg:pr-8">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                    className="font-body text-[#181F2F]/80 text-xs sm:text-[13px] leading-relaxed max-w-xl"
                  >
                    {activeInspiration.description}
                  </motion.p>

                  <div className="mt-6 sm:mt-8 flex items-center">
                    <motion.a
                      whileHover={{ x: 3 }}
                      href={activeInspiration.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 group cursor-pointer"
                    >
                      <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#181F2F]/80 group-hover:text-black transition-colors font-semibold">
                        VISIT WEBSITE
                      </span>
                      <span className="w-6 h-6 rounded-[6px] bg-[#873FFF] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 shadow-2xs">
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
                      </span>
                    </motion.a>
                  </div>
                </div>

                {/* Col 3: Dark Graphic Box (#384E50) with Centered Visual */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="w-full lg:w-[340px] h-[175px] sm:h-[185px] bg-[#241547] rounded-[18px] flex items-center justify-center p-6 shrink-0 relative overflow-hidden shadow-inner"
                >
                  <PartnerVisual partnerId={activeInspiration.id} />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 10 INSPIRATIONS GRID: 3 rows (4 + 4 + 2) with Motion Stagger & Corner Hover Physics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12 w-full">
            {inspirations.map((item, index) => {
              const isActive = index === activeInspirationIndex;
              const isHovered = hoveredInspirationId === item.id;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => handleSelectInspiration(index)}
                  onMouseEnter={() => {
                    setHoveredInspirationId(item.id);
                    handleSelectInspiration(index);
                  }}
                  onMouseLeave={() => setHoveredInspirationId(null)}
                  initial={{ opacity: 0, scale: 0.92, y: 22 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -50px 0px', amount: 0.1 }}
                  transition={enter(0.75, enterAt(index, 0.04))}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative p-5 sm:p-7 rounded-2xl cursor-pointer transition-colors duration-300 flex flex-col items-center justify-center text-center select-none min-h-[140px] sm:min-h-[155px] group/item ${
                    isActive
                      ? 'bg-[#2a1c4a] shadow-xl'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  {/* 4 Corner Tick Brackets (┌ ┐ └ ┘) turning Lime on Active/Hover */}
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
                      borderColor: isActive
                        ? '#C4B5FD'
                        : isHovered
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute top-3 left-3 border-t border-l"
                  />
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
                      borderColor: isActive
                        ? '#C4B5FD'
                        : isHovered
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute top-3 right-3 border-t border-r"
                  />
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
                      borderColor: isActive
                        ? '#C4B5FD'
                        : isHovered
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute bottom-3 left-3 border-b border-l"
                  />
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
                      borderColor: isActive
                        ? '#C4B5FD'
                        : isHovered
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute bottom-3 right-3 border-b border-r"
                  />

                  {/* Logo Centered with Interactive Scaling */}
                  <div className="relative z-10 w-full flex items-center justify-center">
                    <PartnerLogo
                      partnerId={item.id}
                      className={`transition-all duration-300 ${
                        isActive
                          ? 'text-white scale-108'
                          : 'text-white/60 group-hover/item:text-white group-hover/item:scale-105'
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
          6. FOOTER (SHARED ARCHITECTURAL FOOTER WITH ROUNDED-XL BUTTONS)
          ========================================================================= */}
      <Footer onNavigateHome={onBackHome} />

      {/* =========================================================================
          7. SIDE PANEL DRAWER (Bio Details with Squircle Close & Cult UI OrganicButton)
          ========================================================================= */}
      <AnimatePresence>
        {selectedTeammate && (
          <>
            {/* Dim Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedTeammate(null)}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm cursor-pointer"
            />

            {/* Side Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 240 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[480px] sm:max-w-[540px] bg-[#18202F] text-white p-7 sm:p-9 flex flex-col justify-between overflow-y-auto shadow-2xl border-l border-white/10 rounded-l-[32px]"
            >
              {/* Top Row: Squircle Close Button */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#A78BFA] shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-wider text-white/60">
                    PROFILE DETAILS
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => setSelectedTeammate(null)}
                  aria-label="Close profile drawer"
                  className="w-9 h-9 rounded-xl bg-[#873FFF] text-white hover:bg-[#9B56FF] transition-all flex items-center justify-center cursor-pointer shadow-md"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Portrait Container with Motion reveal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="w-full aspect-[4/4.5] rounded-2xl overflow-hidden relative border border-white/15 bg-[#1B2234] shadow-xl p-1.5 mt-6"
              >
                <div className="w-full h-full rounded-[12px] overflow-hidden">
                  <PersonPortrait
                    image={selectedTeammate.image}
                    name={selectedTeammate.name}
                    objectPosition={selectedTeammate.objectPosition || 'center 15%'}
                  />
                </div>
              </motion.div>

              {/* Teammate Bio Content with Staggered Entrance */}
              <div className="py-6 flex-1">
                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="font-heading font-semibold text-2xl sm:text-3xl tracking-tight text-white"
                >
                  {selectedTeammate.name}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="font-mono text-xs uppercase tracking-wider text-[#C4B5FD] mt-1.5 mb-6"
                >
                  {selectedTeammate.role}
                </motion.p>

                <div className="space-y-4 font-body text-sm sm:text-[15px] text-white/80 leading-relaxed">
                  {selectedTeammate.bioParagraphs?.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.25 + i * 0.08 }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>
              </div>

              {/* Bottom Bar with Cult UI OrganicButton */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 }}
                className="pt-6 border-t border-white/10 flex items-center justify-between gap-4"
              >
                <OrganicButton
                  href={selectedTeammate.linkedin}
                  label="CONNECT ON LINKEDIN"
                  variantColor="lime"
                  size="sm"
                  icon={
                    <ExternalLink className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-0.5 group-hover/organic:-translate-y-0.5" />
                  }
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setSelectedTeammate(null)}
                  className="text-xs font-mono text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </motion.button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

```

---

<a id="src-components-notfound-jsx"></a>
## File 23/52: PAGE: 404 NOT FOUND
**Path:** `src/components/NotFound.jsx`

```jsx
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, ArrowLeft, Terminal, AlertTriangle, ShieldAlert } from 'lucide-react';
import OrganicButton from './ui/OrganicButton';
import SkyGradient from './SkyGradient';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function NotFound({ onNavigateHome }) {
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname || '/unknown');
    }
  }, []);

  const handleReturnHome = (e) => {
    if (e) e.preventDefault();
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/');
    }
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#0E131F] text-white flex flex-col items-center justify-between p-4 sm:p-6 md:p-10 relative overflow-hidden font-body selection:bg-[#873FFF] selection:text-white">
      {/* Background Live Shader with dark vignette */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <SkyGradient speed={30} />
      </div>
      <div className="absolute inset-0 bg-radial from-transparent via-[#0E131F]/70 to-[#0E131F] pointer-events-none" />

      {/* Top Header Navigation */}
      <header className="relative z-10 w-full max-w-5xl flex items-center justify-between">
        <a
          href="/"
          onClick={handleReturnHome}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
        >
          <img src="/logo.svg" alt="Amethyst Logo" className="w-5 h-5 object-contain" />
          <span className="font-heading font-semibold text-xs tracking-tight text-white uppercase">
            Amethyst
          </span>
        </a>

        <div className="flex items-center gap-2 text-[11px] font-mono text-white/60 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <span>VAULT ERROR 404</span>
        </div>
      </header>

      {/* Center 404 Card Container */}
      <div className="relative z-10 w-full max-w-2xl my-auto py-10 flex flex-col items-center text-center">
        {/* Giant Sculptural 404 Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-4"
        >
          <span className="font-heading font-black text-8xl sm:text-9xl md:text-[11rem] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/85 to-[#873FFF]/40 drop-shadow-[0_20px_50px_rgba(135,63,255,0.3)] select-none">
            404
          </span>
          <div className="absolute inset-x-0 bottom-4 flex justify-center">
            <span className="px-3 py-1 rounded-full bg-[#873FFF]/20 border border-[#873FFF]/50 text-white font-mono text-xs uppercase tracking-widest backdrop-blur-md">
              Node Missing
            </span>
          </div>
        </motion.div>

        {/* Narrative Headline & Body */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-heading font-medium text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-3">
            Coordinate Lost in Latent Space
          </h1>
          <p className="font-body text-white/70 text-xs sm:text-sm md:text-base max-w-md leading-relaxed mb-6">
            The route or artifact you requested does not map to any registered SQLite vector index or local operating system component.
          </p>
        </motion.div>

        {/* Diagnostic Terminal Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-2xl bg-[#090C14]/90 border border-white/10 p-4 font-mono text-xs text-left mb-8 shadow-2xl backdrop-blur-md overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <span className="text-white/40 text-[11px] ml-2">amethyst ~ path-resolver</span>
            </div>
            <span className="text-[10px] text-red-400">STATUS_NON_ZERO</span>
          </div>
          <div className="space-y-1.5 text-white/80">
            <p className="text-white/50">$ amethyst resolve --uri "{currentPath || '/unknown'}"</p>
            <p className="text-red-400">
              [ERR_NOT_FOUND] Target URI not bound to active stage runway.
            </p>
            <p className="text-emerald-400">
              [SAFE_RECOVERY] Return to primary root workspace: <span className="underline">/</span>
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center"
        >
          <button
            type="button"
            onClick={handleReturnHome}
            className="w-full sm:w-auto h-11 px-6 rounded-xl bg-white hover:bg-neutral-100 text-[#0E131F] font-heading font-medium text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Runway</span>
          </button>

          <OrganicButton
            href="https://github.com/Wayn-Git/Amethyst"
            label="Explore on GitHub"
            variantColor="amethyst"
            size="md"
            icon={<GitHubIcon className="w-4 h-4 text-white group-hover/organic:rotate-12 transition-transform duration-200" />}
          />
        </motion.div>
      </div>

      {/* Footer Details */}
      <footer className="relative z-10 w-full max-w-5xl flex items-center justify-between text-xs font-mono text-white/40 pt-4 border-t border-white/5">
        <span>Amethyst Personal AI OS</span>
        <span>Zero Cloud Telemetry</span>
      </footer>
    </main>
  );
}

```

---

<a id="src-components-contents-contentspopover-jsx"></a>
## File 24/52: POPOVER: TABLE OF CONTENTS HUD
**Path:** `src/components/contents/ContentsPopover.jsx`

```jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { CONTENTS_ENTRIES } from './contentsData';

export default function ContentsPopover({
  isOpen: controlledIsOpen,
  onOpenChange,
}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const setIsOpen = (next) => {
    if (!isControlled) {
      setInternalIsOpen(next);
    }
    onOpenChange?.(next);
  };

  const [activeSection, setActiveSection] = useState('about');
  const [, setHoveredIdx] = useState(null);
  const closeTimerRef = useRef(null);

  // Clear hover timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handlePointerEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    // Instant smooth opening on hover
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setIsOpen(true);
    }
  };

  const handlePointerLeave = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      closeTimerRef.current = setTimeout(() => {
        setIsOpen(false);
      }, 200);
    }
  };

  // ScrollSpy to track currently visible section among the entries
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.38;
      for (let i = CONTENTS_ENTRIES.length - 1; i >= 0; i--) {
        const entry = CONTENTS_ENTRIES[i];
        const el = document.getElementById(entry.anchor);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(entry.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleNavigateTo = (anchor, id) => {
    setIsOpen(false);
    setActiveSection(id);
    const el = document.getElementById(anchor);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const activeIndex = Math.max(
    0,
    CONTENTS_ENTRIES.findIndex((e) => e.id === activeSection)
  );

  return (
    <>
      {/* Backdrop overlay (tap to close on mobile, click outside on desktop) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="contents-hover-boundary"
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* ==============================================================
               CLOSED STATE: RESPONSIVE TRIGGER WIDGET (Zero circle indicators)
               - Desktop: Right-anchored vertical rectangular dash bar
               - Mobile: Compact bottom-right floating pill
               ============================================================== */
            <motion.div
              key="closed-pill"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 right-4 sm:bottom-auto sm:right-6 md:right-8 sm:top-1/2 sm:-translate-y-1/2 z-40 select-none"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open contents navigation"
                title="Contents"
                className="group relative w-11 h-11 sm:w-[40px] sm:h-[130px] rounded-xl bg-[#F1F0E9] border border-black/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex flex-row sm:flex-col items-center justify-center gap-1.5 sm:gap-[7px] cursor-pointer transition-transform hover:scale-105 active:scale-95"
              >
                {/* On desktop: 5 vertical rectangular dashes (NO CIRCLES) */}
                <div className="hidden sm:flex flex-col items-center justify-center gap-[7px]">
                  {CONTENTS_ENTRIES.map((entry, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <motion.span
                        key={entry.id}
                        layout
                        animate={{
                          height: isActive ? 30 : 10,
                          backgroundColor: isActive ? '#181F2F' : '#8E8E93',
                          opacity: isActive ? 1 : 0.6,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 550,
                          damping: 35,
                        }}
                        className="w-[4px] rounded-[1.5px] inline-block"
                      />
                    );
                  })}
                </div>

                {/* On mobile: Compact rectangular micro-bars (NO CIRCLES) */}
                <div className="sm:hidden flex items-center gap-1">
                  <span className="w-2.5 h-1 rounded-[1px] bg-[#181F2F]" />
                  <span className="w-2.5 h-1 rounded-[1px] bg-[#181F2F]/60" />
                  <span className="w-2.5 h-1 rounded-[1px] bg-[#181F2F]/30" />
                </div>

                {/* Hover tooltip for desktop */}
                <span className="hidden sm:inline-block pointer-events-none absolute right-[50px] top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#181F2F] text-white text-[11px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                  Contents
                </span>
              </button>
            </motion.div>
          ) : (
            /* ==============================================================
               OPEN STATE: FAST, SILKY EXPANDED CONTENTS CARD (Zero circle indicators)
               ============================================================== */
            <div
              key="open-card-container"
              className="fixed inset-x-0 bottom-0 sm:bottom-auto sm:inset-x-auto sm:right-6 md:right-8 sm:top-1/2 sm:-translate-y-1/2 z-50 pointer-events-none flex justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{
                  duration: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-auto w-full sm:w-[358px] max-h-[82vh] sm:max-h-[88vh] bg-[#F1F0E9] text-[#181F2F] rounded-t-2xl sm:rounded-2xl shadow-[0_24px_60px_-10px_rgba(0,0,0,0.25),0_10px_20px_rgba(0,0,0,0.08)] border border-black/[0.08] flex flex-col overflow-hidden will-change-transform transform-gpu"
              >
                {/* Mobile Drag Indicator Handle (Rectangular Bar) */}
                <div className="sm:hidden w-full pt-3 pb-1 flex justify-center items-center">
                  <div className="w-10 h-1 rounded-[1px] bg-black/15" />
                </div>

                {/* Header: Title + Close Button */}
                <div className="px-5 pt-3 sm:pt-5 pb-3 flex items-center justify-between select-none shrink-0">
                  <h3 className="font-heading font-semibold text-base sm:text-[17px] text-[#181F2F] tracking-tight">
                    Contents
                  </h3>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close contents"
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-[#181F2F]/80 hover:text-[#181F2F] hover:bg-black/5 active:scale-95 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.2]" />
                  </button>
                </div>

                {/* 5 Content Rows with Thumbnails & Smooth Navigation (Zero Circles) */}
                <div className="px-3 pb-5 sm:pb-4 space-y-1.5 overflow-y-auto overscroll-contain max-h-[calc(78vh-70px)] sm:max-h-[calc(88vh-70px)]">
                  {CONTENTS_ENTRIES.map((entry, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: idx * 0.02,
                          duration: 0.16,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleNavigateTo(entry.anchor, entry.id)}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className={`group w-full p-2.5 rounded-xl flex items-center gap-3.5 transition-colors duration-150 cursor-pointer text-left ${
                            isActive
                              ? 'bg-black/[0.07]'
                              : 'hover:bg-black/[0.04] active:bg-black/[0.08]'
                          }`}
                        >
                          {/* Thumbnail */}
                          <div className="relative w-[76px] h-[48px] sm:w-[82px] sm:h-[50px] rounded-lg overflow-hidden shrink-0 bg-[#d8d7d4] border border-black/[0.06] shadow-2xs">
                            <img
                              src={entry.image}
                              alt={entry.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                          </div>

                          {/* Title & Subtitle with Rectangular Active Bar Accent (NO CIRCLE) */}
                          <div className="flex-1 min-w-0 pr-1">
                            <div className="flex items-center gap-2">
                              <span className="font-heading font-semibold text-[13.5px] sm:text-[14px] text-[#181F2F] tracking-tight">
                                {entry.title}
                              </span>
                              {isActive && (
                                <span className="w-1 h-3 rounded-[1px] bg-[#873FFF] shrink-0" />
                              )}
                            </div>
                            <p className="font-body text-[11.5px] sm:text-[12px] text-neutral-600 line-clamp-1 mt-0.5">
                              {entry.subtitle}
                            </p>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

```

---

<a id="src-components-contents-contentsdata-jsx"></a>
## File 25/52: DATA: TABLE OF CONTENTS SECTIONS
**Path:** `src/components/contents/contentsData.jsx`

```jsx
export const CONTENTS_ENTRIES = [
  {
    id: 'about',
    title: 'Introduction',
    subtitle: 'Say hello to Memo',
    anchor: 'about',
    image: '/contents/introduction.png',
  },
  {
    id: 'overview',
    title: 'Overview',
    subtitle: 'A workspace that moves with you',
    anchor: 'overview',
    image: '/contents/technology.png',
  },
  {
    id: 'services',
    title: 'Services',
    subtitle: 'Mundane made magic',
    anchor: 'demo',
    image: '/contents/services.png',
  },
  {
    id: 'technology',
    title: 'Technology',
    subtitle: 'From imitation to intuition',
    anchor: 'how-it-works',
    image: '/contents/technology.png',
  },
  {
    id: 'stories',
    title: 'Stories',
    subtitle: 'More customer stories',
    anchor: 'testimonials',
    image: '/contents/design.png',
  },
  {
    id: 'faqs',
    title: 'FAQs',
    subtitle: 'Answers to common questions',
    anchor: 'faq',
    image: '/contents/faqs.png',
  },
];

```

---

<a id="src-components-investorvisuals-jsx"></a>
## File 26/52: VISUALS: INVESTORS & LOGOS
**Path:** `src/components/InvestorVisuals.jsx`

```jsx
import React from 'react';
import { motion } from 'motion/react';

// =========================================================================
// 1. AUTHENTIC PARTNER SVG LOGOS (Matching Screenshot 2 / IntegratedBio)
// =========================================================================

export function IntegratedBioLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="5" width="20" height="14" rx="7" stroke="currentColor" strokeWidth="2" />
        <circle cx="8" cy="12" r="3" fill="currentColor" />
      </svg>
      <span className="font-heading font-medium text-base tracking-tight">
        IntegratedBio
      </span>
    </div>
  );
}

export function SutterHillLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 select-none ${className}`}>
      {/* 4x2 matrix of rounded white blocks matching Screenshot 2 */}
      <div className="grid grid-cols-4 gap-1.5">
        {[...Array(8)].map((_, i) => (
          <span
            key={i}
            className="w-2.5 h-1.5 rounded-[2px] bg-current transition-opacity duration-200"
          />
        ))}
      </div>
      <div className="flex flex-col items-center leading-none tracking-[0.14em] uppercase text-[10px] sm:text-[11px] font-heading font-semibold">
        <span>SUTTER HILL</span>
        <span className="tracking-[0.24em] mt-0.5">VENTURES</span>
      </div>
    </div>
  );
}

export function IlluminaLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <div className="flex items-center gap-0.5 leading-none">
        <span className="font-body text-xl sm:text-2xl font-normal lowercase tracking-tight">
          illumina
        </span>
        {/* Dynamic Curved Ribbon Swoosh Wave */}
        <svg
          className="w-5 h-3.5 inline-block -ml-0.5 -mt-2 text-current"
          viewBox="0 0 24 14"
          fill="none"
        >
          <path
            d="M1.5 12C7.5 1.5 16 1.5 22.5 10.5C18 7.5 10 7.5 1.5 12Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <span className="font-mono text-[9px] uppercase tracking-[0.32em] opacity-80 mt-1">
        VENTURES™
      </span>
    </div>
  );
}

export function CivilizationLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-3 select-none ${className}`}>
      {/* 3D Isometric Hexagon Prism Glyph */}
      <svg className="w-7 h-7 shrink-0 text-current" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 2.5L28.5 9.7V24.3L16 31.5L3.5 24.3V9.7L16 2.5Z"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M16 2.5V17M28.5 9.7L16 17M3.5 9.7L16 17"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="font-heading font-bold text-[11px] sm:text-xs tracking-wider">
          CIVILIZATION
        </span>
        <span className="font-mono text-[9px] tracking-widest opacity-80">
          VENTURES
        </span>
      </div>
    </div>
  );
}

export function RootLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      {/* Circular Tree / Synaptic Root Emblem Seal */}
      <svg className="w-8 h-8 shrink-0 text-current" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M18 29V17M18 17L12.5 10M18 17L23.5 10M18 21L11.5 16M18 21L24.5 16M12.5 10L9 7.5M12.5 10L15.5 7M23.5 10L20.5 7M23.5 10L27 7.5M18 29L13.5 33M18 29L22.5 33M18 25L11 30M18 25L25 30"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-mono font-medium text-xs sm:text-[13px] tracking-wider">
        ROOT/VENTURES
      </span>
    </div>
  );
}

export function OpenAILogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.28 10.4a6.03 6.03 0 0 0-.5-4.83 6.07 6.07 0 0 0-5.83-3.15 6.03 6.03 0 0 0-4.48-2 6.07 6.07 0 0 0-5.78 4.2 6.03 6.03 0 0 0-3.99 2.9 6.07 6.07 0 0 0 .74 6.57 6.03 6.03 0 0 0 .5 4.83 6.07 6.07 0 0 0 5.83 3.15 6.03 6.03 0 0 0 4.48 2 6.07 6.07 0 0 0 5.78-4.2 6.03 6.03 0 0 0 3.99-2.9 6.07 6.07 0 0 0-.74-6.57zM12 20.15a4.2 4.2 0 0 1-2.48-.8l1.37-1.37a2.26 2.26 0 0 0 3.2-3.2l-1.37-1.37 2.92-1.69a4.2 4.2 0 0 1-3.64 8.43zm-6.28-3.63a4.2 4.2 0 0 1-.8-2.48l1.94-.04a2.26 2.26 0 0 0 3.2-3.2l-.04-1.94 3.37.07a4.2 4.2 0 0 1-7.67 7.59zm-1.84-7.9a4.2 4.2 0 0 1 1.68-1.98l1.24 1.49a2.26 2.26 0 0 0 3.2 3.2l-1.24 1.49-1.68-2.92a4.2 4.2 0 0 1-3.2-1.28zm8.12-6.77a4.2 4.2 0 0 1 2.48.8l-1.37 1.37a2.26 2.26 0 0 0-3.2 3.2l1.37 1.37-2.92 1.69a4.2 4.2 0 0 1 3.64-8.43zm6.28 3.63a4.2 4.2 0 0 1 .8 2.48l-1.94.04a2.26 2.26 0 0 0-3.2 3.2l.04 1.94-3.37-.07a4.2 4.2 0 0 1 7.67-7.59zm1.84 7.9a4.2 4.2 0 0 1-1.68 1.98l-1.24-1.49a2.26 2.26 0 0 0-3.2-3.2l1.24-1.49 1.68 2.92a4.2 4.2 0 0 1 3.2 1.28z" />
      </svg>
      <span className="font-heading font-medium text-sm sm:text-base tracking-tight">
        OpenAI
      </span>
    </div>
  );
}

export function AnthropicLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <path
          d="M13.8 4L21 20H16.5L12 10.2L7.5 20H3L10.2 4H13.8Z"
          fill="currentColor"
        />
      </svg>
      <span className="font-heading font-semibold text-xs sm:text-sm tracking-wider">
        ANTHROPIC
      </span>
    </div>
  );
}

export function AppleLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M7 12C7 9 17 9 17 12C17 15 7 15 7 12Z"
          stroke="#C4B5FD"
          strokeWidth="1.6"
        />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight">
        Apple Intelligence
      </span>
    </div>
  );
}

export function LinuxLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <div className="w-6 h-6 rounded-md bg-white/10 border border-white/20 flex items-center justify-center font-mono text-xs font-bold text-[#C4B5FD]">
        &gt;_
      </div>
      <span className="font-mono text-xs sm:text-sm tracking-wider">
        LINUX KERNEL
      </span>
    </div>
  );
}

export function DeepMindLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="2" fill="currentColor" />
        <rect x="14" y="3" width="7" height="7" rx="2" fill="#C4B5FD" />
        <rect x="3" y="14" width="7" height="7" rx="2" fill="#C4B5FD" />
        <rect x="14" y="14" width="7" height="7" rx="2" fill="currentColor" />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight">
        Google DeepMind
      </span>
    </div>
  );
}

export function HuggingFaceLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="9" cy="10" r="1.5" fill="currentColor" />
        <circle cx="15" cy="10" r="1.5" fill="currentColor" />
        <path d="M8 15C9.5 17 14.5 17 16 15" stroke="#C4B5FD" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight">
        Hugging Face
      </span>
    </div>
  );
}

export function MITLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <div className="flex items-center gap-1 font-mono font-bold text-xs sm:text-sm tracking-wider">
        <span className="text-[#C4B5FD]">MIT</span>
        <span className="text-white/80">CSAIL</span>
      </div>
    </div>
  );
}

export function MissionLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <span className="font-heading font-bold text-lg sm:text-xl tracking-tight lowercase">
        mission
      </span>
      <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] opacity-80 mt-0.5">
        BIOCAPITAL
      </span>
    </div>
  );
}

export function LifespanLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-5 h-5 shrink-0 text-current" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 7L17 17M17 7L7 17" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="font-heading font-semibold text-[10px] sm:text-[11px] tracking-wider uppercase">
          LIFESPAN VISION
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] opacity-75">
          VENTURES
        </span>
      </div>
    </div>
  );
}

export function PolymathLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <div className="w-6 h-6 bg-white text-[#1C2627] font-heading font-black text-xs flex items-center justify-center rounded-[3px]">
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M4 4h16v4l-8 8h8v4H4v-4l8-8H4V4z" />
        </svg>
      </div>
      <div className="flex flex-col text-left leading-none">
        <span className="font-heading font-bold text-xs sm:text-[13px] tracking-tight">
          Polymath
        </span>
        <span className="font-body text-[8px] sm:text-[9px] text-white/70 mt-0.5 tracking-wider">
          Capital Partners
        </span>
      </div>
    </div>
  );
}

export function OverlapLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-6 h-4 shrink-0 text-current" viewBox="0 0 32 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="22" cy="10" r="7" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="font-heading font-bold text-xs sm:text-[13px] tracking-wider">
          OVERLAP
        </span>
        <span className="font-mono text-[8px] tracking-[0.25em] opacity-80">
          HOLDINGS
        </span>
      </div>
    </div>
  );
}

export function ReinforcedLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <div className="flex items-center justify-center text-lg font-heading font-black tracking-tighter leading-none mb-0.5">
        <span className="text-white">R</span>
        <span className="text-white -ml-0.5">V</span>
      </div>
      <span className="font-heading font-semibold text-[10px] tracking-wider lowercase">
        reinforced
      </span>
      <span className="font-mono text-[8px] tracking-[0.2em] uppercase opacity-75">
        ventures
      </span>
    </div>
  );
}

export function ConscienceLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-1 select-none ${className}`}>
      <div className="flex items-end gap-1 h-5">
        <span className="w-0.5 h-3 bg-white" />
        <span className="w-0.5 h-4.5 bg-white" />
        <span className="w-0.5 h-5 bg-white" />
        <span className="w-0.5 h-5 bg-white" />
        <span className="w-0.5 h-4.5 bg-white" />
        <span className="w-0.5 h-3 bg-white" />
      </div>
      <span className="font-heading font-semibold text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
        CONSCIENCE
      </span>
    </div>
  );
}

export function PyTorchLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      {/* PyTorch Flame Emblem */}
      <svg className="w-5 h-5 shrink-0 text-[#EE4C2C]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.5 2C12.5 2 7 6 7 11.5C7 14.5 9.5 17 12.5 17C15.5 17 18 14.5 18 11.5C18 6 12.5 2 12.5 2ZM15.5 11.5C15.5 13.2 14.2 14.5 12.5 14.5C10.8 14.5 9.5 13.2 9.5 11.5C9.5 9.2 11.5 6.4 12.5 5.2C13.5 6.4 15.5 9.2 15.5 11.5ZM16.5 4.5C16.5 5.3 15.8 6 15 6C14.2 6 13.5 5.3 13.5 4.5C13.5 3.7 14.2 3 15 3C15.8 3 16.5 3.7 16.5 4.5Z" />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight text-white">
        PyTorch
      </span>
    </div>
  );
}

export function OllamaLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <div className="w-5 h-5 rounded-md bg-white/10 border border-white/20 flex items-center justify-center text-[10px] font-mono font-bold text-[#C4B5FD]">
        ⚡
      </div>
      <span className="font-heading font-semibold text-xs sm:text-sm tracking-wide text-white">
        Ollama
      </span>
    </div>
  );
}

export function PartnerLogo({ partnerId, className }) {
  switch (partnerId) {
    case 'integratedbio':
    case 'integrated-bio':
      return <IntegratedBioLogo className={className} />;
    case 'sutter-hill':
      return <SutterHillLogo className={className} />;
    case 'illumina':
      return <IlluminaLogo className={className} />;
    case 'civilization':
      return <CivilizationLogo className={className} />;
    case 'root':
      return <RootLogo className={className} />;
    case 'mission':
      return <MissionLogo className={className} />;
    case 'lifespan':
      return <LifespanLogo className={className} />;
    case 'polymath':
      return <PolymathLogo className={className} />;
    case 'overlap':
      return <OverlapLogo className={className} />;
    case 'reinforced':
      return <ReinforcedLogo className={className} />;
    case 'conscience':
      return <ConscienceLogo className={className} />;
    case 'openai':
      return <OpenAILogo className={className} />;
    case 'anthropic':
      return <AnthropicLogo className={className} />;
    case 'apple':
      return <AppleLogo className={className} />;
    case 'deepmind':
      return <DeepMindLogo className={className} />;
    case 'linux':
      return <LinuxLogo className={className} />;
    case 'huggingface':
      return <HuggingFaceLogo className={className} />;
    case 'mit':
      return <MITLogo className={className} />;
    case 'pytorch':
      return <PyTorchLogo className={className} />;
    case 'ollama':
      return <OllamaLogo className={className} />;
    default:
      return null;
  }
}

// =========================================================================
// 2. INTERACTIVE ANIMATED TECH BENCHMARK VISUALS (FOR THE FEATURED CARD)
// =========================================================================

// Sutter Hill: 3x4 capsule grid with exact clean layout (Matching Reference Screenshot)
export function SutterHillVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <div className="grid grid-cols-4 gap-2.5 w-full max-w-[210px]">
        {/* Row 1: 4 white capsules */}
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />

        {/* Row 2: 3 white capsules + 1 shaded capsule */}
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white/60 shadow-xs" />

        {/* Row 3: 2 white capsules + 1 double-width capsule */}
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="col-span-2 h-4 rounded-[4px] bg-white shadow-xs" />
      </div>
    </div>
  );
}

// Illumina: Animated Genomic Sine Waves and Frequency Bars
export function IlluminaVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          BIOMODEL RUNTIME
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">99.98% FIDELITY</span>
      </div>

      <div className="w-full flex items-center justify-center gap-1.5 h-16">
        {[40, 65, 85, 55, 95, 75, 45, 90, 60, 80, 50, 70].map((h, i) => (
          <motion.div
            key={i}
            animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.4}%`] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut',
            }}
            className={`w-2 rounded-full ${
              i % 4 === 0 ? 'bg-[#C4B5FD]' : 'bg-white/70'
            }`}
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        GENOMIC SEQUENCE PARSER
      </span>
    </div>
  );
}

// Civilization: Rotating 3D Isometric Wireframe Cube Lattice
export function CivilizationVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          TOPOLOGY LATTICE
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">SEED LAYER</span>
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 relative flex items-center justify-center"
      >
        <svg className="w-16 h-16 text-white/80" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2.5L28.5 9.7V24.3L16 31.5L3.5 24.3V9.7L16 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 2.5V17M28.5 9.7L16 17M3.5 9.7L16 17"
            stroke="#C4B5FD"
            strokeWidth="1.8"
          />
        </svg>
      </motion.div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        ISOMETRIC GRAPH COMPILER
      </span>
    </div>
  );
}

// Root Ventures: Branching Neural Tree with Synaptic Pulses
export function RootVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          COMPILER TRUNK
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">ZERO OVERHEAD</span>
      </div>

      <div className="w-full max-w-[180px] h-16 flex items-center justify-center relative">
        <svg className="w-full h-full text-white/70" viewBox="0 0 100 40" fill="none">
          <path
            d="M10 20H40M40 20L65 8M40 20L65 32M65 8H90M65 32H90"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="10" cy="20" r="3" fill="#C4B5FD" />
          <circle cx="40" cy="20" r="3" fill="#FFFFFF" />
          <circle cx="65" cy="8" r="3" fill="#C4B5FD" />
          <circle cx="65" cy="32" r="3" fill="#FFFFFF" />
          <circle cx="90" cy="8" r="3" fill="#FFFFFF" />
          <circle cx="90" cy="32" r="3" fill="#C4B5FD" />
        </svg>
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        DISTRIBUTED KERNEL IPC
      </span>
    </div>
  );
}

// OpenAI: Token Lattice & Streaming Heatmap
export function OpenAIVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          ATTENTION MATRIX
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">128K TOKENS/S</span>
      </div>

      <div className="grid grid-cols-6 gap-1 w-full max-w-[200px]">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.3, 0.9, 0.3],
              backgroundColor: i % 5 === 0 ? '#C4B5FD' : '#FFFFFF',
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: (i * 0.08) % 1.2,
              ease: 'easeInOut',
            }}
            className="h-3 rounded-[2px]"
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        SUB-WORD TENSOR STREAM
      </span>
    </div>
  );
}

// Anthropic: Tree of Thoughts Constitutional Safety Tree
export function AnthropicVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          CONSTITUTIONAL TREE
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">100% VERIFIED</span>
      </div>

      <div className="flex items-center justify-center gap-3 w-full">
        {['INPUT', 'AUDIT', 'GUARD', 'PASS'].map((step, idx) => (
          <div key={step} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C4B5FD]" />
              <span className="font-mono text-[8px] text-white/70 mt-1">{step}</span>
            </div>
            {idx < 3 && <div className="w-3 h-0.5 bg-white/30 -mt-3" />}
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        STATEFUL GRAPH VALIDATOR
      </span>
    </div>
  );
}

// Apple Intelligence: 16-Core Neural Engine Matrix
export function AppleVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          16-CORE NEURAL ENGINE
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">0.00ms LEAK</span>
      </div>

      <div className="grid grid-cols-4 gap-2 w-full max-w-[160px]">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              borderColor: ['rgba(255,255,255,0.2)', '#C4B5FD', 'rgba(255,255,255,0.2)'],
            }}
            transition={{
              duration: 2.0,
              repeat: Infinity,
              delay: i * 0.15,
            }}
            className="h-6 rounded-md border border-white/20 bg-white/5 flex items-center justify-center font-mono text-[9px] text-white"
          >
            N{i + 1}
          </motion.div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        SILICON ENCLAVE SANDBOX
      </span>
    </div>
  );
}

// Linux Kernel: Sub-millisecond IPC Latency Monitor
export function LinuxVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          eBPF TELEMETRY
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">0.08ms IPC</span>
      </div>

      <div className="w-full max-w-[200px] h-12 flex items-end gap-1 px-2 border-b border-white/20">
        {[20, 35, 18, 55, 24, 78, 30, 22, 65, 28, 19, 42, 33, 85].map((val, i) => (
          <motion.div
            key={i}
            animate={{ height: [`${val * 0.5}%`, `${val}%`, `${val * 0.5}%`] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              delay: i * 0.07,
            }}
            className={`flex-1 rounded-t-[1px] ${
              i === 13 ? 'bg-[#C4B5FD]' : 'bg-white/60'
            }`}
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        CGROUP V2 MEMORY QUOTA
      </span>
    </div>
  );
}

// DeepMind: Neural Attention Synthesis & Latent Vector Matrix
export function DeepMindVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          REASONING SYNTHESIS
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">AUTONOMOUS</span>
      </div>

      <div className="grid grid-cols-5 gap-1.5 w-full max-w-[180px]">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.3, 0.9, 0.3],
              backgroundColor: i % 3 === 0 ? ['#C4B5FD', '#FFFFFF', '#C4B5FD'] : ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.7)', 'rgba(255,255,255,0.2)'],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: (i % 5) * 0.12,
            }}
            className="h-3 rounded-[2px]"
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        MULTI-MODAL LATENT EMBEDDING
      </span>
    </div>
  );
}

// Hugging Face: Quantized Weight Cache
export function HuggingFaceVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          EDGE QUANTIZATION
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">4-BIT AWQ</span>
      </div>

      <div className="flex items-center justify-center gap-2 w-full">
        {['Q4_K_M', 'FP16', 'KV_CACHE'].map((tag, idx) => (
          <div key={tag} className="px-2 py-1 rounded bg-white/10 border border-white/15 text-[9px] font-mono text-white flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-[#C4B5FD]' : 'bg-white/50'}`} />
            <span>{tag}</span>
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        WEIGHT PIPELINE DISTILLATION
      </span>
    </div>
  );
}

// MIT CSAIL: Formal AST Graph & Provable Logic
export function MITVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          FORMAL VERIFICATION
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">PROVEN 100%</span>
      </div>

      <div className="flex items-center justify-center gap-3 w-full">
        {['SPEC', 'SMT_SOLVE', 'COQ_PROOF'].map((step, idx) => (
          <div key={step} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span className={`w-2 h-2 rounded-[2px] ${idx === 2 ? 'bg-[#C4B5FD]' : 'bg-white'}`} />
              <span className="font-mono text-[8px] text-white/70 mt-1">{step}</span>
            </div>
            {idx < 2 && <div className="w-2.5 h-0.5 bg-white/30 -mt-3" />}
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        DISTRIBUTED CONSENSUS AST
      </span>
    </div>
  );
}

// PyTorch: Dynamic Tensor Shape Engine & JIT Compiler
export function PyTorchVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          AUTOGRAD TENSOR
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">CUDA JIT</span>
      </div>

      <div className="flex items-center justify-center gap-2 w-full">
        {['[B, 4096]', 'MATMUL', 'FUSED_KERNEL'].map((tag, idx) => (
          <div key={tag} className="px-2 py-1 rounded bg-white/10 border border-white/15 text-[9px] font-mono text-white flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${idx === 1 ? 'bg-[#EE4C2C]' : 'bg-[#C4B5FD]'}`} />
            <span>{tag}</span>
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        TORCH COMPILE PIPELINE
      </span>
    </div>
  );
}

// Ollama: On-Device Model Runtime & Streaming Tokens
export function OllamaVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          LOCAL INFERENCE
        </span>
        <span className="text-[10px] font-mono text-[#C4B5FD]">14.2 TOK/S</span>
      </div>

      <div className="flex items-center justify-center gap-2 w-full">
        {['LLAMA-3.3', 'Q4_K_M', 'METAL / CUDA'].map((tag, idx) => (
          <div key={tag} className="px-2 py-1 rounded bg-white/10 border border-white/15 text-[9px] font-mono text-white flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-[#C4B5FD]' : 'bg-white/60'}`} />
            <span>{tag}</span>
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        ZERO-CLOUD LOCAL RUNTIME
      </span>
    </div>
  );
}

export function PartnerVisual({ partnerId }) {
  switch (partnerId) {
    case 'integratedbio':
    case 'integrated-bio':
      return <SutterHillVisual />;
    case 'sutter-hill':
      return <SutterHillVisual />;
    case 'illumina':
      return <IlluminaVisual />;
    case 'civilization':
      return <CivilizationVisual />;
    case 'root':
      return <RootVisual />;
    case 'openai':
      return <OpenAIVisual />;
    case 'anthropic':
      return <AnthropicVisual />;
    case 'apple':
      return <AppleVisual />;
    case 'deepmind':
      return <DeepMindVisual />;
    case 'linux':
      return <LinuxVisual />;
    case 'huggingface':
      return <HuggingFaceVisual />;
    case 'mit':
      return <MITVisual />;
    case 'pytorch':
      return <PyTorchVisual />;
    case 'ollama':
      return <OllamaVisual />;
    default:
      return <SutterHillVisual />;
  }
}


```

---

<a id="src-components-showcaseshimmer-jsx"></a>
## File 27/52: VISUALS: SHIMMER PLACEHOLDERS
**Path:** `src/components/ShowcaseShimmer.jsx`

```jsx
import { motion } from 'motion/react';
import { Cpu, Database, Sparkles, Terminal, Layers, ShieldCheck, CheckCircle2, Play, Activity } from 'lucide-react';

export default function ShowcaseShimmer() {
  return (
    <section id="overview" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <span className="font-mono text-xs text-[#873FFF] tracking-widest uppercase flex items-center gap-2 mb-2 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#873FFF]" />
            Local-First Architecture
          </span>
          <h2 className="font-heading font-medium text-3xl sm:text-5xl text-[#181F2F] tracking-tight">
            One engine. Complete privacy.
          </h2>
        </div>
        <p className="font-body text-[#181F2F]/70 text-sm sm:text-base max-w-md">
          Every tool, record, and model execution stays on your hardware. Explore the system primitives designed for zero cloud reliance.
        </p>
      </div>

      {/* Bento Grid with High-Fidelity Interactive Preview Modules */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Card 1: Main Product / Interface Stream (Large col-span-8) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-8 rounded-3xl bg-[#131722] border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          {/* Ambient Purple Glow */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#873FFF]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#873FFF]/20 border border-[#873FFF]/40 flex items-center justify-center text-[#B9C8F2]">
                <Terminal className="w-5 h-5 text-[#B9C8F2]" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white">Agent Loop & Real-Time Reasoning</h3>
                <p className="font-mono text-xs text-white/50">Streaming reasoning, tool traces, interactive approval</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-[#B9C8F2]">
              Interactive Shell
            </span>
          </div>

          {/* Interactive Shell Terminal Stream */}
          <div className="relative z-10 w-full rounded-2xl bg-[#090C14] border border-white/10 overflow-hidden flex flex-col p-5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="font-mono text-[11px] text-white/45 ml-2">amethyst-core ~ agent:ollama-qwen2.5</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                100% On-Device
              </span>
            </div>

            {/* Simulated Live Reasoning Stream */}
            <div className="space-y-2.5 text-xs text-white/80">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="text-white/60">[0.8ms]</span>
                <span>Encrypted vault indexed (SQLite 3.45 + Vec0 extension)</span>
              </div>
              <div className="flex items-center gap-2 text-indigo-300">
                <Activity className="w-3.5 h-3.5 shrink-0 animate-pulse text-[#873FFF]" />
                <span className="text-white/60">[2.1ms]</span>
                <span>Semantic retrieval score: 0.964 on local vector store</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/90">
                <span className="text-amber-300 font-semibold">&gt; Tool Action:</span> execute_local_command(<span className="text-emerald-300">&quot;git commit -m &apos;feat: encrypted storage&apos;&quot;</span>)
                <div className="mt-1 text-[11px] text-white/50 flex items-center justify-between">
                  <span>Interactive confirmation requested</span>
                  <span className="text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">Approved (Y)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-white/40 pt-3 mt-3 border-t border-white/5">
              <span>Zero network sockets · Fully offline capable</span>
              <span className="text-[#873FFF] font-semibold">Localhost Execution Loop</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Knowledge Library Vault (col-span-4) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-4 rounded-3xl bg-[#131722] border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 mb-6">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-white mb-1">Universal Library</h3>
            <p className="font-body text-xs text-white/60 leading-relaxed mb-6">
              Eight doors, one store. Bookmarks, transcripts, papers, and notes searchable via semantic vector embedding on disk.
            </p>
          </div>

          {/* High-Fidelity Local Vault Records Preview */}
          <div className="relative z-10 w-full rounded-2xl bg-[#090C14] border border-white/10 p-4 flex flex-col justify-between font-mono text-xs">
            <div className="space-y-2 mb-3">
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 flex items-center justify-between">
                <span className="text-white/85 text-[11px] truncate">notes/2026-operating-system.md</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">Indexed</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 flex items-center justify-between">
                <span className="text-white/85 text-[11px] truncate">audio/stanford-seminar.vtt</span>
                <span className="text-[10px] text-indigo-400 bg-indigo-400/10 px-1.5 py-0.5 rounded">Vector 1536d</span>
              </div>
            </div>
            <div className="text-[10px] font-mono text-white/40 flex justify-between border-t border-white/5 pt-2">
              <span>SQLite FTS5 + Vec</span>
              <span className="text-indigo-400 font-semibold">Plain Markdown Vault</span>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Local LLM Engine (col-span-4) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-4 rounded-3xl bg-[#131722] border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 mb-6">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-white mb-1">Zero-Cost Inference</h3>
            <p className="font-body text-xs text-white/60 leading-relaxed mb-6">
              Native Ollama integration or 21 cloud presets with zero lock-in. Run local models on your GPU without subscription fees.
            </p>
          </div>

          {/* Hardware & Model Telemetry */}
          <div className="relative z-10 w-full rounded-2xl bg-[#090C14] border border-white/10 p-4 flex flex-col justify-between font-mono text-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Ollama Daemon Active
              </span>
              <span className="text-[10px] text-white/50">VRAM: 4.8 GB</span>
            </div>
            <div className="space-y-2 mb-2">
              <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                <div className="bg-emerald-400 h-full w-[42%]" />
              </div>
              <div className="flex justify-between text-[10px] text-white/60">
                <span>Qwen 2.5 7B Q4_K_M</span>
                <span className="text-emerald-400">54 tokens/sec</span>
              </div>
            </div>
            <div className="text-[10px] font-mono text-white/40 pt-2 border-t border-white/5">
              <span>Apple Silicon &amp; NVIDIA CUDA Native</span>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Extensible Connectors & Skills (col-span-8) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-8 rounded-3xl bg-[#131722] border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group text-white"
        >
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                <Layers className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white">Skills & Connectors Ecosystem</h3>
                <p className="font-mono text-xs text-white/50">Google Workspace, GitHub, Spotify, Todoist, and custom MCP tools</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-white/70">Sandboxed execution</span>
            </div>
          </div>

          {/* Connector Grid Modules */}
          <div className="relative z-10 w-full rounded-2xl bg-[#090C14] border border-white/10 p-5 flex flex-col justify-between font-mono text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
              {[
                { name: 'Calendar Sync', desc: 'Local Cache' },
                { name: 'GitHub Actions', desc: 'SSH Keys' },
                { name: 'Shell Runner', desc: 'Sandboxed' },
                { name: 'Vector Memory', desc: 'SQLite DB' },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col gap-1 hover:border-[#873FFF]/40 transition-colors">
                  <span className="text-[11px] font-mono text-white font-medium">{item.name}</span>
                  <span className="text-[10px] font-mono text-white/50">{item.desc}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-white/40 pt-3 mt-3 border-t border-white/5">
              <span>Model Context Protocol (MCP) Compatible</span>
              <span className="text-amber-400 font-semibold">Extensible Plugin Bus</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

```

---

<a id="src-components-ui-organicbutton-jsx"></a>
## File 28/52: UI PRIMITIVE: ORGANIC BUTTON
**Path:** `src/components/ui/OrganicButton.jsx`

```jsx
import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

/** Shared fill for all organic SVG paths — driven by `--organic-seg-surface` on each button portion. */
const fillOrganic = "fill-[var(--organic-seg-surface,var(--organic-surface))] transition-colors duration-300";

const organicButtonVariants = cva("flex w-fit flex-col select-none", {
  variants: {
    variantColor: {
      amethyst:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#873FFF] [--organic-left-surface:#873FFF] [--organic-left-fg:#ffffff] [--organic-right-surface:#9B56FF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#9B56FF] hover:[--organic-right-surface:#873FFF] drop-shadow-[0_10px_24px_rgba(135,63,255,0.4)]",
      amethystLight:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#9B56FF] [--organic-left-surface:#9B56FF] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-right-surface:#9B56FF] drop-shadow-[0_10px_24px_rgba(155,86,255,0.45)]",
      amethystDark:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#7C3AED] [--organic-left-surface:#7C3AED] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-right-surface:#7C3AED] drop-shadow-[0_10px_24px_rgba(124,58,237,0.4)]",
      primary:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#0F131F] [--organic-left-surface:#0F131F] [--organic-left-fg:#ffffff] [--organic-right-surface:#171E30] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#171E30] hover:[--organic-right-surface:#0F131F]",
      secondary:
        "text-[var(--organic-fg)] [--organic-fg:#181F2F] [--organic-surface:#ECEEEA] [--organic-left-surface:#ECEEEA] [--organic-left-fg:#181F2F] [--organic-right-surface:#DFE2DC] [--organic-right-fg:#181F2F] hover:[--organic-left-surface:#DFE2DC] hover:[--organic-right-surface:#ECEEEA]",
      lime:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#873FFF] [--organic-left-surface:#873FFF] [--organic-left-fg:#ffffff] [--organic-right-surface:#9B56FF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#9B56FF] hover:[--organic-right-surface:#873FFF] drop-shadow-[0_10px_24px_rgba(135,63,255,0.3)]",
      integrated:
        "[--organic-surface:#18202F] [--organic-fg:#ffffff] [--organic-left-surface:#18202F] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-left-fg:#ffffff] hover:[--organic-right-surface:#18202F] hover:[--organic-right-fg:#ffffff]",
    },
    size: {
      sm: "h-9 min-h-9 [&_.organic-icon]:w-3.5 [&_.organic-icon]:h-3.5 [&_.organic-label]:text-xs",
      md: "h-11 min-h-11 [&_.organic-icon]:w-4 [&_.organic-icon]:h-4 [&_.organic-label]:text-sm",
      default: "h-11 min-h-11 [&_.organic-icon]:w-4 [&_.organic-icon]:h-4 [&_.organic-label]:text-sm",
      lg: "h-14 min-h-14 [&_.organic-icon]:w-5 [&_.organic-icon]:h-5 [&_.organic-label]:text-base",
    },
    animationSpeed: {
      slow: "[--organic-duration:500ms]",
      normal: "[--organic-duration:400ms]",
      fast: "[--organic-duration:300ms]",
    },
  },
  defaultVariants: {
    size: "md",
    variantColor: "amethyst",
    animationSpeed: "normal",
  },
});

const svgShapeAttrs = {
  preserveAspectRatio: "xMidYMid meet",
};

function isExternalHref(href) {
  if (!href) return false;
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//")
  );
}

export const OrganicButton = forwardRef(
  (
    {
      asChild = false,
      label,
      className,
      icon = (
        <ArrowUpRight className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-0.5 group-hover/organic:-translate-y-0.5 group-hover/organic:rotate-12" />
      ),
      size = "md",
      variantColor = "amethyst",
      animationSpeed = "normal",
      href,
      target,
      rel,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : href ? "a" : "button";

    const minWBySize = {
      sm: "min-w-[9rem]",
      md: "min-w-[11rem]",
      default: "min-w-[11rem]",
      lg: "min-w-[13rem]",
    };
    const minW = minWBySize[size] || minWBySize.md;

    const resolvedTarget = href ? (target ?? (isExternalHref(href) ? "_blank" : "_self")) : undefined;
    const resolvedRel = href ? (rel ?? (isExternalHref(href) ? "noopener noreferrer" : undefined)) : undefined;

    return (
      <div
        className={cn(
          organicButtonVariants({
            variantColor,
            size,
            animationSpeed,
          })
        )}
      >
        <Comp
          className={cn(
            "group/organic inline-flex h-full min-h-0 w-full min-w-0 max-w-full focus:outline-none active:scale-[0.97] transition-all duration-200 cursor-pointer",
            minW,
            className
          )}
          href={href}
          type={Comp === "button" ? (props.type || "button") : undefined}
          ref={ref}
          rel={resolvedRel}
          target={resolvedTarget}
          {...props}
        >
          <div className="flex h-full min-h-0 min-w-0 flex-1 flex-row items-stretch">
            {/* Left Portion: Left Cap + Label + Descending Wall */}
            <div className="flex h-full min-h-0 min-w-0 flex-1 items-stretch [--organic-seg-surface:var(--organic-left-surface,var(--organic-surface))] text-[var(--organic-left-fg,var(--organic-fg))]">
              <RoundedFlatRight />

              <div
                className={cn(
                  "flex h-full min-h-0 min-w-0 flex-1 items-center justify-start overflow-visible whitespace-nowrap bg-[var(--organic-seg-surface,var(--organic-surface))] pr-2 transition-colors duration-300"
                )}
              >
                <span className="flex items-center justify-start pl-2 transition-[padding] duration-[var(--organic-duration,400ms)] ease-in-out">
                  <span className="organic-label shrink-0 font-heading font-medium tracking-tight leading-none uppercase">
                    {label}
                  </span>
                </span>
              </div>

              <DescendingWall />
            </div>

            {/* Right Portion: Ascending Wall + Icon + Right Cap */}
            <div className="-ml-px flex h-full min-h-0 w-max shrink-0 items-stretch [--organic-seg-surface:var(--organic-right-surface,var(--organic-surface))] text-[var(--organic-right-fg,var(--organic-fg))]">
              <AscendingWall />
              <div
                className={cn(
                  "flex h-full shrink-0 items-center justify-center overflow-visible whitespace-nowrap bg-[var(--organic-seg-surface,var(--organic-surface))] transition-colors duration-300"
                )}
              >
                <span className="flex items-center px-1 transition-[padding] duration-[var(--organic-duration,400ms)] ease-in-out group-hover/organic:px-2.5">
                  {icon}
                </span>
              </div>

              <FlatRoundedRight />
            </div>
          </div>
        </Comp>
      </div>
    );
  }
);

OrganicButton.displayName = "OrganicButton";

function AscendingWall() {
  return (
    <svg
      aria-hidden="true"
      className="-mr-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 18 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M7.101 40H18V0H16C13.594 0 11.4403 1.49249 10.5955 3.74532L0.546698 30.5421C-1.1694 35.1184 2.21356 40 7.101 40Z"
      />
    </svg>
  );
}

function FlatRoundedRight() {
  return (
    <svg
      aria-hidden="true"
      className="-ml-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 10 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M0 40V0H4C7.31371 0 10 2.68629 10 6V34C10 37.3137 7.31371 40 4 40H0Z"
      />
    </svg>
  );
}

function DescendingWall() {
  return (
    <svg
      aria-hidden="true"
      className="-ml-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 18 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M10.899 0H0V40H2C4.40603 40 6.55968 38.5075 7.4045 36.2547L17.4533 9.45786C19.1694 4.88161 15.7864 0 10.899 0Z"
      />
    </svg>
  );
}

function RoundedFlatRight() {
  return (
    <svg
      aria-hidden="true"
      className="-mr-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 10 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M10 40V0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H10Z"
      />
    </svg>
  );
}

export default OrganicButton;

```

---

<a id="src-components-ui-organiccard-jsx"></a>
## File 29/52: UI PRIMITIVE: ORGANIC CARD
**Path:** `src/components/ui/OrganicCard.jsx`

```jsx
import React, { createContext, useContext, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const PATH_IDLE =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z';

const PATH_HOVER =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H470C477.575 111 484.499 106.721 487.888 99.9469L522.347 31.0531C525.736 24.2789 532.66 20 540.234 20H650C661.046 20 670 11.0457 670 0Z';

const OrganicCardContext = createContext({
  backgroundColor: '#FFFFFF',
  isHovered: false,
});

export function useOrganicCardContext() {
  return useContext(OrganicCardContext);
}

export function OrganicCard({
  children,
  backgroundColor = '#FFFFFF',
  className,
  onClick,
  ...props
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <OrganicCardContext.Provider value={{ backgroundColor, isHovered }}>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        className={cn(
          'group/organic-card relative flex h-full w-full flex-col overflow-hidden rounded-[22px] select-none',
          'transition-all duration-500 ease-out',
          onClick && 'cursor-pointer',
          className
        )}
        style={{
          filter: isHovered
            ? 'drop-shadow(0px 12px 24px rgba(0,0,0,0.08)) drop-shadow(0px 3px 6px rgba(0,0,0,0.05))'
            : 'drop-shadow(0px 2px 6px rgba(0,0,0,0.04))',
        }}
        {...props}
      >
        {children}
      </div>
    </OrganicCardContext.Provider>
  );
}

export function OrganicCardBody({ className, style, children, ...props }) {
  const { backgroundColor } = useOrganicCardContext();

  return (
    <div
      className={cn(
        'flex w-full flex-1 flex-col justify-between rounded-t-[22px] p-5 sm:p-6 text-[#181F2F]',
        className
      )}
      style={{ backgroundColor, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

export function OrganicCardBand({ className, ...props }) {
  const { backgroundColor, isHovered } = useOrganicCardContext();

  return (
    <svg
      className={cn('-mt-px -mr-px w-full h-[72px] sm:h-[84px] shrink-0', className)}
      preserveAspectRatio="none"
      viewBox="0 0 670 111"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Organic Card Notch Band</title>
      <motion.path
        animate={{ d: isHovered ? PATH_HOVER : PATH_IDLE }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        fill={backgroundColor}
      />
    </svg>
  );
}

export function OrganicCardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'absolute bottom-3 sm:bottom-4 inset-x-0 flex items-center justify-between px-4 sm:px-5 pointer-events-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function OrganicCardFooterLabel({
  className,
  children = 'View Profile',
  ...props
}) {
  return (
    <span
      className={cn(
        'font-mono text-xs uppercase tracking-wider text-neutral-600 group-hover/organic-card:text-[#181F2F] transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function OrganicCardFooterIcon({
  className,
  buttonTheme = 'lime',
  children,
  ...props
}) {
  const isDark = buttonTheme === 'dark';

  return (
    <div
      className={cn(
        'w-10 h-8 sm:w-11 sm:h-9 rounded-xl flex items-center justify-center transition-all duration-300',
        'group-hover/organic-card:scale-105 group-hover/organic-card:translate-x-1 shadow-sm',
        isDark
          ? 'bg-[#181F2F] text-white group-hover/organic-card:bg-[#873FFF]'
          : 'bg-[#D5F278] text-[#181F2F] group-hover/organic-card:bg-[#c6e667]',
        className
      )}
      {...props}
    >
      {children || <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />}
    </div>
  );
}

export default OrganicCard;

```

---

<a id="src-components-ui-organiccardsmall-jsx"></a>
## File 30/52: UI PRIMITIVE: ORGANIC CARD SMALL
**Path:** `src/components/ui/OrganicCardSmall.jsx`

```jsx
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const PATH_IDLE =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z';

const PATH_HOVER =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 111 536.529 111L570.988 111C574.377 111 581.301 111 588.875 111H650C661.046 111 670 102.046 670 91Z';

const SILHOUETTE_SHADOW =
  'drop-shadow(0px 1px 2px rgba(0,0,0,0.06)) drop-shadow(0px 2px 4px rgba(0,0,0,0.04))';
const SILHOUETTE_SHADOW_HOVER =
  'drop-shadow(0px 4px 8px rgba(0,0,0,0.08)) drop-shadow(0px 8px 16px rgba(0,0,0,0.06))';

export function OrganicCardSmall({
  title,
  subtitle,
  category,
  date,
  media,
  href,
  onClick,
  surfaceColor = '#FFFFFF',
  className = '',
  buttonTheme = 'lime',
}) {
  const [isHovered, setIsHovered] = useState(false);

  const Comp = href ? 'a' : 'div';

  return (
    <Comp
      href={href}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group/organic-card-small relative flex h-full w-full flex-col rounded-[22px] select-none',
        'cursor-pointer outline-none transition-all duration-500 ease-out',
        className
      )}
      style={{
        filter: isHovered ? SILHOUETTE_SHADOW_HOVER : SILHOUETTE_SHADOW,
      }}
    >
      {/* Top Body */}
      <div
        className="flex w-full flex-1 flex-col justify-between rounded-t-[22px] p-5 sm:p-6 text-[#181F2F]"
        style={{ backgroundColor: surfaceColor }}
      >
        <div>
          {media && (
            <div className="relative mb-4 overflow-hidden rounded-xl border border-black/5 bg-[#E5E9E7]">
              {media}
            </div>
          )}

          {(category || date) && (
            <div className="mb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              {category && <span>{category}</span>}
              {date && <span className="tabular-nums opacity-70">{date}</span>}
            </div>
          )}

          <h3 className="font-heading font-semibold text-lg sm:text-[19px] tracking-tight text-[#181F2F] group-hover/organic-card-small:text-[#873FFF] transition-colors">
            {title}
          </h3>

          {subtitle && (
            <p className="mt-1 font-body text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* SVG Cutout Band */}
      <svg
        aria-hidden="true"
        className="-mt-px -mr-px h-[60px] sm:h-[72px] w-full shrink-0"
        preserveAspectRatio="none"
        viewBox="0 0 670 111"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          animate={{ d: isHovered ? PATH_HOVER : PATH_IDLE }}
          fill={surfaceColor}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* Bottom Footer Action */}
      <div className="pointer-events-none absolute bottom-3 sm:bottom-4 inset-x-0 flex items-center justify-between px-4 sm:px-5">
        <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-neutral-600 group-hover/organic-card-small:text-[#181F2F] transition-colors">
          Learn More
        </span>

        <div
          className={cn(
            'w-9 h-7 sm:w-10 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-300',
            'group-hover/organic-card-small:scale-105 group-hover/organic-card-small:translate-x-0.5',
            buttonTheme === 'dark'
              ? 'bg-[#181F2F] text-white'
              : 'bg-[#D5F278] text-[#181F2F]'
          )}
        >
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
        </div>
      </div>
    </Comp>
  );
}

export default OrganicCardSmall;

```

---

<a id="src-components-ui-borderbeam-jsx"></a>
## File 31/52: UI PRIMITIVE: BORDER BEAM
**Path:** `src/components/ui/BorderBeam.jsx`

```jsx
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function BorderBeam({
  className,
  size = 60,
  delay = 0,
  duration = 6,
  colorFrom = '#873FFF',
  colorTo = '#D5F278',
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5,
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
      style={{
        padding: `${borderWidth}px`,
      }}
    >
      <div className="relative w-full h-full rounded-[inherit] overflow-hidden">
        <motion.div
          className={cn(
            'absolute aspect-square',
            className
          )}
          style={{
            width: size,
            offsetPath: `rect(0 100% 100% 0 round ${size / 2}px)`,
            background: `linear-gradient(to right, ${colorFrom}, ${colorTo}, transparent)`,
            filter: 'blur(4px)',
          }}
          initial={{ offsetDistance: `${initialOffset}%` }}
          animate={{
            offsetDistance: reverse
              ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
              : [`${initialOffset}%`, `${100 + initialOffset}%`],
          }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration,
            delay: -delay,
          }}
        />
      </div>
    </div>
  )
}

export default BorderBeam

```

---

<a id="src-components-ui-animatedbeam-jsx"></a>
## File 32/52: UI PRIMITIVE: ANIMATED BEAM
**Path:** `src/components/ui/AnimatedBeam.jsx`

```jsx
import { useEffect, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 3.5,
  delay = 0,
  pathColor = 'rgba(255, 255, 255, 0.15)',
  pathWidth = 1.5,
  gradientStartColor = '#873FFF',
  gradientStopColor = '#D5F278',
  repeat = Infinity,
}) {
  const id = useId()
  const [pathD, setPathD] = useState('')
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 })

  const gradientCoordinates = reverse
    ? {
        x1: ['90%', '-10%'],
        x2: ['100%', '0%'],
        y1: ['0%', '0%'],
        y2: ['0%', '0%'],
      }
    : {
        x1: ['10%', '110%'],
        x2: ['0%', '100%'],
        y1: ['0%', '0%'],
        y2: ['0%', '0%'],
      }

  useEffect(() => {
    const updatePath = () => {
      if (containerRef?.current && fromRef?.current && toRef?.current) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const rectA = fromRef.current.getBoundingClientRect()
        const rectB = toRef.current.getBoundingClientRect()

        const svgWidth = containerRect.width
        const svgHeight = containerRect.height
        setSvgDimensions({ width: svgWidth, height: svgHeight })

        const startX = rectA.left - containerRect.left + rectA.width / 2
        const startY = rectA.top - containerRect.top + rectA.height / 2
        const endX = rectB.left - containerRect.left + rectB.width / 2
        const endY = rectB.top - containerRect.top + rectB.height / 2

        const controlY = startY - curvature
        const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
        setPathD(d)
      }
    }

    const resizeObserver = new ResizeObserver(() => updatePath())
    if (containerRef?.current) {
      resizeObserver.observe(containerRef.current)
    }
    updatePath()
    return () => resizeObserver.disconnect()
  }, [containerRef, fromRef, toRef, curvature])

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn('pointer-events-none absolute top-0 left-0 w-full h-full', className)}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeLinecap="round"
      />
      <path
        d={pathD}
        strokeWidth={pathWidth}
        stroke={`url(#${id})`}
        strokeLinecap="round"
      />
      <defs>
        <motion.linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          animate={{
            x1: gradientCoordinates.x1,
            x2: gradientCoordinates.x2,
            y1: gradientCoordinates.y1,
            y2: gradientCoordinates.y2,
          }}
          transition={{
            delay,
            duration,
            ease: 'linear',
            repeat,
          }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop stopColor={gradientStartColor} stopOpacity="1" />
          <stop offset="50%" stopColor={gradientStopColor} stopOpacity="1" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  )
}

export default AnimatedBeam

```

---

<a id="src-components-ui-animatedshinytext-jsx"></a>
## File 33/52: UI PRIMITIVE: SHINY TEXT
**Path:** `src/components/ui/AnimatedShinyText.jsx`

```jsx
import { cn } from '../../lib/utils'

export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 120,
  ...props
}) {
  return (
    <span
      style={{
        '--shiny-width': `${shimmerWidth}px`,
      }}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors',
        'bg-clip-text text-transparent',
        'bg-[linear-gradient(110deg,#181F2F,45%,#873FFF,55%,#181F2F)] [background-size:200%_100%]',
        'animate-[shiny-text_4s_ease-in-out_infinite]',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default AnimatedShinyText

```

---

<a id="src-components-ui-candybutton-jsx"></a>
## File 34/52: UI PRIMITIVE: CANDY BUTTON
**Path:** `src/components/ui/CandyButton.jsx`

```jsx
import { cn } from '../../lib/utils'

export function CandyButton({
  className,
  children,
  variant = 'purple', // 'purple' | 'lime' | 'dark'
  ...props
}) {
  const variantStyles = {
    purple:
      'border-[#873FFF]/40 bg-[radial-gradient(95%_65%_at_50%_75%,#6820D8_0%,#873FFF_100%)] text-white shadow-[0px_4px_30px_-8px_rgba(135,63,255,0.65),inset_0px_1px_6px_-2px_rgba(255,255,255,0.8)] hover:shadow-[0px_6px_36px_-6px_rgba(135,63,255,0.85)]',
    lime:
      'border-[#D5F278]/60 bg-[radial-gradient(95%_65%_at_50%_75%,#B8DA46_0%,#D5F278_100%)] text-[#181F2F] shadow-[0px_4px_30px_-8px_rgba(213,242,120,0.65),inset_0px_1px_6px_-2px_rgba(255,255,255,0.9)] hover:shadow-[0px_6px_36px_-6px_rgba(213,242,120,0.85)]',
    dark:
      'border-white/10 bg-[radial-gradient(95%_65%_at_50%_75%,#121622_0%,#18202F_100%)] text-white shadow-[0px_4px_30px_-8px_rgba(0,0,0,0.6),inset_0px_1px_6px_-2px_rgba(255,255,255,0.25)] hover:shadow-[0px_6px_36px_-6px_rgba(0,0,0,0.8)]',
  }

  return (
    <button
      className={cn(
        'relative inline-flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider',
        'px-6 py-3 rounded-full cursor-pointer transition-all duration-200 ease-out select-none',
        'border active:scale-[0.96] active:translate-y-[1px]',
        'after:absolute after:top-[1px] after:right-[15%] after:w-[70%] after:h-[1px]',
        'after:bg-gradient-to-r after:from-transparent after:via-white/40 after:to-transparent',
        'hover:brightness-105',
        variantStyles[variant] || variantStyles.purple,
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default CandyButton

```

---

<a id="src-components-ui-generatebutton-jsx"></a>
## File 35/52: UI PRIMITIVE: GENERATE CTA BUTTON
**Path:** `src/components/ui/GenerateButton.jsx`

```jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'

export function GenerateButton({
  className,
  text = 'Build Your First Agent',
  activeText = 'Initializing Amethyst…',
  onClick,
  ...props
}) {
  const [isActive, setIsActive] = useState(false)

  const handleClick = (e) => {
    setIsActive(true)
    onClick?.(e)
    setTimeout(() => setIsActive(false), 2400)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        'group relative inline-flex items-center justify-center gap-3',
        'px-8 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase select-none cursor-pointer',
        'bg-[#181F2F] text-white border border-white/10 shadow-[0_12px_40px_-12px_rgba(135,63,255,0.45)]',
        'hover:border-[#873FFF]/50 hover:shadow-[0_16px_50px_-8px_rgba(135,63,255,0.7)]',
        'active:scale-[0.97] transition-all duration-300 ease-out overflow-hidden',
        className
      )}
      {...props}
    >
      {/* Background ambient radiance */}
      <span className="absolute inset-0 bg-gradient-to-r from-[#873FFF]/20 via-transparent to-[#D5F278]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Sparkle icon */}
      <motion.span
        animate={isActive ? { rotate: [0, 90, 180, 270, 360], scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 1.2, repeat: isActive ? Infinity : 0, ease: 'linear' }}
        className="relative text-[#D5F278] flex-shrink-0"
      >
        <Sparkles className="w-4 h-4" />
      </motion.span>

      {/* Text label */}
      <span className="relative flex items-center gap-2">
        <span>{isActive ? activeText : text}</span>
        <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
      </span>

      {/* Top specular highlight hairline */}
      <span className="absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </button>
  )
}

export default GenerateButton

```

---

<a id="src-components-ui-statscounter-jsx"></a>
## File 36/52: UI PRIMITIVE: STATS COUNTER
**Path:** `src/components/ui/StatsCounter.jsx`

```jsx
import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'
import { cn } from '../../lib/utils'

export function StatsCounter({
  value,
  duration = 1.8,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: duration * 1000, bounce: 0 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(latest)
    })
    return unsubscribe
  }, [springValue])

  return (
    <span ref={ref} className={cn('tabular-nums font-heading', className)}>
      {prefix}
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default StatsCounter

```

---

<a id="src-components-ui-amethystcoresculpture-jsx"></a>
## File 37/52: UI PRIMITIVE: AMETHYST CORE SCULPTURE
**Path:** `src/components/ui/AmethystCoreSculpture.jsx`

```jsx
'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';

/**
 * AmethystCoreSculpture
 * Sequential 4-part scroll growth of the original Amethyst logo.
 * Completes all 4 stages by 56% scroll progress so the user has a long
 * hold window (56% -> 100%) to view and interact with the completed crystal.
 */
export default function AmethystCoreSculpture({
  scrollYProgress: externalScrollProgress,
  className = '',
}) {
  const containerRef = useRef(null);

  const { scrollYProgress: fallbackProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 20%'],
  });

  const activeScroll = externalScrollProgress || fallbackProgress;

  // Responsive, silky spring so scroll-scrubbing feels weighty but never lags behind the user
  const smoothScroll = useSpring(activeScroll, {
    stiffness: 95,
    damping: 24,
    mass: 0.55,
  });

  // =========================================================================
  // SHARD 1: BOTTOM V-CRADLE BASE (Scroll 0.00 -> 0.16)
  // =========================================================================
  const baseOpacity = useTransform(smoothScroll, [0, 0.15], [0.22, 1]);
  const baseScale = useTransform(smoothScroll, [0, 0.16], [0.74, 1]);
  const baseY = useTransform(smoothScroll, [0, 0.16], [30, 0]);

  // =========================================================================
  // SHARD 2: TALL CENTER OBELISK (Scroll 0.10 -> 0.30)
  // =========================================================================
  const centerOpacity = useTransform(smoothScroll, [0, 0.10, 0.29], [0.18, 0.25, 1]);
  const centerScaleY = useTransform(smoothScroll, [0, 0.10, 0.30], [0.66, 0.72, 1]);
  const centerScaleX = useTransform(smoothScroll, [0, 0.10, 0.30], [0.76, 0.82, 1]);
  const centerY = useTransform(smoothScroll, [0, 0.10, 0.30], [46, 36, 0]);

  // =========================================================================
  // SHARD 3: LEFT LAVENDER WING (Scroll 0.24 -> 0.44)
  // =========================================================================
  const leftOpacity = useTransform(smoothScroll, [0, 0.24, 0.43], [0.16, 0.24, 1]);
  const leftScale = useTransform(smoothScroll, [0, 0.24, 0.44], [0.72, 0.76, 1]);
  const leftX = useTransform(smoothScroll, [0, 0.24, 0.44], [32, 26, 0]);
  const leftY = useTransform(smoothScroll, [0, 0.24, 0.44], [26, 20, 0]);
  const leftRotate = useTransform(smoothScroll, [0, 0.24, 0.44], [8, 6, 0]);

  // =========================================================================
  // SHARD 4: RIGHT DEEP-VIOLET WING (Scroll 0.36 -> 0.56)
  // From 0.56 -> 1.00, the entire crystal holds at 100% full bloom!
  // =========================================================================
  const rightOpacity = useTransform(smoothScroll, [0, 0.36, 0.55], [0.16, 0.24, 1]);
  const rightScale = useTransform(smoothScroll, [0, 0.36, 0.56], [0.72, 0.76, 1]);
  const rightX = useTransform(smoothScroll, [0, 0.36, 0.56], [-32, -26, 0]);
  const rightY = useTransform(smoothScroll, [0, 0.36, 0.56], [26, 20, 0]);
  const rightRotate = useTransform(smoothScroll, [0, 0.36, 0.56], [-8, -6, 0]);

  // Gentle whole-crystal scale-up during the hold phase (0.56 -> 1.0)
  const completedHoldScale = useTransform(smoothScroll, [0, 0.56, 1], [0.94, 1.0, 1.05]);

  // Ambient Aura & Floor Shadow reach full intensity at 0.56 and hold
  const auraOpacity = useTransform(smoothScroll, [0, 0.35, 0.56], [0.15, 0.55, 0.95]);
  const auraScale = useTransform(smoothScroll, [0, 0.56, 1], [0.65, 1.1, 1.18]);
  const shadowScaleX = useTransform(smoothScroll, [0, 0.56], [0.55, 1.05]);
  const shadowOpacity = useTransform(smoothScroll, [0, 0.56], [0.18, 0.75]);

  // Interactive Mouse Parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const springMouseX = useSpring(rawMouseX, { stiffness: 90, damping: 20 });
  const springMouseY = useSpring(rawMouseY, { stiffness: 90, damping: 20 });

  const rotateX = useTransform(springMouseY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(springMouseX, [-0.5, 0.5], [-11, 11]);
  const sheenX1 = useTransform(springMouseX, [-0.5, 0.5], ['5%', '60%']);
  const sheenX2 = useTransform(springMouseX, [-0.5, 0.5], ['40%', '95%']);

  const handlePointerMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        style={{
          scale: completedHoldScale,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full max-w-[270px] sm:max-w-[300px] aspect-square flex items-center justify-center cursor-pointer will-change-transform"
      >
        {/* Scroll-Awakening Soft Violet Aura */}
        <motion.div
          style={{ scale: auraScale, opacity: auraOpacity }}
          className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#873FFF]/22 via-[#A855F7]/12 to-transparent blur-3xl"
        />

        {/* Original Amethyst Logo Decomposed into 4 Sequentially Growing Crystal Parts */}
        <svg
          viewBox="0 0 1024 1024"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible drop-shadow-[0_16px_32px_rgba(135,63,255,0.15)]"
        >
          <defs>
            {/* Authentic Center & Base Gradient */}
            <linearGradient
              id="amethyst-orig-center"
              x1="512"
              y1="26"
              x2="512"
              y2="998"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#9B55FF" />
              <stop offset="55%" stopColor="#8A44F9" />
              <stop offset="100%" stopColor="#823CF5" />
            </linearGradient>

            {/* Authentic Left Wing Gradient */}
            <linearGradient
              id="amethyst-orig-left"
              x1="150"
              y1="316"
              x2="436"
              y2="846"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#BD68EE" />
              <stop offset="55%" stopColor="#A551F4" />
              <stop offset="100%" stopColor="#8C3BF9" />
            </linearGradient>

            {/* Authentic Right Wing Gradient */}
            <linearGradient
              id="amethyst-orig-right"
              x1="874"
              y1="316"
              x2="588"
              y2="846"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7716BD" />
              <stop offset="55%" stopColor="#6512A9" />
              <stop offset="100%" stopColor="#4A0D87" />
            </linearGradient>

            {/* Cursor-Driven Specular Glass Highlight */}
            <motion.linearGradient
              id="amethyst-sheen"
              x1={sheenX1}
              y1="0%"
              x2={sheenX2}
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.26" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </motion.linearGradient>

            {/* Subtle Top Specular Edge */}
            <linearGradient id="amethyst-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#E9D5FF" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#873FFF" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* PART 3: LEFT WING SHARD (Grows 3rd: 0.24 -> 0.44) */}
          <motion.g
            style={{
              opacity: leftOpacity,
              scale: leftScale,
              x: leftX,
              y: leftY,
              rotate: leftRotate,
              transformOrigin: '436px 846px',
            }}
          >
            <path
              d="M 129 316 L 288 354 L 436 846 L 230 631 L 83 589 Z"
              fill="url(#amethyst-orig-left)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 129 316 L 288 354 L 436 846 L 230 631 L 83 589 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>

          {/* PART 4: RIGHT DEEP-VIOLET WING SHARD (Grows 4th: 0.36 -> 0.56) */}
          <motion.g
            style={{
              opacity: rightOpacity,
              scale: rightScale,
              x: rightX,
              y: rightY,
              rotate: rightRotate,
              transformOrigin: '588px 846px',
            }}
          >
            <path
              d="M 738 354 L 899 316 L 941 589 L 796 631 L 588 846 Z"
              fill="url(#amethyst-orig-right)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 738 354 L 899 316 L 941 589 L 796 631 L 588 846 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>

          {/* PART 2: TALL CENTER OBELISK SHARD (Grows 2nd: 0.10 -> 0.30) */}
          <motion.g
            style={{
              opacity: centerOpacity,
              scaleX: centerScaleX,
              scaleY: centerScaleY,
              y: centerY,
              transformOrigin: '512px 910px',
            }}
          >
            <path
              d="M 512 26 L 734 245 L 538 906 L 489 906 L 292 245 Z"
              fill="url(#amethyst-orig-center)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 512 26 L 734 245 L 538 906 L 489 906 L 292 245 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>

          {/* PART 1: BOTTOM V-CRADLE BASE (Grows 1st: 0.00 -> 0.16) */}
          <motion.g
            style={{
              opacity: baseOpacity,
              scale: baseScale,
              y: baseY,
              transformOrigin: '512px 998px',
            }}
          >
            <path
              d="M 87 667 L 217 666 L 444 902 L 584 902 L 811 666 L 939 666 L 515 998 Z"
              fill="url(#amethyst-orig-center)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 87 667 L 217 666 L 444 902 L 584 902 L 811 666 L 939 666 L 515 998 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>
        </svg>

        {/* Scroll-Growing Floor Shadow */}
        <motion.div
          style={{ scaleX: shadowScaleX, opacity: shadowOpacity }}
          className="pointer-events-none absolute -bottom-4 w-40 h-3.5 rounded-full bg-[#873FFF]/25 blur-xl"
        />
      </motion.div>
    </div>
  );
}
```

---

<a id="src-components-ui-inviewtitle-jsx"></a>
## File 38/52: UI PRIMITIVE: IN-VIEW TITLE
**Path:** `src/components/ui/InViewTitle.jsx`

```jsx
import React, { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { motionTokens } from './motion-tokens';
import { useLanded } from '../SectionTransition';
import { PACE, ENTER_EASE, SCROLL_VIEWPORT } from '../../lib/reveal';
import styles from './in-view-title.module.css';

const subscribeHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

const enter = ENTER_EASE;
const standard = [...motionTokens.ease.standard];
const TRACK_EM = 0.06;

function reveal(instant, visible, delay, settle = 1.6) {
  if (instant) return { duration: 0 };
  if (!visible) return { duration: motionTokens.duration.exit, ease: standard };
  const track = (d, ease = enter) => ({
    duration: d * PACE,
    delay: delay * PACE,
    ease,
  });
  return {
    y: track(settle),
    x: track(settle),
    '--wipe': track(settle, standard),
    filter: track(settle * 0.8),
    opacity: track(settle * 0.6, standard),
  };
}

export function InViewTitle({
  text,
  variant = 'blur',
  as = 'h2',
  lines,
  className = '',
  id,
  once = true,
  duration = 1.6,
  initialInView = false,
}) {
  const ref = useRef(null);
  const landed = useLanded();
  const inView = useInView(ref, SCROLL_VIEWPORT);
  const [passed, setPassed] = useState(initialInView);

  useEffect(() => {
    if (initialInView) {
      setPassed(true);
      return;
    }
    const checkVisibility = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh - 60 && rect.bottom > 60) {
        setPassed(true);
      }
    };
    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkVisibility);
    };
  }, [initialInView]);

  const prefersReduced = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeHydration, clientSnapshot, serverSnapshot);
  const reduced = hydrated && prefersReduced;
  const rawVisible = reduced || (landed && (inView || passed));
  const hasRevealedRef = useRef(false);
  if (rawVisible && once) {
    hasRevealedRef.current = true;
  }
  const visible = once && hasRevealedRef.current ? true : rawVisible;
  const instant = Boolean(reduced);
  const Tag = as;
  const wrapperClass = [styles.wrap, hydrated ? '' : styles.pending, className].filter(Boolean).join(' ');
  const words = text ? text.split(/\s+/).filter(Boolean) : [];
  const step = Math.min(0.09, 0.9 / Math.max(words.length, 1));

  if (variant === 'word') {
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span className={styles.clip} aria-hidden="true">
                <motion.span
                  className={styles.part}
                  initial={false}
                  animate={visible ? { y: '0em', opacity: 1 } : { y: '0.9em', opacity: 0 }}
                  transition={reveal(instant, visible, index * step)}
                >
                  {word}
                </motion.span>
              </span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </Tag>
      </div>
    );
  }

  if (variant === 'line') {
    const titleLines = lines?.length ? lines : (text ? text.split('\n') : []);
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {titleLines.map((line, index) => (
            <span className={styles.lineClip} aria-hidden="true" key={`${line}-${index}`}>
              <motion.span
                className={styles.part}
                initial={false}
                animate={visible ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 }}
                transition={reveal(instant, visible, index * 0.14, duration * 1.05)}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </Tag>
      </div>
    );
  }

  if (variant === 'blur') {
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <motion.span
                className={`${styles.blurWord} ${styles.part}`}
                aria-hidden="true"
                initial={false}
                animate={
                  visible
                    ? { opacity: 1, y: '0em', filter: 'blur(0px)' }
                    : { opacity: 0, y: '0.2em', filter: `blur(${motionTokens.blur.text}px)` }
                }
                transition={reveal(instant, visible, index * step, duration)}
              >
                {word}
              </motion.span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </Tag>
      </div>
    );
  }

  if (variant === 'tracking') {
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {words.map((word, index) => {
            const letters = Array.from(word);
            const center = (letters.length - 1) / 2;
            const delay = index * motionTokens.stagger.char * 2;
            return (
              <Fragment key={`${word}-${index}`}>
                <motion.span
                  className={`${styles.trackWord} ${styles.part}`}
                  aria-hidden="true"
                  initial={false}
                  animate={
                    visible
                      ? { opacity: 1, filter: 'blur(0px)' }
                      : { opacity: 0, filter: `blur(${motionTokens.blur.soft}px)` }
                  }
                  transition={reveal(instant, visible, delay, duration)}
                >
                  {letters.map((letter, letterIndex) => (
                    <motion.span
                      key={letterIndex}
                      className={styles.part}
                      initial={false}
                      animate={{
                        x: visible ? '0em' : `${(center - letterIndex) * TRACK_EM}em`,
                      }}
                      transition={reveal(instant, visible, delay, duration * 1.1)}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.span>
                {index < words.length - 1 ? ' ' : null}
              </Fragment>
            );
          })}
        </Tag>
      </div>
    );
  }

  // variant === "wipe"
  return (
    <div ref={ref} className={wrapperClass}>
      <motion.div
        className={`${styles.wipe} ${styles.part}`}
        initial={false}
        animate={visible ? { '--wipe': '0%', x: '0em' } : { '--wipe': '100%', x: '-0.12em' }}
        transition={reveal(instant, visible, 0, duration)}
      >
        <Tag id={id}>{text}</Tag>
      </motion.div>
    </div>
  );
}

export default InViewTitle;

```

---

<a id="src-components-ui-textanimate-jsx"></a>
## File 39/52: UI PRIMITIVE: TEXT ANIMATE
**Path:** `src/components/ui/TextAnimate.jsx`

```jsx
import { motion } from "motion/react";

const animationVariants = {
  calmInUp: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.02, delayChildren: 0.12 * i },
      }),
    },
    child: {
      hidden: {
        y: "140%",
        opacity: 0,
      },
      visible: {
        y: "0%",
        opacity: 1,
        transition: {
          ease: [0.125, 0.92, 0.69, 0.975],
          duration: 0.85,
        },
      },
    },
  },
  shiftInUp: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.025, delayChildren: 0.1 * i },
      }),
    },
    child: {
      hidden: {
        y: "100%",
        opacity: 0,
      },
      visible: {
        y: "0%",
        opacity: 1,
        transition: {
          ease: [0.22, 1, 0.36, 1],
          duration: 0.75,
        },
      },
    },
  },
  whipInUp: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.02, delayChildren: 0.1 * i },
      }),
    },
    child: {
      hidden: {
        y: "120%",
        opacity: 0,
      },
      visible: {
        y: "0%",
        opacity: 1,
        transition: {
          ease: [0.5, -0.15, 0.25, 1.05],
          duration: 0.7,
        },
      },
    },
  },
  rollIn: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.03, delayChildren: 0.1 * i },
      }),
    },
    child: {
      hidden: {
        opacity: 0,
        y: "0.35em",
      },
      visible: {
        opacity: 1,
        y: "0em",
        transition: {
          duration: 0.6,
          ease: [0.65, 0, 0.75, 1],
        },
      },
    },
  },
  fadeInUp: {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.03, delayChildren: 0.15 },
      },
    },
    child: {
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      },
      hidden: { opacity: 0, y: 16 },
    },
  },
};

export function TextAnimate({
  text,
  type = "calmInUp",
  delay = 0,
  splitBy = "characters",
  as = "span",
  className = "",
  childClassName = "",
  ...props
}) {
  const Tag = motion[as] || motion.span;
  const { container, child } = animationVariants[type] || animationVariants.calmInUp;

  if (splitBy === "words") {
    const words = text.split(" ");
    return (
      <Tag
        variants={container}
        initial="hidden"
        animate="visible"
        custom={delay + 1}
        className={`inline-flex flex-wrap overflow-hidden ${className}`}
        {...props}
      >
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden mr-[0.25em]">
            <motion.span
              variants={child}
              className={`inline-block ${childClassName}`}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    );
  }

  // Split by words first so wrapping doesn't break mid-word, then animate each character
  const words = text.split(" ");

  return (
    <Tag
      variants={container}
      initial="hidden"
      animate="visible"
      custom={delay + 1}
      className={`inline-flex flex-wrap overflow-hidden ${className}`}
      {...props}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-flex whitespace-nowrap overflow-hidden mr-[0.28em]"
        >
          {Array.from(word).map((char, charIndex) => (
            <span key={charIndex} className="inline-block overflow-hidden">
              <motion.span
                variants={child}
                className={`inline-block ${childClassName}`}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export default TextAnimate;

```

---

<a id="src-components-ui-textreveal-jsx"></a>
## File 40/52: UI PRIMITIVE: TEXT REVEAL
**Path:** `src/components/ui/TextReveal.jsx`

```jsx
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanded } from '../SectionTransition';
import { PACE, ENTER_EASE } from '../../lib/reveal';

/**
 * TextReveal with idempotency latch (`hasPlayedRef`).
 * Prevents double-animation bug by locking revealed state permanently
 * once landed or scrolled into view.
 */
export function TextReveal({ text, as = 'h2', delay = 0, className = '', id }) {
  const Tag = motion[as] || motion.h2;
  const landed = useLanded();
  const hasPlayedRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (landed && !hasPlayedRef.current) {
      hasPlayedRef.current = true;
      setIsRevealed(true);
    }
  }, [landed]);

  const words = text ? text.split(/\s+/).filter(Boolean) : [];

  return (
    <Tag id={id} className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, index) => {
        const wordDelay =
          (delay + index * Math.min(0.08, 0.6 / Math.max(words.length, 1))) * PACE;
        return (
          <span key={index} className="inline-block overflow-hidden align-top mr-[0.22em] pb-1">
            <motion.span
              className="inline-block"
              initial={{ y: '108%', opacity: 0, filter: 'blur(12px)' }}
              animate={isRevealed || landed ? { y: '0%', opacity: 1, filter: 'blur(0px)' } : undefined}
              transition={{ duration: 1.15 * PACE, delay: wordDelay, ease: ENTER_EASE }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * CinematicTextReveal
 * Dedicated single-fire intersection observer heading reveal with
 * CSS transform & overlay wipe physics as specified in Fix C.
 */
export function CinematicTextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  staggerMs = 55,
  delayMs = 120,
}) {
  const containerRef = useRef(null);
  const hasPlayedRef = useRef(false); // Prevents the 2x replay bug
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasPlayedRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true; // Latch permanently
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text ? text.split(' ') : [];

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const wordDelay = delayMs + idx * staggerMs;
        return (
          <span key={idx} className="text-reveal-word mr-[0.28em]">
            <span
              className="inline-block"
              style={{
                transform: triggered ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 108%, 0)',
                opacity: triggered ? 1 : 0,
                transition: `transform 1.05s cubic-bezier(0.19, 1, 0.22, 1) ${wordDelay}ms, opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${wordDelay}ms`,
              }}
            >
              {word}
            </span>
            <span
              className="text-reveal-overlay bg-[#873FFF]/15"
              style={{
                transform: triggered ? 'scaleY(0)' : 'scaleY(1)',
                transition: `transform 0.95s cubic-bezier(0.19, 1, 0.22, 1) ${wordDelay + 90}ms`,
              }}
            />
          </span>
        );
      })}
    </Tag>
  );
}

export default TextReveal;

```

---

<a id="src-components-ui-scrolltextreveal-jsx"></a>
## File 41/52: UI PRIMITIVE: SCROLL TEXT REVEAL
**Path:** `src/components/ui/ScrollTextReveal.jsx`

```jsx
'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const color = useTransform(progress, range, ['#9BA2B0', '#121621']);

  return (
    <span className="relative inline-block mr-[0.26em] my-[0.04em] select-none">
      <motion.span style={{ opacity, color }} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}

export default function ScrollTextReveal({
  text,
  className = '',
  offset = ['start 88%', 'end 38%'],
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        const step = 1 / words.length;
        const start = Math.max(0, i * step - step * 0.4);
        const end = Math.min(1, start + step * 1.8);
        return (
          <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}
```

---

<a id="src-components-ui-morphtext-jsx"></a>
## File 42/52: UI PRIMITIVE: MORPH TEXT
**Path:** `src/components/ui/MorphText.jsx`

```jsx
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function MorphText({
  words = ['AUTONOMOUS CODING', 'LOCAL-FIRST PRIVACY', 'MCP CONNECTIVITY', 'DEEP WEB RESEARCH'],
  interval = 2800,
  className,
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, interval)
    return () => clearInterval(timer)
  }, [words.length, interval])

  return (
    <div className={cn('relative inline-flex items-center justify-center overflow-hidden', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="bg-gradient-to-r from-[#873FFF] via-[#B886FF] to-[#D5F278] bg-clip-text text-transparent font-heading font-medium tracking-tight"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export default MorphText

```

---

<a id="src-components-ui-faqaccordion-jsx"></a>
## File 43/52: UI PRIMITIVE: FAQ ACCORDION ITEM
**Path:** `src/components/ui/FaqAccordion.jsx`

```jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { cn } from '../../lib/utils'

export function FaqAccordion({ items = [], className }) {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <div className={cn('w-full flex flex-col gap-3', className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={item.id || idx}
            className={cn(
              'rounded-2xl transition-all duration-200 border',
              isOpen
                ? 'bg-white border-[#873FFF]/30 shadow-[0_8px_30px_-10px_rgba(135,63,255,0.12)]'
                : 'bg-white/60 hover:bg-white border-black/[0.06] hover:border-black/[0.12]'
            )}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between py-5 px-6 text-left cursor-pointer select-none"
              aria-expanded={isOpen}
            >
              <span className="font-heading text-base sm:text-lg font-medium text-[#181F2F] tracking-tight pr-4">
                {item.question}
              </span>
              <span
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0',
                  isOpen
                    ? 'bg-[#873FFF] text-white'
                    : 'bg-black/[0.05] text-[#181F2F] hover:bg-black/[0.1]'
                )}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-[15px] font-body text-neutral-600 leading-relaxed border-t border-black/[0.04]">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default FaqAccordion

```

---

<a id="src-components-ui-horizontaliconicskeleton-jsx"></a>
## File 44/52: UI PRIMITIVE: HORIZONTAL ICONIC SKELETON
**Path:** `src/components/ui/HorizontalIconicSkeleton.jsx`

```jsx
import { motion } from 'framer-motion';
import { Image, Layers, CornerDownRight } from 'lucide-react';

export default function HorizontalIconicSkeleton({
  icon: IconComponent = Image,
  title = 'Product Screenshot Preview',
  subtitle = 'Horizontal iconic skeleton placeholder',
  badge = 'PREVIEW SKELETON',
  aspectRatio = 'aspect-[16/10]',
  className = '',
  children,
}) {
  return (
    <div
      className={`relative w-full ${aspectRatio} rounded-2xl overflow-hidden bg-[#181920] border border-white/[0.12] shadow-[0_8px_24px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.1)] flex flex-col justify-between p-3.5 sm:p-4 select-none group transition-all duration-300 hover:border-white/20 ${className}`}
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
        backgroundSize: '16px 16px',
      }}
    >
      {/* Corner Technical Crosshairs */}
      <span className="absolute top-2 left-2 text-[8px] font-mono text-white/20 pointer-events-none">+</span>
      <span className="absolute top-2 right-2 text-[8px] font-mono text-white/20 pointer-events-none">+</span>
      <span className="absolute bottom-2 left-2 text-[8px] font-mono text-white/20 pointer-events-none">+</span>
      <span className="absolute bottom-2 right-2 text-[8px] font-mono text-white/20 pointer-events-none">+</span>

      {/* Subtle Shimmering Sweep Animation */}
      <motion.div
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 1.2,
        }}
        className="absolute inset-y-0 w-2/3 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent pointer-events-none skew-x-12"
      />

      {/* Top Bar: Skeleton Icon, Title & Badge */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          {/* macOS Style Traffic Dots */}
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2 h-2 rounded-full bg-white/20 border border-white/10" />
            <span className="w-2 h-2 rounded-full bg-white/15 border border-white/10" />
            <span className="w-2 h-2 rounded-full bg-white/15 border border-white/10" />
          </div>

          <div className="w-6 h-6 rounded-lg bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/80 shadow-xs">
            <IconComponent className="w-3.5 h-3.5 text-[#D5F278]" />
          </div>
          <span className="font-heading font-medium text-[11px] sm:text-xs text-white/90 tracking-tight">
            {title}
          </span>
        </div>

        {badge && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[9px] font-mono uppercase tracking-widest text-[#D5F278]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D5F278] animate-pulse" />
            <span>{badge}</span>
          </span>
        )}
      </div>

      {/* Center Custom Content or Default Wireframe Skeleton */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center justify-center w-full">
        {children ? (
          children
        ) : (
          <div className="w-full space-y-2.5 px-2">
            {/* Visual Placeholder Wireframe Bars */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 shadow-inner">
                <Layers className="w-5 h-5 text-white/40" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-3 w-4/5 rounded-md bg-white/15" />
                <div className="h-2 w-3/5 rounded-md bg-white/10" />
                <div className="flex items-center gap-1.5 pt-0.5">
                  <div className="h-1.5 w-6 rounded-full bg-[#D5F278]/50" />
                  <div className="h-1.5 w-6 rounded-full bg-[#1D8CF8]/50" />
                  <div className="h-1.5 w-6 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Subtitle / Instruction Prompt */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/45 pt-2 border-t border-white/[0.06]">
        <div className="flex items-center gap-1.5 truncate">
          <CornerDownRight className="w-3 h-3 text-[#D5F278]/70 shrink-0" />
          <span className="truncate">{subtitle}</span>
        </div>
        <span className="text-[9px] uppercase tracking-wider text-[#D5F278]/60 bg-[#D5F278]/10 px-1.5 py-0.5 rounded border border-[#D5F278]/20 shrink-0 ml-2">
          RESERVED SLOT
        </span>
      </div>
    </div>
  );
}


```

---

<a id="src-components-ui-motion-tokens-js"></a>
## File 45/52: TOKENS: MOTION CURVES & TIMING
**Path:** `src/components/ui/motion-tokens.js`

```javascript
/** Motion presets shared by Arc components */
export const motionTokens = {
  duration: { instant: 0.12, fast: 0.16, exit: 0.18, standard: 0.24, considered: 0.48 },
  ease: {
    enter: [0.16, 1, 0.3, 1],
    exit: [0.7, 0, 0.84, 0],
    standard: [0.22, 1, 0.36, 1],
    inOut: [0.65, 0, 0.35, 1],
  },
  spring: {
    responsive: { type: 'spring', stiffness: 520, damping: 38 },
    gentle: { type: 'spring', stiffness: 340, damping: 34 },
    snappy: { type: 'spring', visualDuration: 0.26, bounce: 0.12 },
    smooth: { type: 'spring', visualDuration: 0.4, bounce: 0 },
    morph: { type: 'spring', visualDuration: 0.42, bounce: 0.16 },
  },
  stagger: { char: 0.016, word: 0.04, line: 0.08, item: 0.035 },
  blur: { subtle: 2, soft: 4, text: 8 },
};

```

---

<a id="src-lib-utils-js"></a>
## File 46/52: LIBRARY: UTILS & CLSX MERGE
**Path:** `src/lib/utils.js`

```javascript
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

```

---

<a id="src-lib-reveal-js"></a>
## File 47/52: LIBRARY: REVEAL & VIEWPORT CONFIG
**Path:** `src/lib/reveal.js`

```javascript
// src/lib/reveal.js
//
// One knob for how slowly the page's ENTRANCE reveals play.
// 1 = exactly as authored, 1.25 = slower, calmer, and fully visible as you scroll.
// Hovers, taps, springs, the carousel and the drawer are deliberately NOT
// scaled: slowing direct responses to a person's input makes the UI feel laggy.
export const PACE = 1.25;

// Same curve as motionTokens.ease.enter
export const ENTER_EASE = [0.16, 1, 0.3, 1];

// enter(0.8, 0.1) → { duration: 1.0, delay: 0.125, ease: ENTER_EASE }
export const enter = (duration, delay = 0) => ({
  duration: duration * PACE,
  delay: delay * PACE,
  ease: ENTER_EASE,
});

// Stagger helper for lists / cards: enterAt(idx, 0.1) → idx * 0.1 * PACE
export const enterAt = (index, step) => index * step * PACE;

// Standard viewport config for scroll triggers so animations don't fire offscreen
export const SCROLL_VIEWPORT = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -75px 0px',
};

```

---

<a id="src-components-sections-overviewsection-jsx"></a>
## File 48/52: SECTION: OVERVIEW SECTION (FULL VIEW)
**Path:** `src/components/sections/OverviewSection.jsx`

```jsx
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Calendar,
  Folder,
  CheckSquare,
  Sparkles,
  ArrowRight,
  Mail,
  Check,
} from 'lucide-react';
import OverviewCrystal from '../ui/OverviewCrystal';

// Chapter content matching the visual screenshot 1:1
const CHAPTERS = [
  {
    id: 'chapter-01',
    number: '01',
    eyebrow: 'LOCAL INTELLIGENCE',
    title: 'Your data, your machine.',
    description:
      'Keep your files, notes and context private. Amethyst runs locally, giving you full control of your data and compute.',
  },
  {
    id: 'chapter-02',
    number: '02',
    eyebrow: 'CONNECTED TOOLS',
    title: 'One runtime. Many capabilities.',
    description:
      'Models, tools, apps and your personal workflow — all working together in one place.',
  },
  {
    id: 'chapter-03',
    number: '03',
    eyebrow: 'AUTONOMOUS WORKFLOWS',
    title: 'Intelligence that acts.',
    description:
      'Give Amethyst a goal, and it handles the rest — searches, plans, executes and keeps you updated.',
  },
  {
    id: 'chapter-04',
    number: '04',
    eyebrow: 'YOUR ENVIRONMENT',
    title: 'Your workflow. Connected.',
    description:
      'Sync your calendar, email, tasks and devices. Everything you need, right where you work.',
  },
];

// Clean SVGs for Chapter 02 connected tools
function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function OpenAIIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.064l-4.84 2.796a4.499 4.499 0 0 1-6.14-1.653zm-1.04-9.61a4.477 4.477 0 0 1 2.34-1.974v5.677a.78.78 0 0 0 .392.68l5.823 3.363-2.02 1.168a.075.075 0 0 1-.071 0l-4.83-2.791A4.504 4.504 0 0 1 2.56 8.694zm15.9-1.92l-4.78-2.76a.788.788 0 0 0-.78 0L7.056 7.377V5.045a.08.08 0 0 1 .033-.064l4.84-2.796a4.499 4.499 0 0 1 6.53 4.589zm2.98 4.105a4.477 4.477 0 0 1-.536 3.014l-.142-.085-4.783-2.759a.771.771 0 0 0-.78 0l-5.843 3.369V12.12a.08.08 0 0 1 .033-.064l4.84-2.796a4.499 4.499 0 0 1 6.14 1.653zm-8.877 1.046l2.323-1.341 2.323 1.341v2.683l-2.323 1.341-2.323-1.341z" />
    </svg>
  );
}

function GoogleDriveIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fill="#4285F4" d="M14.5 14L8.5 3.5h7L21.5 14h-7z" />
      <path fill="#0F9D58" d="M8.5 3.5L2.5 14l3.5 6 6-10.5-3.5-6z" />
      <path fill="#FFBA00" d="M21.5 14l-3.5 6H6l3.5-6h12z" />
    </svg>
  );
}

function NotionIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l11.458-.84c1.12-.093 1.306-.56 1.026-1.026L18.452 1.36c-.467-.654-1.213-.887-2.333-.794L3.899 1.454c-.933.093-1.213.653-.84 1.213l1.4 1.541zm1.213 3.64v13.627c0 1.027.653 1.587 1.867 1.494l12.48-.934c1.027-.093 1.4-1.027 1.4-1.867V6.448c0-.84-.467-1.307-1.4-1.214l-12.48.934c-1.12.093-1.867.747-1.867 1.68zm11.2 1.493c.093.467 0 .934-.467.98l-.7.094v8.306c-.653.374-1.306.56-1.866.56-.934 0-1.214-.28-1.867-1.12l-3.36-5.133v4.946l1.12.28c.093.467-.187.934-.654.98l-2.426.187c-.094-.467 0-.934.466-.98l.747-.14V9.808l-1.027-.14c-.093-.467.187-.934.653-.98l2.614-.187 3.64 5.32V9.108l-.84-.14c-.093-.467.187-.934.653-.98l2.334-.187.04.56z" />
    </svg>
  );
}

function GmailIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M2 5v14h4V10.2L12 15l6-4.8V19h4V5l-10 8L2 5z" />
      <path fill="#EA4335" d="M12 13.5L22 5.5V5H2v.5l10 8z" />
    </svg>
  );
}

export default function OverviewSection() {
  const [activeChapter, setActiveChapter] = useState(1); // Default to Chapter 02 matching screenshot
  const sectionRef = useRef(null);
  const isClickScrolling = useRef(false);

  // Scroll listener to update active chapter smoothly when scrolling through pinned distance
  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const inView = rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5;
      if (inView) {
        document.body.classList.add('in-overview-stage');
      } else {
        document.body.classList.remove('in-overview-stage');
      }

      if (isClickScrolling.current) return;
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolledIntoSection = -rect.top;
      if (scrolledIntoSection < 0) {
        setActiveChapter(0);
        return;
      }
      if (scrolledIntoSection > totalScrollable) {
        setActiveChapter(3);
        return;
      }

      const progress = scrolledIntoSection / totalScrollable;
      const nextIndex = Math.min(3, Math.max(0, Math.floor(progress * 4)));
      setActiveChapter(nextIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.classList.remove('in-overview-stage');
    };
  }, []);

  const handleChapterClick = useCallback((index) => {
    isClickScrolling.current = true;
    setActiveChapter(index);

    const el = sectionRef.current;
    if (el) {
      const totalScrollable = el.offsetHeight - window.innerHeight;
      const targetScroll = el.offsetTop + (index + 0.35) * (totalScrollable / 4);
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    }

    setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  }, []);

  const handleRowHover = useCallback((index) => {
    if (!isClickScrolling.current) {
      setActiveChapter(index);
    }
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative w-full bg-white text-[#181F2F] selection:bg-[#873FFF] selection:text-white border-t border-neutral-100"
    >
      {/* Scroll track container: 260vh on desktop for fluid scroll progression */}
      <div className="relative w-full lg:h-[260vh]">
        {/* Sticky viewport stage: covers 100% of viewport height & width on desktop */}
        <div className="lg:sticky lg:top-0 lg:h-screen lg:max-h-screen w-full flex flex-col justify-between overflow-hidden px-6 sm:px-10 lg:px-12 xl:px-16 2xl:px-20 py-6 lg:py-8">
          <div className="w-full max-w-[1920px] mx-auto h-full flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-10 xl:gap-14 relative">
            {/* =================================================================
                LEFT COLUMN: 1:1 SCREENSHOT VISUAL COLUMN (~40% width)
               ================================================================= */}
            <div className="w-full lg:w-[41%] xl:w-[39%] 2xl:w-[37%] flex flex-col justify-between h-full select-none shrink-0 pr-2 lg:pr-6 xl:pr-8">
              {/* Top: Logo & Chapter Badge & Stacked Headline */}
              <div>
                {/* Amethyst Logo with subtle hover micro-scale */}
                <div className="flex items-center gap-3 group cursor-pointer">
                  <img
                    src="/logo.svg"
                    alt="Amethyst"
                    className="w-6 h-6 xl:w-7 xl:h-7 object-contain group-hover:rotate-12 transition-transform duration-300"
                  />
                  <span className="font-heading font-bold text-lg xl:text-xl text-[#181F2F] tracking-tight lowercase">
                    amethyst
                  </span>
                </div>

                {/* Chapter Counter Badge: e.g. 02 — 04 */}
                <div className="font-mono text-sm xl:text-base tracking-widest uppercase mt-6 xl:mt-8 mb-2 xl:mb-3 flex items-center gap-2 font-bold">
                  <span className="text-[#7C3AED] transition-colors duration-300">
                    0{activeChapter + 1}
                  </span>
                  <span className="text-neutral-400 font-semibold">— 04</span>
                </div>

                {/* Large Stacked Display Headline Matching Screenshot */}
                <h2 className="font-heading font-normal text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4.4rem] 2xl:text-[5.2rem] leading-[1.0] tracking-[-0.035em] uppercase">
                  <span className="block text-neutral-400 font-medium">
                    ONE RUNTIME.
                  </span>
                  <span className="block text-[#111827] font-extrabold">
                    MANY
                  </span>
                  <span className="block text-[#7C3AED] font-extrabold">
                    CAPABILITIES.
                  </span>
                </h2>

                {/* Subtext */}
                <p className="font-body text-sm sm:text-base xl:text-lg 2xl:text-xl text-neutral-600 leading-relaxed max-w-md xl:max-w-lg mt-4 xl:mt-5 font-normal">
                  From files to tools, models to workflows — everything runs together, locally.
                </p>
              </div>

              {/* Center/Lower: Massive 3D Faceted Amethyst Crystal Cluster */}
              <div className="flex-1 w-full flex items-center justify-center my-auto py-1 xl:py-2">
                <OverviewCrystal
                  activeChapter={activeChapter}
                  className="w-full max-w-[420px] xl:max-w-[500px] 2xl:max-w-[580px]"
                />
              </div>

              {/* Bottom: Scroll to Explore Indicator with Continuous Soft Pulse */}
              <div className="pt-2">
                <div className="flex flex-col items-start gap-1 font-mono text-xs xl:text-sm tracking-widest uppercase text-neutral-400 font-semibold">
                  <span>SCROLL TO EXPLORE</span>
                  <motion.span
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-[#7C3AED] text-lg leading-none font-bold inline-block"
                  >
                    ↓
                  </motion.span>
                </div>
              </div>
            </div>

            {/* =================================================================
                RIGHT COLUMN: ALL 4 CHAPTER ROWS SPREAD EVENLY (~60% width)
               ================================================================= */}
            <div className="w-full lg:w-[59%] xl:w-[61%] 2xl:w-[63%] flex flex-col justify-between h-full pt-1 pb-1 relative pr-6 lg:pr-10 xl:pr-14">
              <div className="flex flex-col justify-between h-full gap-2 xl:gap-3 2xl:gap-4">
                {/* -----------------------------------------------------------
                    CHAPTER 01: LOCAL INTELLIGENCE
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-01"
                  onClick={() => handleChapterClick(0)}
                  onMouseEnter={() => handleRowHover(0)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 0 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 0
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      01
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 0 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      LOCAL INTELLIGENCE
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      Your data, your machine.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Keep your files, notes and context private. Amethyst runs locally, giving you full control of your data and compute.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Layered Window with Live Radar & Floating Motion */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="w-full max-w-[320px] xl:max-w-[380px] 2xl:max-w-[420px] relative animate-soft-float">
                      {/* Background Offset Window Shadow Effect */}
                      <div className="absolute -top-2 -left-2 inset-0 rounded-2xl bg-neutral-100/80 border border-neutral-200/60 pointer-events-none" />

                      {/* Main Window */}
                      <div className="relative rounded-2xl bg-white border border-neutral-200/90 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.02)] p-4 xl:p-5 text-sm font-body">
                        {/* Top Window Bar */}
                        <div className="flex items-center justify-between pb-2.5 xl:pb-3 mb-2.5 xl:mb-3 border-b border-neutral-100">
                          <span className="font-mono text-xs xl:text-sm text-neutral-400 font-bold">
                            &lt;/&gt;
                          </span>
                          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-xs font-mono text-emerald-600 font-semibold">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            <span>Local</span>
                          </div>
                        </div>

                        {/* File Items */}
                        <div className="space-y-2 text-neutral-700 text-xs xl:text-sm font-medium">
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <Folder className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Files</span>
                          </div>
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <FileText className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Notes</span>
                          </div>
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <CheckSquare className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Tasks</span>
                          </div>
                          <div className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-purple-50/60 hover:translate-x-1 transition-all duration-200">
                            <Calendar className="w-4 h-4 xl:w-5 xl:h-5 text-neutral-400 group-hover:text-purple-600" />
                            <span>Calendar</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------
                    CHAPTER 02: CONNECTED TOOLS
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-02"
                  onClick={() => handleChapterClick(1)}
                  onMouseEnter={() => handleRowHover(1)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 1 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 1
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      02
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 1 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      CONNECTED TOOLS
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      One runtime. Many capabilities.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Models, tools, apps and your personal workflow — all working together in one place.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Radial Node Cluster with Animated Dataflow Dash */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="relative w-full max-w-[340px] xl:max-w-[420px] 2xl:max-w-[460px] h-48 xl:h-56 2xl:h-64 flex items-center justify-center">
                      {/* Animated SVG Connector Lines with live dataflow */}
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none text-purple-300/80"
                        viewBox="0 0 256 180"
                        preserveAspectRatio="none"
                      >
                        <line x1="128" y1="90" x2="128" y2="20" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="208" y2="30" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="224" y2="90" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="208" y2="150" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="128" y2="160" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="48" y2="140" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                        <line x1="128" y1="90" x2="44" y2="40" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" className="animate-flow-dash" />
                      </svg>

                      {/* Center Amethyst Core Card with Breathing Glowing Halo */}
                      <div className="relative z-10 w-14 h-14 xl:w-16 xl:h-16 2xl:w-18 2xl:h-18 rounded-2xl bg-white border border-purple-100 flex items-center justify-center p-3 animate-pulse-glow cursor-pointer">
                        <img
                          src="/logo.svg"
                          alt="Amethyst Core"
                          className="w-full h-full object-contain filter drop-shadow-sm"
                        />
                      </div>

                      {/* Radial App 1: Top (GitHub) */}
                      <div
                        className="absolute top-1 left-1/2 -translate-x-1/2 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-neutral-800 hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '0s' }}
                      >
                        <GitHubIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 2: Top Right (Google Drive) */}
                      <div
                        className="absolute top-3 right-6 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '0.4s' }}
                      >
                        <GoogleDriveIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 3: Right (Excel / Sheets) */}
                      <div
                        className="absolute top-1/2 right-0 -translate-y-1/2 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-emerald-600 font-bold text-xs hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '0.8s' }}
                      >
                        <span className="p-1 rounded bg-emerald-50 border border-emerald-200 text-[10px] xl:text-xs font-mono leading-none">
                          X
                        </span>
                      </div>

                      {/* Radial App 4: Bottom Right (Calendar) */}
                      <div
                        className="absolute bottom-3 right-7 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-sky-600 font-bold text-xs hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '1.2s' }}
                      >
                        <span className="p-1 rounded bg-sky-50 border border-sky-200 text-[10px] xl:text-xs font-mono leading-none">
                          31
                        </span>
                      </div>

                      {/* Radial App 5: Bottom (Gmail) */}
                      <div
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '1.6s' }}
                      >
                        <GmailIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 6: Left (Notion) */}
                      <div
                        className="absolute bottom-3 left-7 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-neutral-900 hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '2.0s' }}
                      >
                        <NotionIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>

                      {/* Radial App 7: Top Left (ChatGPT) */}
                      <div
                        className="absolute top-3 left-6 w-9 h-9 xl:w-11 xl:h-11 rounded-xl bg-white shadow-md border border-neutral-100 flex items-center justify-center text-emerald-700 hover:scale-125 transition-transform duration-200"
                        style={{ animation: 'softFloat 4s ease-in-out infinite', animationDelay: '2.4s' }}
                      >
                        <OpenAIIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------
                    CHAPTER 03: AUTONOMOUS WORKFLOWS
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-03"
                  onClick={() => handleChapterClick(2)}
                  onMouseEnter={() => handleRowHover(2)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 2 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 2
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      03
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 2 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      AUTONOMOUS WORKFLOWS
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      Intelligence that acts.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Give Amethyst a goal, and it handles the rest — searches, plans, executes and keeps you updated.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Sparkle + Checklist + Output Doc */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="flex items-center gap-3.5 xl:gap-5 relative">
                      {/* Floating Sparkle Card with Rotating Shimmer */}
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.08, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -top-4 -left-4 w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-purple-100/90 border border-purple-200 flex items-center justify-center text-[#7C3AED] shadow-sm z-10"
                      >
                        <Sparkles className="w-4 h-4 xl:w-5 xl:h-5 fill-current" />
                      </motion.div>

                      {/* Step Card */}
                      <div className="rounded-2xl bg-white border border-neutral-100 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08),0_3px_10px_rgba(0,0,0,0.02)] p-3.5 xl:p-4 space-y-2 text-xs xl:text-sm">
                        {['Search the web', 'Read & analyse', 'Create summary', 'Update task'].map((step, sIdx) => (
                          <div key={step} className="flex items-center gap-2.5 text-neutral-700">
                            <div className="w-4 h-4 xl:w-5 xl:h-5 rounded-full bg-purple-100 text-[#7C3AED] flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 xl:w-3 xl:h-3 stroke-[3]" />
                            </div>
                            <span className="font-medium text-xs xl:text-sm">{step}</span>
                          </div>
                        ))}
                      </div>

                      {/* Gliding Animated Arrow */}
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-neutral-300 group-hover:text-purple-500 transition-colors"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>

                      {/* Output Document Card */}
                      <div className="w-20 xl:w-24 2xl:w-28 h-24 xl:h-28 2xl:h-32 rounded-xl bg-white border border-neutral-100 shadow-md p-3 flex flex-col justify-between group-hover:scale-105 transition-transform duration-300">
                        <div className="space-y-2">
                          <div className="w-9 xl:w-11 h-2 rounded-full bg-purple-400" />
                          <div className="w-14 xl:w-18 h-1.5 rounded-full bg-neutral-200" />
                          <div className="w-12 xl:w-15 h-1.5 rounded-full bg-neutral-200" />
                          <div className="w-15 xl:w-19 h-1.5 rounded-full bg-neutral-200" />
                        </div>
                        <div className="w-10 xl:w-12 h-2 rounded-full bg-purple-200" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------
                    CHAPTER 04: YOUR ENVIRONMENT
                   ----------------------------------------------------------- */}
                <div
                  id="chapter-04"
                  onClick={() => handleChapterClick(3)}
                  onMouseEnter={() => handleRowHover(3)}
                  className={`group w-full grid grid-cols-12 gap-3 lg:gap-4 xl:gap-6 items-center py-2.5 xl:py-3.5 px-3 xl:px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeChapter === 3 ? 'opacity-100' : 'opacity-35 hover:opacity-85'
                  }`}
                >
                  {/* Number */}
                  <div className="col-span-2">
                    <span
                      className={`font-heading text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] 2xl:text-[8rem] tracking-tight transition-all duration-300 block leading-none ${
                        activeChapter === 3
                          ? 'text-[#7C3AED] font-normal scale-105'
                          : 'text-neutral-300 font-extralight group-hover:text-neutral-400'
                      }`}
                    >
                      04
                    </span>
                  </div>

                  {/* Middle Text */}
                  <div className="col-span-5 pr-2">
                    <span
                      className={`font-mono text-xs xl:text-sm uppercase tracking-wider font-bold block mb-1 transition-colors duration-200 ${
                        activeChapter === 3 ? 'text-[#7C3AED]' : 'text-neutral-400'
                      }`}
                    >
                      YOUR ENVIRONMENT
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl xl:text-[1.85rem] 2xl:text-[2.2rem] text-[#181F2F] tracking-tight leading-snug">
                      Your workflow. Connected.
                    </h3>
                    <p className="font-body text-neutral-500 text-xs sm:text-sm xl:text-base 2xl:text-[17px] leading-relaxed mt-2 max-w-sm xl:max-w-md 2xl:max-w-lg">
                      Sync your calendar, email, tasks and devices. Everything you need, right where you work.
                    </p>
                    <a
                      href="#how-it-works"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm xl:text-base font-semibold text-[#181F2F] group-hover:text-[#7C3AED] transition-colors mt-2.5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Right Illustration: Phone + Laptop + Synced Floating Badges */}
                  <div className="col-span-5 relative flex items-center justify-center py-1">
                    <div className="flex items-center gap-3 xl:gap-4 relative animate-soft-float">
                      {/* Smartphone Mockup */}
                      <div className="w-12 xl:w-14 2xl:w-16 h-24 xl:h-28 2xl:h-32 rounded-2xl bg-white border-2 border-neutral-200 shadow-md p-1.5 flex flex-col justify-between hover:scale-105 transition-transform duration-200">
                        <div className="w-3.5 h-0.5 rounded-full bg-neutral-300 mx-auto" />
                        <div className="w-4 h-4 rounded-full bg-purple-50 mx-auto flex items-center justify-center">
                          <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
                        </div>
                        <div className="w-4 h-0.5 rounded-full bg-neutral-200 mx-auto" />
                      </div>

                      {/* Laptop Mockup */}
                      <div className="flex flex-col items-center">
                        <div className="w-38 xl:w-46 2xl:w-54 h-22 xl:h-26 2xl:h-30 rounded-t-2xl bg-white border-2 border-neutral-200 shadow-lg flex items-center justify-center p-2 group-hover:border-purple-200 transition-colors">
                          <img
                            src="/logo.svg"
                            alt="Amethyst Laptop"
                            className="w-8 h-8 xl:w-10 xl:h-10 object-contain drop-shadow-sm animate-pulse"
                          />
                        </div>
                        <div className="w-46 xl:w-56 2xl:w-64 h-2 rounded-b-md bg-neutral-200 border-t border-neutral-300 shadow-xs" />
                      </div>

                      {/* Dotted Connector + Synced Vertical Pill Icons with Live Indicator */}
                      <div className="flex flex-col items-center gap-2 pl-2 border-l-2 border-dashed border-purple-200 animate-flow-dash">
                        <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-lg bg-white shadow-xs border border-neutral-100 flex items-center justify-center text-purple-600 hover:scale-110 transition-transform">
                          <Calendar className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                        </div>
                        <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-lg bg-white shadow-xs border border-neutral-100 flex items-center justify-center text-purple-600 hover:scale-110 transition-transform">
                          <Mail className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                        </div>
                        <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-lg bg-white shadow-xs border border-neutral-100 flex items-center justify-center text-purple-600 hover:scale-110 transition-transform">
                          <CheckSquare className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ===============================================================
                  FAR RIGHT RAIL: 01, 02 (with animated purple bar), 03, 04
                 =============================================================== */}
              <div className="hidden lg:flex absolute right-0 xl:right-2 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20 font-mono text-xs xl:text-sm text-neutral-400 select-none">
                {CHAPTERS.map((ch, idx) => {
                  const isActive = activeChapter === idx;

                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleChapterClick(idx)}
                      className="flex items-center gap-2.5 group cursor-pointer"
                      aria-label={`Jump to chapter ${ch.number}`}
                    >
                      <span
                        className={`transition-colors duration-200 font-mono text-xs xl:text-sm ${
                          isActive
                            ? 'text-[#7C3AED] font-bold scale-110'
                            : 'group-hover:text-neutral-700'
                        }`}
                      >
                        {ch.number}
                      </span>

                      {/* Smooth Animated Indicator Bar */}
                      <div className="w-1 h-7 flex items-center justify-center">
                        {isActive ? (
                          <motion.div
                            layoutId="overview-rail-indicator"
                            className="w-[2.5px] h-6 bg-[#7C3AED] rounded-full shadow-[0_0_8px_rgba(124,58,237,0.4)]"
                            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          />
                        ) : (
                          <div className="w-[1.5px] h-2 bg-neutral-200 rounded-full group-hover:bg-neutral-300 transition-colors" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

```

---

<a id="src-components-agentworkspacesection-jsx"></a>
## File 49/52: COMPONENT: AGENT WORKSPACE (RICH HUD)
**Path:** `src/components/AgentWorkspaceSection.jsx`

```jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  ChevronDown,
  Terminal,
  Search,
  Database,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Workflow,
  ArrowRight,
  Maximize2,
  Volume2,
  VolumeX,
  Layers,
} from 'lucide-react';
import OrganicButton from './ui/OrganicButton';
import { InViewTitle } from './ui/InViewTitle';

// =========================================================================
// SCENARIO DEFINITIONS FOR TIER 1: AGENT THOUGHT ENGINE
// =========================================================================
export const REASONING_SCENARIOS = [
  {
    id: 'market-audit',
    label: 'Market Audit',
    badge: 'Competitive Intelligence',
    description: 'Autonomous multi-source research with conflict resolution',
    steps: [
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Formulating research hypothesis',
        content: 'User requested competitive analysis of enterprise AI agents. Mapping 14 industry benchmarks & query vectors...',
        tool: 'PlanningEngine',
        input: { target: 'enterprise_ai_agents', depth: 3, strategy: 'breadth_first' },
        output: { vectors_initialized: 14, time_budget: '1500ms' },
      },
      {
        type: 'action',
        label: 'ACTION',
        title: 'Browsing industry sources in headless browser',
        content: 'Scraping SEC 10-K filings, technical documentation, and pricing pages in sandboxed Chromium instance.',
        tool: 'BrowserSandbox',
        input: { url_count: 14, isolate_cookies: true, user_agent: 'AmethystAgent/1.0' },
        output: { pages_indexed: 14, extracted_tables: 8, parse_latency: '142ms' },
      },
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Reconciling conflicting financial estimates',
        content: 'Conflicting revenue numbers identified between marketing blogs and audited filings. Cross-referencing GAAP reports...',
        tool: 'ConflictResolver',
        input: { discrepancies: 2, authority_source: 'sec_10k_filing' },
        output: { confidence: 0.994, corrected_entries: 2 },
      },
      {
        type: 'verified',
        label: 'VERIFIED',
        title: 'Compiling deterministic report',
        content: 'Compiled verified findings matrix into executive briefing with exact citation hashes and zero hallucinations.',
        tool: 'ReportCompiler',
        input: { output_format: 'markdown_table', citations_verified: true },
        output: { status: 'COMPLETE', sha256: 'e89a3f2b...', confidence_score: '99.4%' },
      },
    ],
  },
  {
    id: 'code-refactor',
    label: 'Code Refactor',
    badge: 'Autonomous Systems',
    description: 'AST analysis, patch generation, and Docker sandbox test execution',
    steps: [
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Profiling thread contention bottleneck',
        content: 'Parsing AST of distributed worker pipeline. Mutex lock contention identified at high task concurrency...',
        tool: 'ASTProfiler',
        input: { file: 'worker_pool.rs', target_symbol: 'TaskQueue::dispatch' },
        output: { lock_contention_pct: '34.2%', recommended_fix: 'lock_free_crossbeam' },
      },
      {
        type: 'action',
        label: 'ACTION',
        title: 'Generating patch & swapping queue architecture',
        content: 'Applying atomic ring-buffer queue rewrite. Preserving public trait definitions for all downstream consumers.',
        tool: 'CodePatchEngine',
        input: { diff_lines: 48, safety_check: 'rustc_borrow_checker' },
        output: { patch_valid: true, memory_diff: '-24MB' },
      },
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Running regression test matrix',
        content: 'Triggering isolated Docker sandbox container. Executing 32 stress tests and fuzz test harnesses...',
        tool: 'DockerSandbox',
        input: { container: 'amethyst-test-env:latest', concurrency: 16 },
        output: { tests_run: 32, passed: 32, duration: '820ms' },
      },
      {
        type: 'verified',
        label: 'VERIFIED',
        title: 'Clean build & regression-free commit',
        content: '32/32 tests passed with 3.8x throughput increase. Verified zero memory leaks under 10,000 simulated jobs.',
        tool: 'GitCommitTool',
        input: { branch: 'perf/lock-free-queue', signed_gpa_key: true },
        output: { commit_hash: '9f2c1b8', status: 'READY_TO_MERGE' },
      },
    ],
  },
  {
    id: 'memory-recall',
    label: 'Private Memory',
    badge: 'Episodic Enclave',
    description: 'Local vector search and zero-cloud context synthesis',
    steps: [
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Querying local episodic memory graph',
        content: 'Searching encrypted SQLite vector table for prior team agreements on deployment cadences and auth policies...',
        tool: 'VectorSearchLocal',
        input: { embedding_model: 'bge-micro-local', similarity_cutoff: 0.88 },
        output: { matched_episodes: 4, memory_vault_encrypted: true },
      },
      {
        type: 'action',
        label: 'ACTION',
        title: 'Decrypting Secure Enclave vault keys',
        content: 'Requesting hardware cryptographic token to decrypt local conversation transcripts without cloud roundtrips.',
        tool: 'HardwareEnclave',
        input: { cipher: 'AES-256-GCM', key_origin: 'Apple_Secure_Enclave' },
        output: { auth_token_verified: true, telemetry_blocked: '0_KB' },
      },
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Synthesizing context with current workspace',
        content: 'Connecting conversation history from 3 weeks ago with current PR diff to generate tailored next steps...',
        tool: 'ContextSynthesizer',
        input: { active_buffer_tokens: 3420, relevant_context_tokens: 1100 },
        output: { coherence_score: 0.98, deduplicated: true },
      },
      {
        type: 'verified',
        label: 'VERIFIED',
        title: 'Ready for action without cloud exposure',
        content: 'Workspace context loaded into private memory. 100% of memory lookups executed within silicon boundary.',
        tool: 'MemoryOrchestrator',
        input: { air_gapped: true },
        output: { status: 'PRIVATE_CONTEXT_ACTIVE' },
      },
    ],
  },
];

// =========================================================================
// TIER 1: AGENT THOUGHT ENGINE
// =========================================================================
export function AgentThoughtEngine() {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [expandedStep, setExpandedStep] = useState(null);

  const scenario = REASONING_SCENARIOS[activeScenarioIdx];

  // Auto-step timer when isPlaying is true
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % scenario.steps.length);
    }, 3600);

    return () => clearInterval(timer);
  }, [isPlaying, scenario.steps.length]);

  const handleSelectScenario = (idx) => {
    setActiveScenarioIdx(idx);
    setCurrentStep(0);
    setExpandedStep(null);
  };

  const handleStepPrev = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => (prev > 0 ? prev - 1 : scenario.steps.length - 1));
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => (prev + 1) % scenario.steps.length);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(true);
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left Column: Editorial Narrative & Scenario Switcher */}
      <div className="lg:col-span-5 flex flex-col justify-center">
        {/* Micro Badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#873FFF] bg-[#873FFF]/10 px-3 py-1 rounded-full border border-[#873FFF]/20 font-semibold inline-flex items-center gap-1.5">
            <Brain className="w-3.5 h-3.5" />
            <span>Autonomous Execution</span>
          </span>
        </div>

        {/* Display Heading */}
        <InViewTitle
          text="It reasons before it acts."
          variant="word"
          as="h2"
          className="font-heading font-medium text-3xl sm:text-4xl md:text-[46px] text-[#181F2F] tracking-[-0.035em] leading-[1.08]"
        />

        {/* Narrative Paragraph */}
        <p className="font-body text-sm sm:text-base text-[#181F2F]/80 leading-relaxed mt-4 sm:mt-5 max-w-lg">
          Your agent plans each step, cross-checks sources when data conflicts, and only moves forward once it's confident. Think chain-of-thought, but with real tools, private memory, and verifiable outputs.
        </p>

        {/* Interactive Scenario Selector Pills */}
        <div className="mt-8 flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            Interactive Scenarios
          </span>
          <div className="flex flex-wrap gap-2">
            {REASONING_SCENARIOS.map((sc, idx) => {
              const isSelected = activeScenarioIdx === idx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(idx)}
                  className={`px-3 py-1.5 rounded-xl font-heading text-xs font-semibold tracking-tight transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#181F2F] text-white shadow-sm'
                      : 'bg-white hover:bg-neutral-100 text-[#181F2F] border border-black/[0.08]'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#D5F278]' : 'bg-neutral-300'}`} />
                  <span>{sc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrubber / Playback Control Bar */}
        <div className="mt-6 pt-5 border-t border-black/[0.06] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={handleStepPrev}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous Step"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleStepNext}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next Step"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Restart Scenario"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Step Progress Dots */}
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-400">
            <span>Step {currentStep + 1} of {scenario.steps.length}</span>
            <div className="flex items-center gap-1 ml-1">
              {scenario.steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStep(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentStep === i ? 'w-4 bg-[#873FFF]' : 'w-1.5 bg-neutral-200 hover:bg-neutral-400'
                  }`}
                  aria-label={`Jump to step ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Live Thought Process Interactive Card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-7"
      >
        <div className="bg-white rounded-[20px] p-5 sm:p-7 border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.06)] relative overflow-hidden">
          {/* Card Top Title Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#873FFF]/10 text-[#873FFF] flex items-center justify-center">
                <Workflow className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-heading font-semibold text-xs sm:text-sm text-[#181F2F] block">
                  Agent Thought Process
                </span>
                <span className="font-mono text-[9px] sm:text-[10px] text-neutral-400 block -mt-0.5">
                  {scenario.badge}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200/60 font-mono text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Tool Trace</span>
            </div>
          </div>

          {/* Step Sequence List */}
          <div className="flex flex-col gap-3">
            {scenario.steps.map((step, idx) => {
              const isCurrent = currentStep === idx;
              const isPassed = currentStep > idx;
              const isExpanded = expandedStep === idx;

              // Color mappings
              let badgeColor = 'bg-amber-100 text-amber-800 border-amber-200';
              let cardBorder = 'border-amber-200/60 bg-amber-50/20';
              if (step.type === 'action') {
                badgeColor = 'bg-blue-100 text-blue-800 border-blue-200';
                cardBorder = 'border-blue-200/60 bg-blue-50/20';
              } else if (step.type === 'verified') {
                badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-200';
                cardBorder = 'border-emerald-200/60 bg-emerald-50/20';
              }

              return (
                <motion.div
                  key={`${scenario.id}-${idx}`}
                  layout
                  transition={{ duration: 0.25 }}
                  onClick={() => setExpandedStep(isExpanded ? null : idx)}
                  className={`rounded-xl p-3.5 border transition-all cursor-pointer ${cardBorder} ${
                    isCurrent
                      ? 'ring-2 ring-[#873FFF]/30 shadow-xs'
                      : isPassed
                      ? 'opacity-85'
                      : 'opacity-40 hover:opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold border ${badgeColor}`}>
                        {step.label}
                      </span>
                      <span className="font-heading font-medium text-xs sm:text-[13px] text-[#181F2F]">
                        {step.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-neutral-400">
                        {step.tool}
                      </span>
                      <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  <p className="font-body text-xs sm:text-[13px] text-neutral-700 leading-relaxed mt-2 pl-0.5">
                    {step.content}
                  </p>

                  {/* Expandable JSON / Inspection Drawer */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 pt-3 border-t border-black/[0.06] font-mono text-[10px] text-neutral-800 bg-black/5 rounded-lg p-2.5 overflow-x-auto"
                      >
                        <div className="text-neutral-500 mb-1 flex items-center justify-between">
                          <span>&gt; Tool Invocation Payload</span>
                          <span className="text-[#873FFF]">{step.tool}()</span>
                        </div>
                        <div className="text-neutral-700">
                          <span className="text-blue-600 font-semibold">input:</span> {JSON.stringify(step.input)}
                        </div>
                        <div className="text-emerald-700 mt-1">
                          <span className="text-emerald-600 font-semibold">output:</span> {JSON.stringify(step.output)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Footer Card Hint */}
          <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span>Click any step to inspect tool execution payload</span>
            <span className="text-neutral-500">Autonomous loop: ACTIVE</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// =========================================================================
// TIER 2: CAPABILITY PILLARS GRID
// =========================================================================
export function AgentPillarsGrid() {
  const [showTooltip, setShowTooltip] = useState(true);
  const [activeSources, setActiveSources] = useState(['zoom', 'slack']);
  const [isDiffCorrected, setIsDiffCorrected] = useState(true);

  const toggleSource = (source) => {
    setActiveSources((prev) =>
      prev.includes(source) ? prev.filter((s) => s !== source) : [...prev, source]
    );
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider mb-3">
          <Layers className="w-3.5 h-3.5" />
          <InViewTitle text="Core Agent Capabilities" variant="tracking" as="span" />
        </div>
        <InViewTitle
          text="On the same page. Ready for anything."
          variant="word"
          as="h2"
          className="font-heading font-medium text-3xl sm:text-5xl text-[#181F2F] tracking-[-0.035em] leading-[1.05]"
        />
        <p className="font-body text-sm sm:text-base text-[#181F2F]/75 leading-relaxed mt-4 max-w-xl mx-auto">
          From ambient inline explanations to multi-source meeting preparation and automatic fact-checking, Amethyst equips your agent with real tools and private memory.
        </p>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
        
        {/* Pillar 1: Tool Autonomy */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[20px] p-6 border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:translate-y-[-2px] transition-transform"
        >
          {/* Visual Interactive Sandbox */}
          <div className="bg-[#FAFBF9] rounded-xl p-4 border border-black/[0.04] mb-6 relative min-h-[170px] flex flex-col justify-between overflow-hidden">
            {/* Ambient subtle glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-200/40 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3 text-blue-500" />
                <span>Q2 Wrap-up — Growth &amp; Retention</span>
              </span>
            </div>

            <p className="text-xs text-neutral-700 leading-relaxed font-body">
              We expect to reach a positive{' '}
              <button
                type="button"
                onClick={() => setShowTooltip(!showTooltip)}
                className="bg-purple-100 text-[#873FFF] px-1 py-0.5 rounded cursor-pointer font-medium hover:bg-purple-200 transition-colors"
              >
                run rate
              </button>{' '}
              by third quarter...
            </p>

            {/* Floating Popover Card */}
            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  className="bg-white rounded-xl p-3 shadow-lg border border-black/[0.08] mt-3 relative z-10"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-[#873FFF] mb-1">
                    <Search className="w-3 h-3" />
                    <span>Explain: run rate</span>
                  </div>
                  <p className="font-body text-[11px] text-neutral-600 leading-snug">
                    Run rate is a projection of future financial performance based on current results.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Copy */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] tracking-tight">
              Look it up without looking away
            </h3>
            <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed mt-2">
              Just highlight text, and Amethyst will summarize it, explain it, translate it, or unpack it—all without you leaving the page.
            </p>
          </div>
        </motion.div>

        {/* Pillar 2: Episodic Private Memory */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[20px] p-6 border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:translate-y-[-2px] transition-transform"
        >
          {/* Visual Interactive Sandbox */}
          <div className="bg-[#FAFBF9] rounded-xl p-4 border border-black/[0.04] mb-6 relative min-h-[170px] flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-neutral-400 flex items-center gap-1">
                <Database className="w-3 h-3 text-[#873FFF]" />
                <span>Private Memory Graph</span>
              </span>
              <div className="flex items-center gap-1">
                {['zoom', 'slack', 'notion'].map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => toggleSource(src)}
                    className={`font-mono text-[8px] uppercase px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                      activeSources.includes(src)
                        ? 'bg-[#181F2F] text-white'
                        : 'bg-neutral-200 text-neutral-500'
                    }`}
                  >
                    {src}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat & Synthesis Bubble */}
            <div className="bg-white rounded-lg p-2.5 border border-black/[0.06] shadow-xs">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#181F2F]">
                <div className="w-4 h-4 rounded-full bg-[#181F2F] text-white flex items-center justify-center text-[8px]">
                  A
                </div>
                <span>Prepping 1:1 with Cyrus</span>
              </div>
              <ul className="mt-1.5 space-y-1 font-body text-[10px] text-neutral-600 pl-4 list-disc">
                {activeSources.includes('zoom') && <li>Found Meeting: Cyrus &amp; Zola 1:1</li>}
                {activeSources.includes('slack') && <li>Extracted 3 action items from thread</li>}
                {activeSources.includes('notion') && <li>Linked Q3 Product Roadmap draft</li>}
              </ul>
            </div>
          </div>

          {/* Copy */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] tracking-tight">
              Go from noise to next steps
            </h3>
            <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed mt-2">
              Amethyst turns scattered inputs across meetings, threads, and feedback into clear next steps, so you're always prepared for what's next.
            </p>
          </div>
        </motion.div>

        {/* Pillar 3: Deterministic Verification */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[20px] p-6 border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:translate-y-[-2px] transition-transform"
        >
          {/* Visual Interactive Sandbox */}
          <div className="bg-[#FAFBF9] rounded-xl p-4 border border-black/[0.04] mb-6 relative min-h-[170px] flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Knowledge Checker</span>
              </span>
              <button
                type="button"
                onClick={() => setIsDiffCorrected(!isDiffCorrected)}
                className="font-mono text-[9px] text-[#873FFF] hover:underline cursor-pointer"
              >
                {isDiffCorrected ? 'Reset Diff' : 'Auto Fix'}
              </button>
            </div>

            {/* Inline Diff Card */}
            <div className="bg-white rounded-lg p-3 border border-emerald-500/30 shadow-xs bg-gradient-to-b from-white to-emerald-50/20">
              <div className="text-[11px] font-body text-neutral-800 leading-snug">
                Retention came in at{' '}
                {isDiffCorrected ? (
                  <>
                    <span className="line-through text-red-500 opacity-60">128%</span>{' '}
                    <span className="text-emerald-600 font-semibold bg-emerald-100/70 px-1 rounded">125%</span>
                  </>
                ) : (
                  <span className="text-red-500 font-medium">128%</span>
                )}{' '}
                in Q2 cohort.
              </div>

              <div className="mt-2 pt-2 border-t border-black/[0.04] flex items-center justify-between text-[9px] font-mono text-neutral-400">
                <span className="flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Verified with SEC filing</span>
                </span>
                <span>0 Hallucinations</span>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] tracking-tight">
              Get your facts right as you type
            </h3>
            <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed mt-2">
              Amethyst checks facts, tightens the message, and makes sure your work feels accurate, polished, and ready to share.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

// =========================================================================
// TIER 3: AMETHYST OS WORKSPACE & DEMO VIDEO PLAYER
// =========================================================================
export function AgentWorkspaceStage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(38); // Simulated progress percentage

  // Toggle playback simulation
  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Editorial Headline */}
      <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
        <InViewTitle
          text="A full workspace. Not just a chat window."
          variant="line"
          lines={["A full workspace.", "Not just a chat window."]}
          as="h2"
          className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl leading-[1.04] tracking-[-0.035em] text-[#181F2F]"
        />
        <InViewTitle
          text="Your agent gets its own browser, email, terminal, file system, and task board — the same tools you'd give a new hire on day one."
          variant="blur"
          as="p"
          className="font-body text-sm sm:text-base md:text-lg text-[#181F2F]/75 leading-relaxed mt-5 max-w-2xl mx-auto"
        />
      </div>

      {/* Grand macOS/Amethyst OS Frame */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl mx-auto rounded-[20px] sm:rounded-[24px] overflow-hidden border border-black/[0.12] shadow-[0_24px_70px_-12px_rgba(0,0,0,0.18)] bg-[#0E131F] relative"
      >
        
        {/* macOS Desktop Top Title Bar */}
        <div className="h-10 bg-[#161C2A] px-4 flex items-center justify-between border-b border-white/[0.08] select-none">
          {/* Traffic Light Buttons */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50" />
          </div>

          {/* Centered Window Title */}
          <div className="font-mono text-[11px] text-white/70 tracking-wide flex items-center gap-2">
            <span>amethyst-workspace-daemon</span>
            <span className="text-white/30">—</span>
            <span className="text-emerald-400 font-semibold">Online</span>
          </div>

          {/* Right System Indicators */}
          <div className="flex items-center gap-3 text-[10px] font-mono text-white/50">
            <span>Local Vault: Strict</span>
            <span>4K HDR</span>
          </div>
        </div>

        {/* Desktop Wallpaper Environment */}
        <div className="relative w-full p-4 sm:p-8 md:p-12 min-h-[460px] sm:min-h-[560px] flex items-center justify-center overflow-hidden">
          {/* High-craft wallpaper background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0F1424] via-[#1B2238] to-[#2D1B4E] opacity-95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-black/60 pointer-events-none" />

          {/* Ambient Purple Bloom behind the Video Player */}
          <div className={`absolute w-[600px] h-[360px] bg-[#873FFF]/25 rounded-full blur-[100px] transition-opacity duration-700 pointer-events-none ${
            isPlaying ? 'opacity-90 scale-105' : 'opacity-40 scale-100'
          }`} />

          {/* Flanking Floating Mini Tool Window 1: Terminal (Top Left) */}
          <div className="hidden lg:block absolute top-8 left-8 w-56 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 p-3 shadow-2xl font-mono text-[10px] text-white/80 pointer-events-none">
            <div className="flex items-center gap-1.5 text-white/40 mb-2 border-b border-white/10 pb-1">
              <Terminal className="w-3 h-3" />
              <span>terminal — zsh</span>
            </div>
            <div className="text-emerald-400">$ amethyst start --daemon</div>
            <div className="text-white/50">&gt; Kernel initialized</div>
            <div className="text-white/50">&gt; 5 Free Model Providers Ready</div>
          </div>

          {/* Flanking Floating Mini Tool Window 2: Task Kanban (Top Right) */}
          <div className="hidden lg:block absolute top-8 right-8 w-56 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 p-3 shadow-2xl font-mono text-[10px] text-white/80 pointer-events-none">
            <div className="flex items-center justify-between text-white/40 mb-2 border-b border-white/10 pb-1">
              <span>Task Board</span>
              <span className="text-emerald-400">3 Done</span>
            </div>
            <div className="space-y-1.5">
              <div className="bg-white/10 p-1.5 rounded text-[9px] text-white/90">
                ✓ Parse SEC 10-K tables
              </div>
              <div className="bg-white/10 p-1.5 rounded text-[9px] text-white/90">
                ✓ Run AST borrow checker
              </div>
            </div>
          </div>

          {/* Centerpiece 16:9 Video Player Container */}
          <div className="relative z-10 w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black/80 aspect-video flex flex-col justify-between group">
            
            {/* Elegant Skeleton Grey Workspace Canvas */}
            <div className="absolute inset-0 bg-[#0B0F19] p-4 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
              {/* Skeleton Top Window Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20 animate-pulse" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15 animate-pulse" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15 animate-pulse" />
                  <div className="h-3 w-28 bg-white/15 rounded-md ml-2 animate-pulse" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-16 bg-white/10 rounded-md animate-pulse" />
                  <div className="h-3 w-20 bg-white/15 rounded-full animate-pulse" />
                </div>
              </div>

              {/* Skeleton Multi-Column Workspace Layout */}
              <div className="flex-1 grid grid-cols-12 gap-3 min-h-0">
                {/* Left Mini Sidebar Skeleton */}
                <div className="col-span-3 hidden sm:flex flex-col gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="h-2.5 w-16 bg-white/20 rounded animate-pulse" />
                  <div className="h-2 w-full bg-white/10 rounded animate-pulse mt-1" />
                  <div className="h-2 w-4/5 bg-white/10 rounded animate-pulse" />
                  <div className="h-2 w-3/4 bg-white/10 rounded animate-pulse" />
                  <div className="h-px bg-white/[0.06] my-1" />
                  <div className="h-2 w-12 bg-white/15 rounded animate-pulse" />
                  <div className="h-2 w-5/6 bg-white/10 rounded animate-pulse" />
                  <div className="h-2 w-2/3 bg-white/10 rounded animate-pulse" />
                </div>

                {/* Center Editor / Execution Buffer Skeleton */}
                <div className="col-span-12 sm:col-span-6 flex flex-col gap-2 p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5">
                    <div className="h-2.5 w-24 bg-white/20 rounded animate-pulse" />
                    <div className="h-2 w-12 bg-[#873FFF]/40 rounded animate-pulse" />
                  </div>
                  <div className="space-y-1.5 mt-1">
                    <div className="h-2 w-11/12 bg-white/15 rounded animate-pulse" />
                    <div className="h-2 w-3/4 bg-white/10 rounded animate-pulse" />
                    <div className="h-2 w-5/6 bg-white/10 rounded animate-pulse" />
                    <div className="h-2 w-2/3 bg-white/10 rounded animate-pulse" />
                    <div className="h-2 w-4/5 bg-white/10 rounded animate-pulse" />
                  </div>
                  <div className="mt-auto p-2 rounded-lg bg-black/40 border border-white/[0.06] flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400/80 animate-ping" />
                    <div className="h-2 w-32 bg-white/20 rounded animate-pulse" />
                  </div>
                </div>

                {/* Right Inspector / Vault Panel Skeleton */}
                <div className="col-span-3 hidden sm:flex flex-col gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="h-2.5 w-20 bg-white/20 rounded animate-pulse" />
                  <div className="h-10 w-full rounded-lg bg-white/[0.04] border border-white/[0.06] p-1.5 flex flex-col justify-between">
                    <div className="h-1.5 w-12 bg-white/20 rounded" />
                    <div className="h-1.5 w-20 bg-emerald-400/40 rounded" />
                  </div>
                  <div className="h-10 w-full rounded-lg bg-white/[0.04] border border-white/[0.06] p-1.5 flex flex-col justify-between">
                    <div className="h-1.5 w-14 bg-white/20 rounded" />
                    <div className="h-1.5 w-16 bg-[#873FFF]/40 rounded" />
                  </div>
                </div>
              </div>

              {/* Shimmer Ambient Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

              {/* Center Play Button Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#D5F278] hover:bg-[#c6e667] text-[#181F2F] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_35px_rgba(213,242,120,0.45)] cursor-pointer pointer-events-auto"
                  aria-label={isPlaying ? 'Pause Demo Video' : 'Play Demo Video'}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  )}
                </button>
                <span className="font-mono text-[11px] text-white/80 tracking-wide mt-3 drop-shadow bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                  {isPlaying ? 'Active Sandbox Live' : 'Click to Preview Amethyst Workspace'}
                </span>
              </div>
            </div>

            {/* Top Video Header Tag */}
            <div className="relative z-10 p-3 sm:p-4 flex items-center justify-between text-white/70 font-mono text-[10px]">
              <span className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                Amethyst OS 1.0 Demo
              </span>
              <span className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-emerald-400">
                4K 60FPS
              </span>
            </div>

            {/* Bottom Glassmorphic Control Bar */}
            <div className="relative z-10 p-3 sm:p-4 bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col gap-2">
              {/* Progress Scrubber */}
              <div
                className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer relative overflow-hidden group/bar"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newPercent = Math.min(100, Math.max(0, (clickX / rect.width) * 100));
                  setProgress(newPercent);
                }}
              >
                <div
                  className="h-full bg-gradient-to-r from-[#873FFF] to-[#D5F278] rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Controls Row */}
              <div className="flex items-center justify-between text-white/80 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePlayToggle}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <span className="text-[10px] text-white/50">
                    01:24 / 03:45
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/50">Amethyst Autonomous Engine</span>
                  <button
                    type="button"
                    className="hover:text-white transition-colors cursor-pointer"
                    aria-label="Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </motion.div>

      {/* Bottom Launch Button */}
      <div className="mt-8 sm:mt-12">
        <OrganicButton
          href="https://github.com/Wayn-Git/Amethyst"
          label="Launch Workspace"
          variantColor="amethyst"
          size="md"
          icon={<ArrowRight className="organic-icon stroke-[2] transition-transform duration-200 group-hover/organic:translate-x-1" />}
        />
      </div>
    </div>
  );
}

// =========================================================================
// MASTER SECTION COMPONENT
// =========================================================================
export default function AgentWorkspaceSection() {
  return (
    <section
      id="how-it-works"
      className="relative w-full bg-[#F7F7F5] py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-24 sm:gap-32">
        {/* Tier 1: The Brain — Reason Before Act */}
        <AgentThoughtEngine />

        {/* Tier 2: The Capability Pillars */}
        <AgentPillarsGrid />

        {/* Tier 3: The OS Workspace & Cinematic Demo Video */}
        <AgentWorkspaceStage />
      </div>
    </section>
  );
}

```

---

<a id="src-components-aboutsection-jsx"></a>
## File 50/52: COMPONENT: ABOUT SECTION (EXPANDED)
**Path:** `src/components/AboutSection.jsx`

```jsx
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import {
  CheckCircle2,
  ShieldCheck,
  Cpu,
  ArrowRight,
  Workflow,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Cloud,
  Plus,
  Terminal,
  Globe,
  Database,
  Search,
  User,
  Link2,
  MessageSquare,
} from 'lucide-react';
import OrganicButton from './ui/OrganicButton';

// Reusable Stage 0 Visual: Automation Chat Tablet
export function AutomationStage({ isMobile = false }) {
  return (
    <motion.div
      key="stage-automation"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <div className={`bg-white rounded-2xl ${isMobile ? 'p-3.5 shadow-lg' : 'p-5 sm:p-6 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.22)]'} border border-black/[0.06]`}>
        {/* Top Messaging Channels Pill */}
        <div className={`flex items-center justify-center gap-2 bg-neutral-100/90 rounded-xl ${isMobile ? 'py-1 px-2 mb-2 max-w-[160px]' : 'py-2 px-3 mb-5 max-w-[210px]'} mx-auto border border-black/[0.04]`}>
          <span className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-lg bg-gradient-to-tr from-[#7522B8] via-[#8B5CF6] to-[#C47CF9] text-white flex items-center justify-center text-[8px] sm:text-[10px] font-bold shadow-[0_0_12px_rgba(139,92,246,0.45)]">
            A
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#25D366] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            W
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#229ED9] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            T
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-tr from-[#FD1D1D] to-[#833AB4] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            I
          </span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#0084FF] text-white flex items-center justify-center text-[7px] sm:text-[9px] font-bold">
            M
          </span>
        </div>

        {/* User Query Bubble */}
        <div className={`flex items-start gap-2 bg-neutral-50 rounded-xl ${isMobile ? 'p-2' : 'p-3'} border border-black/[0.04]`}>
          <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-neutral-800 text-white shrink-0 flex items-center justify-center text-[9px] sm:text-[11px] font-semibold">
            M
          </div>
          <div className="flex-1 text-[10px] sm:text-xs font-body">
            <div className="flex items-center justify-between">
              <span className="font-heading font-semibold text-[#181F2F]">
                Marcus
              </span>
              <span className="font-mono text-[8px] sm:text-[10px] text-neutral-400">
                #SH-24819
              </span>
            </div>
            <p className="font-body text-neutral-700 mt-0.5 leading-snug">
              Hey, I ordered yesterday. Where is it?
            </p>
          </div>
        </div>

        {/* Process Tag */}
        <div className={`flex justify-end ${isMobile ? 'my-1.5' : 'my-3'}`}>
          <span className="inline-flex items-center gap-1.5 text-[8px] sm:text-[10px] font-mono bg-neutral-100 text-neutral-600 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-neutral-200">
            <Workflow className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#607254]" />
            <span>&lt;&gt; Order lookup</span>
          </span>
        </div>

        {/* AI Fulfillment Bubble */}
        <div className={`bg-white rounded-xl ${isMobile ? 'p-2' : 'p-3.5'} border border-emerald-500/25 shadow-xs bg-gradient-to-b from-white to-emerald-50/20`}>
          <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-emerald-700 mb-0.5 font-body">
            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-600 text-white" />
            <span>Found it</span>
          </div>
          <p className="font-body text-[10px] sm:text-xs text-neutral-800 leading-snug">
            Status: Out for delivery today (3–6pm).
          </p>
          <p className="font-body text-[9px] sm:text-xs text-neutral-500 mt-0.5 leading-snug">
            Do you want delivery updates here on WhatsApp?
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// Reusable Stage 1 Visual: Integrations 6-Tile Grid + Mini Dock
export function IntegrationsStage({ isMobile = false }) {
  const items = [
    { name: 'Slack', detail: '12 channels', color: 'bg-emerald-500/10 text-emerald-600' },
    { name: 'Sentry', detail: '3 projects', color: 'bg-purple-500/10 text-purple-600' },
    { name: 'GitHub', detail: '5 repos', color: 'bg-neutral-800/10 text-neutral-800' },
    { name: 'Linear', detail: '2 teams', color: 'bg-blue-500/10 text-blue-600' },
    { name: 'HubSpot', detail: '12 channels', color: 'bg-orange-500/10 text-orange-600' },
    { name: 'Gmail', detail: '3 inboxes', color: 'bg-red-500/10 text-red-600' },
  ];

  return (
    <motion.div
      key="stage-integrations"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full flex flex-col items-center ${isMobile ? 'gap-2.5' : 'gap-4'}`}
    >
      <div className={`grid grid-cols-2 ${isMobile ? 'gap-2' : 'gap-2.5'} w-full`}>
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03, duration: 0.25 }}
            className={`bg-white/95 backdrop-blur-md rounded-xl ${isMobile ? 'p-2' : 'p-3'} shadow-md border border-white/80 flex items-center gap-2.5 hover:translate-y-[-2px] transition-transform`}
          >
            <div className={`${isMobile ? 'w-6 h-6 text-[10px]' : 'w-8 h-8 text-xs'} rounded-lg flex items-center justify-center font-bold ${item.color}`}>
              {item.name[0]}
            </div>
            <div>
              <div className={`font-heading font-semibold ${isMobile ? 'text-[11px]' : 'text-xs'} text-[#181F2F]`}>
                {item.name}
              </div>
              <div className={`font-body ${isMobile ? 'text-[9px]' : 'text-[10px]'} text-neutral-400`}>
                {item.detail}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className={`bg-white/90 backdrop-blur-md rounded-full ${isMobile ? 'px-3.5 py-1 text-[10px]' : 'px-5 py-2 text-xs'} shadow-lg border border-white/60 flex items-center gap-3 font-mono text-neutral-600`}>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>6 Active Connectors</span>
        </span>
        <span className="text-neutral-300">|</span>
        <span className="text-neutral-500">Zero Cloud Relays</span>
      </div>
    </motion.div>
  );
}

// Reusable Stage 2 Visual: Model Providers Mesh & Extensible Catalog
export function ProvidersStage({ isMobile = false }) {
  const providers = [
    {
      name: 'OpenCode Zen',
      tag: 'Free · High Context',
      icon: Terminal,
      color: 'bg-purple-500/10 text-[#873FFF]',
    },
    {
      name: 'OpenRouter',
      tag: 'Free Models Hub',
      icon: Globe,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      name: 'Groq',
      tag: '~500 tok/s · LPU',
      icon: Zap,
      color: 'bg-orange-500/10 text-orange-600',
    },
    {
      name: 'Cloudflare',
      tag: 'Workers AI Edge',
      icon: Cloud,
      color: 'bg-amber-500/10 text-amber-600',
    },
    {
      name: 'KiloCode',
      tag: 'Free Dev API',
      icon: Cpu,
      color: 'bg-emerald-500/10 text-emerald-600',
    },
    {
      name: 'Add Custom',
      tag: 'BYOK / Ollama',
      icon: Plus,
      color: 'border border-dashed border-neutral-300 bg-neutral-50/80 text-neutral-500',
      isCustom: true,
    },
  ];

  return (
    <motion.div
      key="stage-providers"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <div
        className={`bg-white/95 backdrop-blur-md rounded-2xl ${
          isMobile ? 'p-3' : 'p-4 sm:p-5'
        } shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-white/70 flex flex-col ${
          isMobile ? 'gap-2' : 'gap-3'
        }`}
      >
        {/* Top Header with Mesh Status */}
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#873FFF]" />
            <span
              className={`font-heading font-semibold ${
                isMobile ? 'text-[11px]' : 'text-xs'
              } text-[#181F2F]`}
            >
              Universal Model Mesh
            </span>
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] bg-purple-50 text-[#873FFF] px-2 py-0.5 rounded-full border border-purple-200/80 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF] animate-pulse" />
            <span>5 Free Connected</span>
          </span>
        </div>

        {/* 6-Grid Provider Catalog */}
        <div className={`grid grid-cols-2 ${isMobile ? 'gap-1.5' : 'gap-2'} w-full`}>
          {providers.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.25 }}
                className={`bg-white rounded-xl ${
                  isMobile ? 'p-1.5' : 'p-2 sm:p-2.5'
                } border ${
                  item.isCustom
                    ? 'border-dashed border-neutral-300 bg-neutral-50/60'
                    : 'border-black/[0.06] shadow-xs'
                } flex items-center gap-2 hover:translate-y-[-1px] transition-transform`}
              >
                <div
                  className={`${
                    isMobile ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'
                  } rounded-lg flex items-center justify-center shrink-0 ${item.color}`}
                >
                  <Icon className={`${isMobile ? 'w-3 h-3' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={`font-heading font-semibold ${
                      isMobile ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                    } text-[#181F2F] truncate`}
                  >
                    {item.name}
                  </div>
                  <div
                    className={`font-body ${
                      isMobile ? 'text-[8.5px]' : 'text-[9.5px]'
                    } text-neutral-400 truncate`}
                  >
                    {item.tag}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Extensibility & Failover Footer */}
        <div
          className={`bg-neutral-50 rounded-xl ${
            isMobile ? 'py-1 px-2 text-[9px]' : 'py-1.5 px-3 text-[10px]'
          } border border-black/[0.04] flex items-center justify-between font-mono text-neutral-600`}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium text-[#181F2F]">Zero Subscription Tolls</span>
          </div>
          <span className="text-neutral-300">|</span>
          <span className="text-neutral-500">Auto-Failover</span>
        </div>
      </div>
    </motion.div>
  );
}

// Backward-compatible alias
export const IntelligenceStage = ProvidersStage;

// Reusable Stage 0 Visual: Personal Knowledge Base & Agent Memory
export function KnowledgeStage({ isMobile = false }) {
  const knowledgeItems = [
    {
      title: 'Notes About You & Bio',
      meta: 'Preferences, work style, habits & personal context',
      tag: '#about-me',
      icon: User,
      color: 'bg-purple-500/10 text-[#873FFF]',
    },
    {
      title: 'Saved Links, Twitter & Instagram',
      meta: 'x.com threads, IG inspiration, bookmarks & websites',
      tag: '#links',
      icon: Link2,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      title: 'Episodic Conversation Memory',
      meta: 'Things the agent remembers from your past chats',
      tag: '#recalled',
      icon: MessageSquare,
      color: 'bg-emerald-500/10 text-emerald-600',
    },
  ];

  return (
    <motion.div
      key="stage-knowledge"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <div
        className={`bg-white/95 backdrop-blur-md rounded-2xl ${
          isMobile ? 'p-3' : 'p-4 sm:p-5'
        } shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-white/70 flex flex-col ${
          isMobile ? 'gap-2' : 'gap-2.5'
        }`}
      >
        {/* Top Header with Agent Access Status */}
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-tr from-[#7522B8]/20 via-[#8B5CF6]/25 to-[#C47CF9]/20 border border-[#873FFF]/30 flex items-center justify-center text-[#873FFF]">
              <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </div>
            <span
              className={`font-heading font-semibold ${
                isMobile ? 'text-[11px]' : 'text-xs sm:text-[13px]'
              } text-[#181F2F]`}
            >
              Personal Knowledge & Memory
            </span>
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] bg-purple-50 text-[#873FFF] px-2 py-0.5 rounded-full border border-purple-200/80 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF] animate-pulse" />
            <span>Agent Accessed</span>
          </span>
        </div>

        {/* Quick Search / Retrieval Input Mockup (Desktop) */}
        {!isMobile && (
          <div className="flex items-center gap-2 bg-neutral-50 rounded-xl px-2.5 py-1.5 border border-black/[0.04]">
            <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="font-body text-[11px] text-neutral-600 truncate">
              "Find notes about me & Twitter links from yesterday's chat..."
            </span>
          </div>
        )}

        {/* Knowledge & Data Items Stack */}
        <div className="flex flex-col gap-1.5 w-full">
          {(isMobile ? knowledgeItems.slice(0, 2) : knowledgeItems).map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.22 }}
                className={`bg-white rounded-xl ${
                  isMobile ? 'p-1.5' : 'p-2'
                } border border-black/[0.05] shadow-xs flex items-center justify-between gap-2 hover:translate-y-[-1px] transition-transform`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`${
                      isMobile ? 'w-6 h-6' : 'w-7 h-7'
                    } rounded-lg flex items-center justify-center shrink-0 ${item.color}`}
                  >
                    <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`font-heading font-semibold ${
                        isMobile ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                      } text-[#181F2F] truncate`}
                    >
                      {item.title}
                    </div>
                    <div
                      className={`font-body ${
                        isMobile ? 'text-[8.5px]' : 'text-[9.5px]'
                      } text-neutral-400 truncate`}
                    >
                      {item.meta}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[8.5px] sm:text-[9.5px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded shrink-0">
                  {item.tag}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Hardware Enclave Privacy & Autonomous Recall Footer */}
        <div className="w-full grid grid-cols-2 gap-1.5 text-left pt-1.5 border-t border-black/[0.06]">
          <div className="bg-neutral-50 rounded-lg p-1.5 sm:p-2 border border-black/[0.04]">
            <span className="text-[8.5px] sm:text-[9px] font-mono text-neutral-400 block">
              Autonomous Recall
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Real-Time Memory</span>
            </span>
          </div>
          <div className="bg-neutral-50 rounded-lg p-1.5 sm:p-2 border border-black/[0.04]">
            <span className="text-[8.5px] sm:text-[9px] font-mono text-neutral-400 block">
              Storage Privacy
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-[#181F2F]">
              100% Local · Zero Cloud
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Backward-compatible alias
export const SecurityStage = KnowledgeStage;

// Tab definitions matching TwelveMei layout tailored for Amethyst
export const aboutTabs = [
  {
    id: 'knowledge',
    title: 'Knowledge Base',
    subtitle: 'Notes, Links & Memory',
    heading: 'Your Personal Knowledge Base',
    description:
      'Notes about you, saved links across Instagram, Twitter, and the web, and custom resources—organized, tagged, and autonomously accessed by the agent itself. Amethyst synthesizes episodic conversation memory, remembering your habits, personal preferences, and past decisions over time.',
    cta: 'Explore Knowledge Base',
  },
  {
    id: 'integrations',
    title: 'Integrations',
    subtitle: 'Universal Ecosystem',
    heading: 'Integrations',
    description:
      'Connect all your essential tools and data sources effortlessly, creating a unified ecosystem for your operating system. From messaging to devtools, everything synchronizes in real time.',
    cta: 'Build your Ecosystem',
  },
  {
    id: 'providers',
    title: 'Providers',
    subtitle: 'Free Frontier Models',
    heading: 'Free Model Providers',
    description:
      'Connect out of the box to leading free model providers including OpenCode Zen, OpenRouter, Groq, Cloudflare Workers AI, and KiloCode. Seamlessly hot-swap runtimes, eliminate recurring subscription tolls, and plug in your own custom endpoints with zero lock-in.',
    cta: 'Explore Providers',
  },
  {
    id: 'automation',
    title: 'Automation',
    subtitle: 'Smart AI Workflows',
    heading: 'Automation',
    description:
      'Automate repetitive tasks and streamline your personal workflow with our intuitive, AI-driven process builders. Every routine operation executes locally with continuous contextual awareness.',
    cta: 'Meet your Productivity',
  },
];

export default function AboutSection() {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') return 0;
    const tabParam = new URLSearchParams(window.location.search).get('tab');
    if (tabParam === '0' || tabParam === 'knowledge' || tabParam === 'security') return 0;
    if (tabParam === '1' || tabParam === 'integrations') return 1;
    if (tabParam === '2' || tabParam === 'intelligence' || tabParam === 'providers') return 2;
    if (tabParam === '3' || tabParam === 'automation') return 3;
    return 0;
  });
  const [isDesktop, setIsDesktop] = useState(false);
  const isClickingTab = useRef(false);

  // Detect desktop screen width for pinning behavior
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Framer Motion scroll progress across the pinned runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Sync scroll progress to active tab on desktop
  useEffect(() => {
    if (!isDesktop) return;

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (isClickingTab.current) return;
      // Map 0 -> 1 progress to 4 steps
      const step = Math.min(3, Math.max(0, Math.floor(latest * 4)));
      setActiveTab(step);
    });

    return () => unsubscribe();
  }, [isDesktop, scrollYProgress]);

  const tabs = aboutTabs;

  // Handle Tab Click (Smooth scroll to step on desktop, direct state switch on mobile)
  const handleTabClick = (index) => {
    setActiveTab(index);
    if (!isDesktop || !containerRef.current) return;

    isClickingTab.current = true;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;
    const scrollTarget = containerTop + (index / 4) * (containerHeight - window.innerHeight) + 50;

    window.scrollTo({
      top: scrollTarget,
      behavior: 'smooth',
    });

    setTimeout(() => {
      isClickingTab.current = false;
    }, 700);
  };

  // Touch Swipe Handler for Mobile
  const handleDragEnd = (_, info) => {
    const swipeThreshold = 40;
    if (info.offset.x < -swipeThreshold) {
      // Swiped Left -> Next
      setActiveTab((prev) => Math.min(tabs.length - 1, prev + 1));
    } else if (info.offset.x > swipeThreshold) {
      // Swiped Right -> Prev
      setActiveTab((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className={`relative w-full bg-[#F7F7F5] ${
        isDesktop ? 'h-[320vh]' : 'py-3'
      }`}
    >
      {/* ========================================================
          DESKTOP VIEWPORT PINNED STAGE (>= 1024px)
         ======================================================== */}
      {isDesktop ? (
        <div className="sticky top-3 h-[calc(100vh-24px)] w-full px-2 sm:px-2.5 md:px-3 flex items-center justify-center">
          <div className="w-full h-full grid grid-cols-12 gap-3.5 max-w-[1680px] mx-auto">
            
            {/* LEFT CARD: TABS & EDITORIAL NARRATIVE */}
            <div className="col-span-6 bg-white rounded-[20px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-8 md:p-10 flex flex-col justify-between overflow-hidden">
              <div>
                {/* 4 Tabs Bar */}
                <div className="grid grid-cols-4 gap-2 border-b border-black/[0.06] pb-3">
                  {tabs.map((tab, idx) => {
                    const isActive = activeTab === idx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleTabClick(idx)}
                        className="group relative text-left py-2 px-1 focus:outline-none cursor-pointer transition-colors"
                      >
                        <div className="flex flex-col">
                          <span
                            className={`font-heading text-xs sm:text-sm tracking-tight transition-colors ${
                              isActive
                                ? 'font-semibold text-[#181F2F]'
                                : 'font-normal text-neutral-400 group-hover:text-neutral-700'
                            }`}
                          >
                            {tab.title}
                          </span>
                          <span className="font-body text-[10px] sm:text-[11px] text-neutral-400 font-normal truncate mt-0.5">
                            {tab.subtitle}
                          </span>
                        </div>

                        {/* Active Sliding Indicator (TwelveMei organic sage green) */}
                        {isActive && (
                          <motion.div
                            layoutId="active-about-tab-indicator"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute -bottom-[13px] left-0 right-0 h-[2.5px] bg-[#607254] rounded-full"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Editorial Headline & Narrative Copy */}
                <div className="mt-14 md:mt-24 min-h-[190px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={tabs[activeTab].id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h2 className="font-heading font-medium text-4xl sm:text-5xl md:text-[54px] text-[#181F2F] tracking-tight leading-[1.05]">
                        {tabs[activeTab].heading}
                      </h2>
                      <p className="font-body text-sm sm:text-base text-[#181F2F]/80 leading-relaxed max-w-lg mt-5">
                        {tabs[activeTab].description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="pt-8 mt-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={tabs[activeTab].cta}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <OrganicButton
                      href="https://github.com/Wayn-Git/Amethyst"
                      label={tabs[activeTab].cta}
                      variantColor="amethyst"
                      size="sm"
                      icon={
                        <ArrowRight className="organic-icon stroke-[2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT CARD: 3D NATURE ROCK STAGE & FLOATING CARDS */}
            <div className="col-span-6 rounded-[20px] overflow-hidden relative h-full border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex items-center justify-center p-6 md:p-8">
              <img
                src="/about-rock-meadow.jpg"
                alt="Nature Rock Meadow Stage"
                className="absolute inset-0 w-full h-full object-cover object-[center_65%] pointer-events-none select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/5 pointer-events-none" />

              <div className="relative z-10 w-full max-w-[440px] flex items-center justify-center mb-6">
                <AnimatePresence mode="wait" initial={false}>
                  {activeTab === 0 && <KnowledgeStage key="knowledge" />}
                  {activeTab === 1 && <IntegrationsStage key="integrations" />}
                  {activeTab === 2 && <ProvidersStage key="providers" />}
                  {activeTab === 3 && <AutomationStage key="automation" />}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* ========================================================
            MOBILE VIEWPORT UNIFIED BENTO (< 1024px)
            "phone thing figured out" - unified, touch-swipeable,
            everything visible at once without scroll-trapping!
           ======================================================== */
        <div className="w-full px-2 sm:px-3">
          <div className="w-full max-w-xl mx-auto bg-white rounded-[20px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden">
            
            {/* Top: Sleek Segmented Pill Tab Bar (No broken 2x2 wrapping) */}
            <div className="w-full bg-[#F5F6F4] p-1 rounded-xl flex items-center gap-1 border border-black/[0.04]">
              {tabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative flex-1 py-1.5 px-1 rounded-lg text-center transition-all cursor-pointer focus:outline-none ${
                      isActive ? 'text-[#181F2F]' : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="mobile-about-tab-indicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-white rounded-lg shadow-xs border border-black/[0.06]"
                      />
                    )}
                    <span className="relative z-10 font-heading text-[11px] sm:text-xs font-semibold tracking-tight block truncate">
                      {tab.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Middle: 3D Nature Visual Window with Touch Swipe Support */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="relative w-full h-[255px] sm:h-[285px] rounded-2xl overflow-hidden border border-black/[0.08] shadow-inner flex items-center justify-center p-3 sm:p-4 select-none cursor-grab active:cursor-grabbing"
            >
              <img
                src="/about-rock-meadow.jpg"
                alt="Nature Rock Meadow Stage"
                className="absolute inset-0 w-full h-full object-cover object-[center_65%] pointer-events-none select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />

              {/* Floating UI Elements inside */}
              <div className="relative z-10 w-full max-w-[340px] flex items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  {activeTab === 0 && <KnowledgeStage key="knowledge-m" isMobile />}
                  {activeTab === 1 && <IntegrationsStage key="integrations-m" isMobile />}
                  {activeTab === 2 && <ProvidersStage key="providers-m" isMobile />}
                  {activeTab === 3 && <AutomationStage key="automation-m" isMobile />}
                </AnimatePresence>
              </div>

              {/* Step Badge & Progress Dots */}
              <div className="absolute bottom-2 inset-x-0 flex items-center justify-between px-3 pointer-events-none z-20">
                <span className="text-[10px] font-mono font-medium text-neutral-700 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-black/5 shadow-xs">
                  {activeTab + 1} / {tabs.length}
                </span>

                {/* Progress Indicators */}
                <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-2 py-1 rounded-full">
                  {tabs.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveTab(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
                        activeTab === i ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                      }`}
                      aria-label={`Jump to tab ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom: Dynamic Narrative & Interactive CTA Bar */}
            <div className="flex flex-col gap-2.5 pt-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tabs[activeTab].id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-heading font-medium text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                      {tabs[activeTab].heading}
                    </h3>
                    <span className="text-[11px] font-mono text-[#607254] font-medium shrink-0">
                      {tabs[activeTab].subtitle}
                    </span>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-[#181F2F]/75 leading-relaxed mt-1.5">
                    {tabs[activeTab].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Buttons Row */}
              <div className="pt-2 flex items-center justify-between gap-3 border-t border-black/[0.05]">
                <button
                  type="button"
                  className="bg-[#181F2F] hover:bg-[#121622] text-white px-5 py-2.5 rounded-xl font-heading text-xs font-semibold tracking-wide flex items-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <span>{tabs[activeTab].cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white/70" />
                </button>

                {/* Arrow Step Navigation */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.max(0, prev - 1))}
                    disabled={activeTab === 0}
                    aria-label="Previous tab"
                    className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-[#181F2F] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.min(tabs.length - 1, prev + 1))}
                    disabled={activeTab === tabs.length - 1}
                    aria-label="Next tab"
                    className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-[#181F2F] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

```

---

<a id="src-components-buildinproduction-jsx"></a>
## File 51/52: COMPONENT: BUILD IN PRODUCTION HERO
**Path:** `src/components/BuildInProduction.jsx`

```jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Server,
  ShieldCheck,
  Zap,
  Terminal,
  Copy,
  Check,
  Cpu,
  Database,
  Lock,
  Layers,
  Activity,
  ArrowUpRight,
  GitBranch,
  Boxes,
  Workflow,
} from 'lucide-react';
import OrganicButton from './ui/OrganicButton';
import { InViewTitle } from './ui/InViewTitle';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const DEPLOY_TABS = [
  {
    id: 'docker',
    label: 'Docker Compose',
    filename: 'docker-compose.production.yml',
    code: `services:
  amethyst-core:
    image: ghcr.io/wayn-git/amethyst:latest
    container_name: amethyst-runtime
    restart: unless-stopped
    ports:
      - "127.0.0.1:8000:8000"
    environment:
      - AMETHYST_MODE=production
      - LOCAL_VAULT_PATH=/data/vault
      - AIR_GAPPED_STRICT=true
      - OLLAMA_HOST=http://host.docker.internal:11434
    volumes:
      - ~/.amethyst/vault:/data/vault:rw
    security_opt:
      - no-new-privileges:true
    deploy:
      resources:
        limits:
          memory: 2048M`,
  },
  {
    id: 'cli',
    label: 'Native CLI',
    filename: 'terminal.sh',
    code: `# Install production binary locally
curl -fsSL https://raw.githubusercontent.com/Wayn-Git/Amethyst/main/install.sh | bash

# Initialize encrypted vault & verify environment
amethyst init --vault-dir ~/.amethyst/vault --strict-isolation

# Start daemon as background service
amethyst daemon start --port 8000 --production`,
  },
  {
    id: 'python',
    label: 'Python Runtime',
    filename: 'runtime.py',
    code: `import asyncio
from amethyst.core import Runtime, LocalVault, SandboxPolicy

async def main():
    # Spin up air-gapped production agent loop
    runtime = await Runtime.bootstrap(
        vault=LocalVault(path="~/.amethyst/vault", auto_wal=True),
        sandbox=SandboxPolicy.STRICT,
        telemetry=False,
    )
    
    print(f"Amethyst production online: {runtime.status}")
    await runtime.serve(host="127.0.0.1", port=8000)

if __name__ == "__main__":
    asyncio.run(main())`,
  },
];

export default function BuildInProduction() {
  const [activeDeployTab, setActiveDeployTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(DEPLOY_TABS[activeDeployTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="production" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 font-mono text-xs font-semibold tracking-wider uppercase mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <InViewTitle text="Infrastructure Ready" variant="tracking" as="span" />
          </div>
          <InViewTitle
            text="Build in Production."
            variant="wipe"
            as="h2"
            className="font-heading font-medium text-3xl sm:text-5xl lg:text-6xl text-[#181F2F] tracking-tight"
          />
        </div>
        <InViewTitle
          text="Engineered for mission-critical offline operations, bare-metal deployment, and sandboxed AI agency with zero cloud dependencies."
          variant="blur"
          as="p"
          className="font-body text-[#181F2F]/70 text-sm sm:text-base max-w-md leading-relaxed"
        />
      </div>

      {/* Production Deployment Stage / Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-[#131722] border border-black/[0.08] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.14)] p-5 sm:p-8 mb-8 overflow-hidden relative group text-white"
      >
        {/* Ambient Top Glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#873FFF]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
          {/* Tab Switcher */}
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 overflow-x-auto">
            {DEPLOY_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDeployTab(idx)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all whitespace-nowrap cursor-pointer ${
                  activeDeployTab === idx
                    ? 'bg-[#8B5CF6] text-white shadow-sm font-semibold'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Status + Copy Button */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Verified Spec
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-mono transition-all active:scale-95 cursor-pointer"
              title="Copy snippet"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 opacity-70" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="relative z-10 bg-[#090C14] rounded-2xl border border-white/10 p-4 sm:p-6 font-mono text-xs sm:text-[13px] overflow-x-auto text-emerald-400/90 leading-relaxed">
          <div className="flex items-center justify-between text-white/40 pb-3 mb-3 border-b border-white/5 text-[11px]">
            <span>{DEPLOY_TABS[activeDeployTab].filename}</span>
            <span className="text-white/30">UTF-8 · LF</span>
          </div>
          <pre className="text-white/90 selection:bg-[#873FFF] selection:text-white">
            <code>{DEPLOY_TABS[activeDeployTab].code}</code>
          </pre>
        </div>

        {/* Live Diagnostics Strip */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-white/60">
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Egress Leak</span>
            <span className="text-white font-medium text-emerald-400">0.00 bytes</span>
          </div>
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Memory Floor</span>
            <span className="text-white font-medium">&lt; 140MB RAM</span>
          </div>
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Cold Boot</span>
            <span className="text-white font-medium">&lt; 340ms</span>
          </div>
          <div>
            <span className="text-white/35 block text-[10px] uppercase">Local LLM Hook</span>
            <span className="text-white font-medium">Ollama / vLLM / GGUF</span>
          </div>
        </div>
      </motion.div>

      {/* Production Architecture Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Pillar 1 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-[#873FFF] mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2">
              Air-Gapped Vault Security
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#181F2F]/65 leading-relaxed">
              Data never touches an external telemetry broker. SQLite WAL files, markdown indexes, and encrypted embeddings stay physically bound to your host drive.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-500">
            <span>Storage Engine</span>
            <span className="text-[#873FFF] font-medium">SQLite-Vec + WAL</span>
          </div>
        </motion.div>

        {/* Pillar 2 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 mb-4">
              <Boxes className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2">
              Sandboxed Subprocess Execution
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#181F2F]/65 leading-relaxed">
              Every bash command, Python script, and filesystem manipulation executes within an ephemeral sandbox with interactive human-in-the-loop authorization gates.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-500">
            <span>Policy Enforcer</span>
            <span className="text-blue-600 font-medium">Zero-Trust Local</span>
          </div>
        </motion.div>

        {/* Pillar 3 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 mb-4">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-2">
              Telemetry-Free Observability
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#181F2F]/65 leading-relaxed">
              Export standard JSON execution traces and OpenTelemetry metrics straight to your local Grafana or terminal logger without third-party vendor lock-in.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-500">
            <span>Logging Protocol</span>
            <span className="text-emerald-600 font-medium">OTel / JSON-Lines</span>
          </div>
        </motion.div>
      </div>

      {/* Production Call-to-Action Strip */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-[#18202F] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-white shadow-xl relative overflow-hidden"
      >
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-[#873FFF]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <h3 className="font-heading font-semibold text-xl sm:text-2xl text-white mb-2">
            Ready to deploy your local AI operating system?
          </h3>
          <p className="font-body text-xs sm:text-sm text-white/70 max-w-lg">
            Clone the repository, inspect the source, and spin up Amethyst in under two minutes.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3 shrink-0">
          <OrganicButton
            href="https://github.com/Wayn-Git/Amethyst"
            label="Explore on GitHub"
            variantColor="amethyst"
            size="md"
            icon={<GitHubIcon className="w-4 h-4 text-white group-hover/organic:rotate-12 transition-transform duration-200" />}
          />
        </div>
      </motion.div>
    </section>
  );
}

```

---

<a id="src-components-herosection-jsx"></a>
## File 52/52: COMPONENT: HERO SECTION STANDALONE
**Path:** `src/components/HeroSection.jsx`

```jsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import SkyGradient from './SkyGradient';

export default function HeroSection({ onExploreClick, onBootComplete }) {
  const urlParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('state')
      : null;
  const isDirectOpen = urlParam === 'open' || urlParam === '3';
  const isDirectPill = urlParam === 'pill' || urlParam === '1';

  // Animation Phases:
  // 'blank': Screen is 100% complete clean dark obsidian canvas (Phase 0)
  // 'pill': Seed capsule materializes smoothly in the center (Phase 1)
  // 'open': Fluid clip-path blooms outward into 12px-gap 20px-rounded frame (Phase 2 & 3)
  const initialPhase = isDirectOpen ? 'open' : isDirectPill ? 'pill' : 'blank';
  const [phase, setPhase] = useState(initialPhase);
  const [showContent, setShowContent] = useState(isDirectOpen);
  const [replayKey, setReplayKey] = useState(0);

  // Phased boot-up transition sequence
  useEffect(() => {
    if (isDirectOpen || isDirectPill) {
      onBootComplete?.();
      return;
    }

    // Phase 0 -> Phase 1: Pure dark canvas for 400ms, then seed pill appears
    const pillTimer = setTimeout(() => {
      setPhase('pill');
    }, 400);

    // Phase 1 -> Phase 2: Poised calm breath as capsule, then smooth expansion at 1050ms
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 1050);

    // Phase 2 -> Phase 3: Reveal text & notify parent as card finishes blooming (~3150ms)
    const contentTimer = setTimeout(() => {
      setShowContent(true);
      onBootComplete?.();
    }, 3150);

    return () => {
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
    };
  }, [replayKey, isDirectOpen, isDirectPill, onBootComplete]);

  return (
    <section
      id="about"
      className="relative w-full h-screen bg-[#F7F7F5] flex items-center justify-center select-none overflow-hidden p-0 m-0"
    >


      {/* IntegratedBio-accurate Stage Frame */}
      <div className="absolute inset-2 sm:inset-2.5 md:inset-3 rounded-[20px] overflow-hidden pointer-events-none">
        {/* Animated Visual Canvas with hardware-accelerated clipPath blooming */}
        <motion.div
          key={replayKey}
          initial={
            isDirectOpen
              ? false
              : {
                  clipPath:
                    'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                  opacity: 0,
                }
          }
          animate={
            phase === 'blank'
              ? {
                  clipPath:
                    'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                  opacity: 0,
                }
              : phase === 'pill'
                ? {
                    clipPath:
                      'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                    opacity: 1,
                  }
                : {
                    // phase === 'open': smoothly blooms clipPath from centered pill (200px round) to 20px docked frame
                    clipPath:
                      'inset(calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) round 20px)',
                    opacity: 1,
                  }
          }
          transition={
            isDirectOpen
              ? { duration: 0 }
              : phase === 'pill'
                ? {
                    opacity: { duration: 0.45, ease: 'easeOut' },
                  }
                : phase === 'open'
                  ? {
                      clipPath: { duration: 2.0, ease: [0.85, 0, 0.15, 1] },
                    }
                  : { duration: 0 }
          }
          className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1E1145] via-[#0E131F] to-[#07090E]"
        >
          {/* Live Video / Shader Background */}
          <div className="absolute inset-0 pointer-events-none">
            <SkyGradient speed={phase === 'open' ? 90 : 120} />
          </div>

          {/* Cinematic Vignette & Violet Aura */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 via-transparent to-[#07090E]/40 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/25 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* Hero Content: Headline, Subtitle, CTA */}
        <AnimatePresence>
          {showContent && phase === 'open' && (
            <motion.div
              initial={isDirectOpen ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-20 w-full h-full p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-end pointer-events-auto pb-10 sm:pb-14"
            >
              {/* MAIN EDITORIAL HEADLINE (Montserrat, 2 lines max) */}
              <div className="max-w-5xl mb-6 sm:mb-8">
                <motion.h1
                  initial={isDirectOpen ? false : { y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.16,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] tracking-[-0.035em] text-white leading-[1.04] drop-shadow-md"
                >
                  One mind for your <br />
                  <span className="font-light opacity-95">digital life.</span>
                </motion.h1>
              </div>

              {/* BOTTOM ROW: Subtext on Left + CTA on Right */}
              <div className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-2">
                {/* Left: Editorial Subtext */}
                <motion.div
                  initial={isDirectOpen ? false : { y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="max-w-xl"
                >
                  <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed tracking-normal font-normal drop-shadow">
                    One agent over your files, shell, tasks, calendar and notes.
                    Multimodal intelligence datasets and AI-driven local
                    runtime for personal operating systems.
                  </p>
                </motion.div>

                {/* Right: Dark Pill CTA + Lime Circle Arrow Button */}
                <motion.div
                  initial={isDirectOpen ? false : { y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="self-end md:self-auto flex items-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={onExploreClick}
                    className="bg-[#18202F] hover:bg-[#121622] text-white text-[11px] sm:text-xs font-mono tracking-widest uppercase px-6 py-3.5 rounded-full shadow-lg border border-white/10 transition-all duration-200 active:scale-[0.97] cursor-pointer"
                  >
                    Discover Amethyst
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

```

---

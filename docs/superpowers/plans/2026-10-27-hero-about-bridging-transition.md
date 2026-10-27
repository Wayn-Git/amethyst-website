# Hero-to-About Kinetic Bridging Transition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a scroll-driven, hardware-accelerated kinetic bridging transition between the Hero stage and the About section, inspired by Guillaume Zhu's portfolio transition, featuring dual textured pills ("Today" -> "We bridge" -> "the two."), center fusion, vertical expansion, and seamless dark obsidian handoff.

**Architecture:** A dedicated `BridgingTransition` runway (`h-[250vh]`) pinned via `sticky top-0 h-screen overflow-hidden` between Hero and About in `HeroAboutExperience.jsx`. Uses `motion/react` transforms (`x`, `y`, `scaleY`, `opacity`) synchronized with Lenis, paired with an SVG fractal noise film grain overlay and seamless color interpolation into `#000000`.

**Tech Stack:** React 19, Vite, Tailwind CSS v4, Motion / Framer Motion (`motion/react`), Lenis Smooth Scroll, SVG feTurbulence.

**Spec:** `docs/superpowers/specs/2026-10-27-hero-about-bridging-transition-design.md`

## Global Constraints

- Header and headline font: `Montserrat, sans-serif` (`font-heading`)
- Text sequence copy: `"Today"` -> `"We bridge"` -> `"the two."`
- Left pill gradient: `linear-gradient(135deg, #E84E36 0%, #FF5E3A 45%, #9B30FF 100%)`
- Right pill gradient: `linear-gradient(135deg, #9B30FF 0%, #873FFF 50%, #4F28D9 100%)`
- Expanded bloom gradient: `linear-gradient(160deg, #E84E36 0%, #FF5E3A 20%, #9B30FF 55%, #873FFF 80%, #07090E 100%)`
- Film grain texture: base64/inline SVG `feTurbulence` with `mix-blend-overlay`
- Final scroll state background: `#000000` / `#07090E`, seamless with `HifiAboutSection`
- No layout shifts or reflows; transforms must remain compositor-only (`transform`, `opacity`)

## Review Focus

1. **Subpixel collision gap:** Left and right pills must merge with `margin: -1px` or overlap so no vertical seam is visible at high-DPI scaling.
2. **Mobile viewport stability:** On iOS/Android Safari/Chrome, `100vh` vs `100dvh` must avoid jumping when URL bars collapse.
3. **Scroll restoration on refresh:** Refreshing mid-page must re-anchor without snapping or broken pill positions.
4. **Lenis scroll synchronization:** Scroll progress transforms must update synchronously with Lenis `requestAnimationFrame` loop.
5. **Reduced motion accessibility:** Support `prefers-reduced-motion` gracefully.

---

### Task 1: Create FilmGrainOverlay Component

**Files:**
- Create: `src/components/transitions/FilmGrainOverlay.jsx`

**Interfaces:**
- Consumes: None
- Produces: `FilmGrainOverlay({ className, opacity }) -> JSX.Element`

- [ ] **Step 1: Write `src/components/transitions/FilmGrainOverlay.jsx`**
Implement reusable, high-performance SVG fractal noise component with base64 data-URI or inline SVG filter, pointer-events-none, absolute positioning, and blend-mode overlay.
- [ ] **Step 2: Run linter to verify syntax**
Run: `npx oxlint src/components/transitions/FilmGrainOverlay.jsx`
Expected: 0 errors
- [ ] **Step 3: Commit**
```bash
git add src/components/transitions/FilmGrainOverlay.jsx
git commit -m "feat(transition): create FilmGrainOverlay component"
```

---

### Task 2: Create BridgingTransition Component

**Files:**
- Create: `src/components/transitions/BridgingTransition.jsx`

**Interfaces:**
- Consumes: `FilmGrainOverlay` from `./FilmGrainOverlay`
- Produces: `BridgingTransition() -> JSX.Element`

- [ ] **Step 1: Implement `src/components/transitions/BridgingTransition.jsx`**
  - Outer container: `ref={containerRef}`, `className="relative w-full h-[250vh] sm:h-[270vh] bg-[#F7F7F5]"`
  - Pinned stage: `sticky top-0 h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center`
  - `useScroll({ target: containerRef, offset: ["start start", "end end"] })`
  - Transform mappings:
    - `todayOpacity`: `[0.0, 0.18] -> [1, 0]`, `todayY`: `[0.0, 0.18] -> [0, -36]`
    - `bridgeOpacity`: `[0.18, 0.28, 0.44, 0.54] -> [0, 1, 1, 0]`, `bridgeY`: `[0.18, 0.28, 0.44, 0.54] -> [36, 0, 0, -28]`
    - `leftPillX`: `[0.22, 0.56] -> ["-60vw", "0vw"]`
    - `rightPillX`: `[0.22, 0.56] -> ["60vw", "0vw"]`
    - `twoOpacity`: `[0.54, 0.62] -> [0, 1]`
    - `barHeight`: `[0.68, 0.86] -> ["160px", "100vh"]` (or scaleY)
    - `barBorderRadius`: `[0.68, 0.86] -> ["28px", "0px"]`
    - `twoStrokeProgress`: `[0.86, 0.94] -> [0, 1]` (switching to text stroke outline)
    - `twoFinalFade`: `[0.93, 1.0] -> [1, 0]`
    - `bottomObsidianFade`: `[0.88, 1.0] -> [0, 1]`
- [ ] **Step 2: Run linter to verify syntax**
Run: `npx oxlint src/components/transitions/BridgingTransition.jsx`
Expected: 0 errors
- [ ] **Step 3: Commit**
```bash
git add src/components/transitions/BridgingTransition.jsx
git commit -m "feat(transition): implement BridgingTransition component"
```

---

### Task 3: Integrate BridgingTransition into HeroAboutExperience

**Files:**
- Modify: `src/components/HeroAboutExperience.jsx`

**Interfaces:**
- Consumes: `BridgingTransition` from `./transitions/BridgingTransition`
- Produces: Integrated hero, bridging runway, and about section flow

- [ ] **Step 1: Mount `BridgingTransition` between `#hero-runway` and `#about`**
Import `BridgingTransition` and place it immediately following the hero section runway. Update hero scroll runway transforms so hero smoothly dissolves into the bridging runway canvas.
- [ ] **Step 2: Harmonize `#about` top edge**
Ensure `#about` starts flush with pure black/obsidian matching the bridging runway's concluding frame.
- [ ] **Step 3: Run linter**
Run: `npx oxlint src/components/HeroAboutExperience.jsx`
Expected: 0 errors
- [ ] **Step 4: Commit**
```bash
git add src/components/HeroAboutExperience.jsx
git commit -m "feat(experience): integrate BridgingTransition into HeroAboutExperience"
```

---

### Task 4: Responsive Tuning & Visual Refinement

**Files:**
- Modify: `src/components/transitions/BridgingTransition.jsx`

- [ ] **Step 1: Add mobile media queries / clamp typography**
Ensure `"Today"`, `"We bridge"`, and `"the two."` fit cleanly without overflow on 375px - 430px screens.
- [ ] **Step 2: Adjust pill heights for mobile devices**
Pill height scales dynamically (`clamp(110px, 18vw, 160px)`).
- [ ] **Step 3: Test build**
Run: `npm run build`
Expected: Build succeeds with 0 errors.
- [ ] **Step 4: Commit**
```bash
git add src/components/transitions/BridgingTransition.jsx
git commit -m "style(transition): refine responsive scaling and mobile typography"
```

---

### Task 5: End-to-End Visual Verification

**Files:**
- None (verification step)

- [ ] **Step 1: Test dev server running on localhost**
Open browser subagent or inspect page via Puppeteer to record the scroll transition across desktop and mobile viewports.
- [ ] **Step 2: Verify against reference video**
Verify:
1. "Today" exits up.
2. Dual textured pills slide in from left & right while "We bridge" appears.
3. Pills collide and fuse into a single rounded bar containing "the two.".
4. The merged bar expands vertically to full screen, displaying the textured sunrise-to-amethyst gradient.
5. "the two." switches to outline stroke and dissolves into the dark About section.
- [ ] **Step 3: Commit any final tweaks**
```bash
git commit -am "chore: polish bridging transition timing"
```

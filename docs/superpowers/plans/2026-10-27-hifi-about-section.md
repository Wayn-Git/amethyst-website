# HIFI-Style Kinetic About Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage About section with a HIFI-style scroll-driven kinetic 3-column headline, multi-epoch sticky timeline runway, HTML5 canvas unicode matrix simulation, and atmospheric mission stage.

**Architecture:** A modular React component tree located in `src/components/sections/about/` driven by Framer Motion `useScroll` and native CSS sticky positioning, synchronized with Lenis smooth scroll and mounted into `#about` in `HeroAboutExperience.jsx`.

**Tech Stack:** React 19, Framer Motion (`motion/react`), Tailwind CSS v4, HTML5 Canvas 2D, Puppeteer test runner.

**Spec:** [docs/superpowers/specs/2026-10-27-hifi-about-section-design.md](file:///home/wayne/Documents/GitHub/amethyst-website/docs/superpowers/specs/2026-10-27-hifi-about-section-design.md)

## Global Constraints

- Montserrat for all display headings and timeline numbers (`font-heading`).
- Inter for all editorial body copy (`font-body`).
- Monospace for reticle badges (`font-mono text-[11px] uppercase tracking-wider`).
- Accent Lime (`#D5F278`) for active reticles, badges, and year crosses.
- All interactive buttons must use 12px squircle (`rounded-xl`), never `rounded-full` pills.
- All indicator badges must use squircle or crosshair symbols, never circular dot badges.
- Native 60fps performance with `requestAnimationFrame` cleanup on unmount.
- Synchronize cleanly with Lenis smooth scroll engine.

## Review Focus

- Viewport height changes or rapid scrolling: Sticky container must not jump or freeze across Lenis scrub.
- Window resize: Canvas pixel ratio and width/height must recalculate without distortion.
- Mobile layout (<1024px): 3-column kinetic grid and multi-epoch timeline must collapse cleanly to single-column without horizontal scrollbars.
- Off-screen execution: Canvas animation loop must pause when out of viewport via `IntersectionObserver`.
- CSS variable/font availability: Montserrat and Inter font classes must render with explicit fallbacks.

---

### Task 1: Reusable Motion Primitives (`AnimatedCrosshair.jsx` and `CharacterRevealText.jsx`)

**Files:**
- Create: `src/components/sections/about/components/AnimatedCrosshair.jsx`
- Create: `src/components/sections/about/components/CharacterRevealText.jsx`
- Test: `scripts/test_about_primitives.js`

**Interfaces:**
- Consumes: Framer Motion `motion`, standard SVG attributes.
- Produces:
  - `AnimatedCrosshair({ className, color = '#D5F278', active = false, size = 53 })`: SVG plus reticle with stroke-dash draw animation.
  - `CharacterRevealText({ text, progress, range = [0, 1], className, as = 'p' })`: Splits text into characters with staggered opacity unmasking based on motion progress.

- [ ] **Step 1: Write test script `scripts/test_about_primitives.js` to verify exports and syntax**

```javascript
import { readFileSync } from 'fs';

const crosshairSrc = readFileSync('src/components/sections/about/components/AnimatedCrosshair.jsx', 'utf8');
const textSrc = readFileSync('src/components/sections/about/components/CharacterRevealText.jsx', 'utf8');

if (!crosshairSrc.includes('AnimatedCrosshair')) throw new Error('Missing AnimatedCrosshair export');
if (!textSrc.includes('CharacterRevealText')) throw new Error('Missing CharacterRevealText export');
console.log('Task 1 syntax checks passed');
```

- [ ] **Step 2: Run test to verify it fails before implementation**

Run: `node scripts/test_about_primitives.js`
Expected: FAIL with "ENOENT" (files do not exist yet).

- [ ] **Step 3: Implement `AnimatedCrosshair.jsx`**

Implement SVG 53x53 crosshair with horizontal and vertical lines animating `strokeDashoffset` from `1` to `0` when `active` is true.

- [ ] **Step 4: Implement `CharacterRevealText.jsx`**

Map string characters into `motion.span` elements with computed opacity mapping based on character index fraction across `range`.

- [ ] **Step 5: Run test to verify it passes**

Run: `node scripts/test_about_primitives.js`
Expected: PASS with "Task 1 syntax checks passed".

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/about/components/ scripts/test_about_primitives.js
git commit -m "feat(about): create AnimatedCrosshair and CharacterRevealText primitives"
```

---

### Task 2: Kinetic 3-Column Headline Grid (`KineticHeadlineGrid.jsx`)

**Files:**
- Create: `src/components/sections/about/KineticHeadlineGrid.jsx`
- Modify: `src/components/sections/about/components/CharacterRevealText.jsx` (if fine-tuning needed)

**Interfaces:**
- Consumes: `CharacterRevealText`, Framer Motion `useScroll`, `useTransform`.
- Produces:
  - `KineticHeadlineGrid()`: Renders the 3-column staggered headline:
    - Col 1: `Software used to follow.`
    - Col 2: `Now it`
    - Col 3: `leads.`
  - Hairline `1px` vertical white lines (`bg-white/20`) scaling from top on scroll (`scaleY: 0 -> 1`).

- [ ] **Step 1: Implement `KineticHeadlineGrid.jsx`**

Bind `useScroll` target to container ref. Map `scrollYProgress` [0, 0.6] to line `scaleY` [0, 1] and text character opacity. Provide responsive fallback layout for mobile `< 1024px`.

- [ ] **Step 2: Verify component compiles cleanly**

Run: `npx oxlint src/components/sections/about/KineticHeadlineGrid.jsx`
Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/about/KineticHeadlineGrid.jsx
git commit -m "feat(about): implement KineticHeadlineGrid with vertical line scalers"
```

---

### Task 3: Sticky Multi-Epoch Timeline Runway (`TimelineRunway.jsx`)

**Files:**
- Create: `src/components/sections/about/TimelineRunway.jsx`

**Interfaces:**
- Consumes: `AnimatedCrosshair`, Framer Motion `useScroll`, `useTransform`.
- Produces:
  - `TimelineRunway()`: 300vh scroll track with sticky center viewport:
    - Era 1: `+ 1969` (left) & `+ 1984` (right) with Era 1 computing history narrative.
    - Era 2: `+ 2007` (left) & `+ 2023` (right) with Era 2 cloud/API narrative.
    - Era 3: `+ 2026` with Era 3 Amethyst local-first AI OS narrative.
    - Mobile: Stacked linear cards without horizontal overflow.

- [ ] **Step 1: Implement `TimelineRunway.jsx`**

Build 300vh scroll runway container with sticky viewport. Bind scroll progress to era opacity switches with smooth easing:
- Era 1: active from 0.00 to 0.33
- Era 2: active from 0.33 to 0.66
- Era 3: active from 0.66 to 1.00
Add mobile view that renders all three eras in natural vertical flow.

- [ ] **Step 2: Verify component compiles cleanly**

Run: `npx oxlint src/components/sections/about/TimelineRunway.jsx`
Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/about/TimelineRunway.jsx
git commit -m "feat(about): implement TimelineRunway with multi-epoch sticky scroll"
```

---

### Task 4: HTML5 Canvas Unicode Matrix Simulation (`MatrixSimulationStage.jsx`)

**Files:**
- Create: `src/components/sections/about/MatrixSimulationStage.jsx`
- Consumes: HTML5 Canvas 2D API, `IntersectionObserver`, `window.devicePixelRatio`.
- Produces:
  - `MatrixSimulationStage()`: High-frequency digital unicode/hex glyph rain with radial falloff, `+ By 2040` accent lime badge, four corner reticles, and centered thesis unmasking.

- [ ] **Step 1: Implement `MatrixSimulationStage.jsx`**

Implement canvas rendering loop with:
- High-performance character rain (hex digits, unicode brackets, matrix symbols).
- Dynamic pixel ratio scaling to prevent blur.
- `IntersectionObserver` to pause loop when scrolled out of view.
- Corner crosshairs and responsive centered thesis: *"Intelligence won't feel like an external system anymore — it will feel like cognition."*

- [ ] **Step 2: Verify component compiles cleanly**

Run: `npx oxlint src/components/sections/about/MatrixSimulationStage.jsx`
Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/about/MatrixSimulationStage.jsx
git commit -m "feat(about): implement MatrixSimulationStage with canvas unicode stream"
```

---

### Task 5: Ambitious Mission Stage (`AmbitiousMissionStage.jsx`)

**Files:**
- Create: `src/components/sections/about/AmbitiousMissionStage.jsx`
- Consumes: Amethyst color tokens and typography tokens from `AGENTS.md`.
- Produces:
  - `AmbitiousMissionStage()`: Deep obsidian climax with horizon glow streak, display heading `Sovereign runtime. Local intelligence.`, mission body, and 12px squircle (`rounded-xl`) CTAs.

- [ ] **Step 1: Implement `AmbitiousMissionStage.jsx`**

Include:
- Heading: `Sovereign runtime. Local intelligence.`
- Body paragraph on local-first sovereignty.
- Squircle CTAs: `Download Amethyst` and `View on GitHub`.

- [ ] **Step 2: Verify component compiles cleanly**

Run: `npx oxlint src/components/sections/about/AmbitiousMissionStage.jsx`
Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/about/AmbitiousMissionStage.jsx
git commit -m "feat(about): implement AmbitiousMissionStage with squircle CTAs"
```

---

### Task 6: Master Container & Page Integration (`HifiAboutSection.jsx` & `HeroAboutExperience.jsx`)

**Files:**
- Create: `src/components/sections/about/HifiAboutSection.jsx`
- Modify: `src/components/HeroAboutExperience.jsx:290-305`

**Interfaces:**
- Consumes: `KineticHeadlineGrid`, `TimelineRunway`, `MatrixSimulationStage`, `AmbitiousMissionStage`.
- Produces:
  - Full assembled About experience replacing `SchematicAboutSection.jsx` under `#about`.

- [ ] **Step 1: Implement `HifiAboutSection.jsx`**

Assemble the 4 sub-stages inside a full-width dark obsidian container (`bg-[#07090E]` / `bg-black` text-white).

- [ ] **Step 2: Update `HeroAboutExperience.jsx`**

Replace `<SchematicAboutSection />` with `<HifiAboutSection />` in `HeroAboutExperience.jsx`. Ensure negative margin and z-index flow seamlessly from the hero runway into the HIFI about section.

- [ ] **Step 3: Verify build passes**

Run: `npm run build`
Expected: Build succeeds with 0 errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/about/HifiAboutSection.jsx src/components/HeroAboutExperience.jsx
git commit -m "feat(about): assemble HifiAboutSection and mount into HeroAboutExperience"
```

---

### Task 7: End-to-End Automated Browser Testing & Visual Verification

**Files:**
- Create: `scripts/test_hifi_about.js`

- [ ] **Step 1: Write Puppeteer E2E script `scripts/test_hifi_about.js`**

Script will:
1. Navigate to `http://localhost:5173/?state=open`.
2. Scroll to `#about` and verify `KineticHeadlineGrid` rendered with text "Software used to follow."
3. Scroll through `#timeline-runway` and capture screenshots of Era 1, Era 2, and Era 3.
4. Scroll to `#matrix-simulation` and verify canvas exists and is active.
5. Scroll to `#mission-stage` and verify CTA buttons have `rounded-xl` class.
6. Check for zero browser console errors.

- [ ] **Step 2: Run Puppeteer E2E script**

Run: `node scripts/test_hifi_about.js`
Expected: All checks pass, 0 console errors, screenshots saved.

- [ ] **Step 3: Commit**

```bash
git add scripts/test_hifi_about.js
git commit -m "test(about): add automated Puppeteer verification script for HIFI about section"
```

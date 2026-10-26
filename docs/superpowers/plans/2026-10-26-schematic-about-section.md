# Schematic About Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing Serpentine About section with a high-craft, PlayerZero-inspired interactive schematic architecture featuring scroll-driven SVG circuit traces, vector 5x7 dot-matrix typography, a floating bento proof card, and a 60fps canvas particle simulation.

**Architecture:** A pinned viewport runway (`h-[220vh]`) pins an architectural blueprint canvas while SVG cubic-bezier traces draw outward from a central Amethyst squircle emblem to peripheral rail nodes. Flanking 5x7 dot-matrix headers (`INGEST. REASON.` and `EXECUTE.`) unmask progressively with scroll. The runway smoothly unpins into a 4-column floating proof bento card and a two-column Amethyst-1 showcase with a real-time 60fps HTML5 Canvas point cloud.

**Tech Stack:** React 19, Motion (`motion/react`), Lenis smooth scroll, Tailwind CSS v4, Lucide React icons, HTML5 Canvas 2D.

**Spec:** `docs/superpowers/specs/2026-10-26-schematic-about-section-design.md`

## Global Constraints

- Canvas background color must stay off-white `#F7F7F5` / `#F5F6F4`.
- All interactive buttons and clickable controls must use strictly `12px` (`rounded-xl`) squircles — zero `rounded-full` pills or circular buttons.
- Display headings must use Montserrat (`font-heading`); body copy must use Inter (`font-body`); telemetry/labels must use monospace (`font-mono`).
- Primary Amethyst brand purple token is `#873FFF`; dark button token is `#18202F`.
- All scroll transformations and canvas animations must operate at 60fps (<16ms frame budget, Doherty threshold).
- Full mobile responsiveness without horizontal overflow or overlapping SVG curves.

## Review Focus

- Lenis scroll coordination: Pinned container must sync seamlessly with smooth scroll wheel without stuttering or breaking anchor `#about`.
- Dot-matrix glyph clarity: Character table must render all ASCII alphanumeric characters cleanly on both high-DPI desktop and mobile screens.
- SVG coordinate scaling: `viewBox="0 0 1200 600"` must scale proportionally across all viewport widths with `preserveAspectRatio="xMidYMid meet"`.
- Canvas memory management: `requestAnimationFrame` loop in point-cloud particle simulation must clean up cleanly on unmount with zero memory leaks.
- Zero layout shift: Transition from pinned stage to bento card must occur without abrupt jumps.

---

### Task 1: Vector 5x7 Dot-Matrix Typography Component

**Files:**
- Create: `src/components/ui/DotMatrixText.jsx`
- Test: `scripts/test-dot-matrix.js`

**Interfaces:**
- Consumes: Standard React props (`text`, `activeRatio`, `dotSize`, `gap`, `className`).
- Produces: `<DotMatrixText />` React component rendering SVG/CSS 5x7 dot grid glyphs.

- [ ] **Step 1: Write test script for Dot-Matrix glyph mapping**

Create `scripts/test-dot-matrix.js` verifying that the character table covers all required characters (`A-Z`, `0-9`, `.`, `%`, `x`, `-`, space) and that each glyph resolves to a valid 5x7 boolean/binary grid.

- [ ] **Step 2: Run test script to verify failure**

Run: `node scripts/test-dot-matrix.js`
Expected: FAIL with "module not found" or missing glyph matrix.

- [ ] **Step 3: Implement `DotMatrixText.jsx`**

Implement `src/components/ui/DotMatrixText.jsx`:
- Define precomputed 5x7 bitmasks for `A-Z`, `0-9`, `.`, `%`, `x`, `-`, and space.
- Render circular dots (`cx, cy, r`) with configurable size (`dotSize`, default `3.5px`) and pitch (`gap`, default `2.5px`).
- Inactive dot color: `#D8DAD5`; Active dot color: `#18202F`.
- Support `activeRatio` (number between 0 and 1) to illuminate columns or letters progressively based on scroll progress.

- [ ] **Step 4: Run test script to verify it passes**

Run: `node scripts/test-dot-matrix.js`
Expected: PASS with 100% glyph table coverage.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/DotMatrixText.jsx scripts/test-dot-matrix.js
git commit -m "feat: add vector 5x7 dot-matrix typography component"
```

---

### Task 2: Responsive SVG Circuit Traces Component

**Files:**
- Create: `src/components/ui/CircuitTraces.jsx`

**Interfaces:**
- Consumes: `scrollProgress` (MotionValue or number between 0 and 1).
- Produces: `<CircuitTraces scrollProgress={progress} />` responsive SVG component.

- [ ] **Step 1: Define cubic-bezier trace paths and SVG layout**

Create `src/components/ui/CircuitTraces.jsx`:
- `viewBox="0 0 1200 600"` with responsive `w-full h-full preserveAspectRatio="xMidYMid meet"`.
- Center point: `(600, 300)`.
- 4 primary branching cubic-bezier paths:
  1. Top Left: `M 520 250 C 440 250, 360 80, 260 80` -> connects to `[ Local Vault ] ●`
  2. Top Right: `M 680 250 C 760 250, 840 80, 940 80` -> connects to `● [ IPC Socket ]`
  3. Bottom Left: `M 520 350 C 420 350, 300 520, 180 520` -> connects to `[ Terminal ] ●`
  4. Bottom Mid-Right: `M 640 350 C 640 440, 680 520, 720 520` -> connects to `● [ GGUF Kernel ] ●`
  5. Bottom Far-Right: `M 680 350 C 780 350, 900 520, 1020 520` -> connects to `● [ Memory ]`
- Base trace stroke: `#D8DAD5` with `strokeWidth="1.5"`.
- Active illuminated trace stroke: `url(#tracePulseGradient)` with `strokeDashoffset` driven by `scrollProgress`.

- [ ] **Step 2: Add dynamic current pulse gradients and terminal node caps**

Add SVG `<linearGradient id="tracePulseGradient">` with luminous stops (`#873FFF` purple and deep `#18202F`), plus concentric terminal node rings (`circle cx, cy, r`) that highlight when trace completion reaches 100%.

- [ ] **Step 3: Verify syntax and linting**

Run: `npx oxlint src/components/ui/CircuitTraces.jsx`
Expected: PASS with 0 lint errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/CircuitTraces.jsx
git commit -m "feat: add responsive SVG circuit traces with animated pulse gradients"
```

---

### Task 3: Floating 4-Column Proof Bento Card

**Files:**
- Create: `src/components/sections/BentoProofCard.jsx`

**Interfaces:**
- Consumes: `<DotMatrixText />` from Task 1.
- Produces: `<BentoProofCard />` component.

- [ ] **Step 1: Implement 4-column responsive layout and metrics**

Create `src/components/sections/BentoProofCard.jsx`:
- Outer container: `max-w-6xl mx-auto w-full bg-white rounded-[24px] border border-black/[0.06] shadow-sm p-6 sm:p-8 lg:p-10`.
- 4 Columns:
  1. **Runtime Telemetry**: Label `LOCAL RUNTIME / ENCLAVE` -> `<DotMatrixText text="0 BYTES" activeRatio={1} />` -> Subtext `Zero cloud egress / 100% Air-Gapped`.
  2. **Data Sovereignty Testimonial**: Label `ENTERPRISE VAULT` -> Blockquote `"We can now execute agentic workflows with 100% data sovereignty and zero telemetry leak."` -> Citation `— Lead Core Architect`.
  3. **Streaming Speed**: Label `GGUF INFERENCE` -> `<DotMatrixText text="82 TOK/S" activeRatio={1} />` -> Subtext `Hardware-accelerated token streaming`.
  4. **Connect Action**: Copy `"Connect your local environment. Amethyst ingests, indexes, and executes across vaults in any language."` -> 12px squircle CTA button (`rounded-xl bg-[#18202F] text-white hover:bg-black px-5 py-3 font-mono text-xs uppercase tracking-wider flex items-center gap-2.5 active:scale-[0.97] transition-all`).

- [ ] **Step 2: Verify responsive design and linting**

Check mobile responsiveness: single column on mobile (`grid-cols-1`), two columns on tablet (`md:grid-cols-2`), four columns on desktop (`lg:grid-cols-4`).
Run: `npx oxlint src/components/sections/BentoProofCard.jsx`
Expected: PASS with 0 lint errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/BentoProofCard.jsx
git commit -m "feat: add floating 4-column proof bento card"
```

---

### Task 4: Amethyst-1 Engine Showcase & 60fps Canvas Particle Simulator

**Files:**
- Create: `src/components/sections/SimCoreShowcase.jsx`

**Interfaces:**
- Consumes: React hooks (`useRef`, `useEffect`, `useState`).
- Produces: `<SimCoreShowcase />` component with editorial typography and interactive canvas point cloud.

- [ ] **Step 1: Implement Editorial Montserrat headline column**

Create `src/components/sections/SimCoreShowcase.jsx`:
- Left Column (`w-full lg:w-1/2 flex flex-col justify-center`):
  - Category Badge: `font-mono text-xs uppercase tracking-widest text-neutral-400 mb-4`.
  - H2: `font-heading font-normal text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.04] text-neutral-900 tracking-[-0.035em] mb-4`. Text: `"Introducing Amethyst-1"`.
  - Subtitle: `font-heading font-light text-2xl sm:text-3xl text-neutral-500 leading-snug tracking-tight mb-6`. Text: `"Our smartest local runtime capable of simulating how agentic code executes"`.
  - Feature highlights with subtle squircle micro-badges.

- [ ] **Step 2: Implement 60fps HTML5 Canvas Halftone / Point-Cloud Simulation**

Right Column (`w-full lg:w-1/2 relative min-h-[380px] sm:min-h-[460px]`):
- Canvas element with device pixel ratio scaling (`window.devicePixelRatio`).
- Procedural particle generator creating an evolving 3D-projected neural crystalline lattice.
- Mouse hover coordinate listener with spring smoothing: cursor gently pushes particles away; particles return elastically to their lattice positions.
- Strict animation cleanup: `cancelAnimationFrame(rafId)` and event listener removal on unmount.

- [ ] **Step 3: Verify syntax and linting**

Run: `npx oxlint src/components/sections/SimCoreShowcase.jsx`
Expected: PASS with 0 lint errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/SimCoreShowcase.jsx
git commit -m "feat: add Amethyst-1 engine showcase with 60fps interactive point-cloud canvas"
```

---

### Task 5: Master Schematic About Section & Scroll Runway

**Files:**
- Create: `src/components/sections/SchematicAboutSection.jsx`

**Interfaces:**
- Consumes: `<DotMatrixText />`, `<CircuitTraces />`, `<BentoProofCard />`, `<SimCoreShowcase />`.
- Produces: `<SchematicAboutSection />` master component.

- [ ] **Step 1: Implement Pinned Runway with Motion useScroll**

Create `src/components/sections/SchematicAboutSection.jsx`:
- Outer runway container: `relative w-full h-[220vh] bg-[#F7F7F5]` on desktop (`lg:h-[220vh]`, `min-h-screen` on mobile).
- Sticky viewport: `sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden`.
- Blueprint structural grid: subtle CSS background grid (`radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px) 24px 24px`).
- Connect `useScroll({ target: containerRef, offset: ["start start", "end end"] })` smoothed with `useSpring`.

- [ ] **Step 2: Assemble Central Emblem, Rails, and Dot-Matrix Headers**

- Center: Squircle emblem (`w-36 h-36 sm:w-44 sm:h-44 rounded-[28px] bg-[#ECEEEA] border border-black/[0.08] flex items-center justify-center shadow-sm relative z-10`).
- Flanking Dot-Matrix Typography:
  - Left: `<DotMatrixText text="INGEST. REASON." activeRatio={scrollProgress} />`.
  - Right: `<DotMatrixText text="EXECUTE." activeRatio={scrollProgress} />`.
- Top & Bottom Rails: Squircles (`rounded-xl bg-[#ECEEEA] border border-black/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider`).
- Subtitle & Dark Squircle CTA button centered below emblem: `"Amethyst brings sovereign AI to personal operating systems beyond the browser"` + `rounded-xl` Explore button.

- [ ] **Step 3: Append BentoProofCard and SimCoreShowcase**

Directly beneath the pinned runway, render `<BentoProofCard />` and `<SimCoreShowcase />` within a continuous, spacious off-white container with generous padding (`py-20 sm:py-28 px-4 sm:px-8`).

- [ ] **Step 4: Verify syntax and linting**

Run: `npx oxlint src/components/sections/SchematicAboutSection.jsx`
Expected: PASS with 0 lint errors.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/SchematicAboutSection.jsx
git commit -m "feat: assemble master schematic about section with pinned runway"
```

---

### Task 6: Integration into HeroAboutExperience & End-to-End Verification

**Files:**
- Modify: `src/components/HeroAboutExperience.jsx:10, 286-300`
- Test: Build check + Browser visual verification.

**Interfaces:**
- Consumes: `<SchematicAboutSection />` from Task 5.
- Produces: Complete landing page flow with seamless hero-to-about transition.

- [ ] **Step 1: Update `HeroAboutExperience.jsx`**

Replace `import SerpentineAboutSection from './sections/SerpentineAboutSection'` with `import SchematicAboutSection from './sections/SchematicAboutSection'`.
Update line 297 to render `<SchematicAboutSection />` within the `#about` container.

- [ ] **Step 2: Run linter and build verification**

Run: `npm run lint && npm run build`
Expected: Lint passes with 0 errors and Vite production build succeeds without warnings.

- [ ] **Step 3: Verify in browser with browser_subagent**

Navigate to `http://localhost:5173`, scroll from hero into the About section, verify:
1. Pinned runway smoothly locks in.
2. SVG circuit lines draw outward.
3. Dot-matrix typography illuminates.
4. Bento card displays all 4 columns cleanly.
5. Canvas particle simulation renders smoothly at 60fps.

- [ ] **Step 4: Commit**

```bash
git add src/components/HeroAboutExperience.jsx
git commit -m "feat: wire schematic about section into main landing page flow"
```

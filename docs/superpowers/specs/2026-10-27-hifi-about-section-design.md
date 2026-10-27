# Design Specification: HIFI-Style Kinetic About Section for Amethyst

**Date:** 2026-10-27  
**Status:** Approved for Implementation Planning  
**Reference Source:** [HIFI Company Page](https://www.hifi.com/company) & User Screencast Demo  

---

## 1. Overview & Objectives

Replace the legacy schematic diagram in the Amethyst homepage (`SchematicAboutSection.jsx`) with a high-fidelity, scroll-driven kinetic About section inspired by the typography, motion geometry, and narrative timeline of [HIFI Company](https://www.hifi.com/company).

The new experience translates the history of personal computing into Amethyst’s local-first AI operating system mission:
1. **Kinetic 3-Column Headline Grid:** Staggered headline reveal with vertical line unmasking.
2. **Sticky Timeline Runway:** Multi-epoch narrative with floating year markers (`+ 1969`, `+ 1984`, `+ 2007`, `+ 2023`, `+ 2026`), SVG animated crosshair badges, and pinned center narrative.
3. **Unicode Matrix Simulation Stage:** Canvas-based digital unicode/hex particle stream, corner crosshairs, `+ By 2040` badge, and centered cognitive thesis.
4. **Ambitious Mission Climax:** Deep obsidian background with subtle atmospheric horizon glow, local-first mission statement, and Amethyst design-system compliant squircle CTAs.

---

## 2. Architecture & File Structure

Create a dedicated, modular directory under `src/components/sections/about/`:

```
src/components/sections/about/
├── HifiAboutSection.jsx            # Master container & scroll progress orchestrator
├── KineticHeadlineGrid.jsx         # 3-column headline unmasking & vertical line scaling
├── TimelineRunway.jsx              # Pinned sticky timeline runway (1969 -> 2026)
├── MatrixSimulationStage.jsx       # 60fps HTML5 Canvas unicode/matrix glyph simulation
├── AmbitiousMissionStage.jsx       # Horizon glow climax & call-to-action block
└── components/
    ├── AnimatedCrosshair.jsx       # Reusable SVG (+) reticle with stroke drawing
    └── CharacterRevealText.jsx     # Per-character/per-word scroll opacity unmasker
```

### Integration Point
Mounted directly in `src/components/HeroAboutExperience.jsx` within `#about`, replacing `SchematicAboutSection`. The section retains a seamless dark obsidian background (`#07090E` / `#000000`) flowing continuously out of the Hero cosmic canvas.

---

## 3. Motion & Interaction Specifications

### 3.1 Kinetic Headline Grid (`KineticHeadlineGrid.jsx`)
- **Grid Layout:** 3-column desktop grid (`lg:grid-cols-[minmax(0,1.3fr)_minmax(14rem,0.4fr)_minmax(18rem,0.6fr)]`), single column on mobile.
- **Vertical Line Scalers:**
  - Hairline `1px` white borders (`bg-white/20`) dividing columns.
  - Scale from `scaleY(0)` to `scaleY(1)` with `transformOrigin: top` as the user scrolls into the viewport.
- **Text Reveal:**
  - Column 1: `Software used to follow.`
  - Column 2: `Now it`
  - Column 3: `leads.`
  - Per-character reveal: `opacity: 0 -> 1` and `y: 12px -> 0px` tied to scroll progress.

### 3.2 Sticky Timeline Runway (`TimelineRunway.jsx`)
- **Scroll Container:** `h-[300vh]` desktop runway with sticky inner viewport (`sticky top-[10vh]` or `top-[20vh]`).
- **Center Narrative Column:** Max-width `max-w-md` pinned at center, smoothly cross-fading or unmasking between eras as scroll progresses.
- **Epoch Markers & SVG Crosshairs:**
  - **Era 1 (Scroll 0.0 - 0.28):**
    - Left Rail: `+ 1969`
    - Right Rail: `+ 1984`
    - Center Text: *"For fifty years, computing was built on the assumption that software was passive. Programs could store, calculate, or fetch — but they couldn't think. The industry built databases, compilers, and pipelines whose only job was to push instructions from one register to another."*
  - **Era 2 (Scroll 0.28 - 0.62):**
    - Left Rail: `+ 2007`
    - Right Rail: `+ 2023`
    - Center Text: *"We believe remote cloud APIs are the end of that model. They rent intelligence by the token — fragile, surveilled, and trapped behind corporate silos with zero true ownership. But the world had no local-first runtime built for intelligence that lives on your own metal."*
  - **Era 3 (Scroll 0.62 - 0.95):**
    - Left / Main Rail: `+ 2026`
    - Center Text: *"In the future, developers won't wire LLMs into separate cloud services — they will build software with sovereign agents that have local memory, native filesystem authority, and zero telemetry. The next major operating system won't just run apps… it will think with you. That's Amethyst."*
- **Animated Crosshairs (`AnimatedCrosshair.jsx`):**
  - Viewbox `0 0 53 53`, paths with `stroke-dasharray="0 1"` or `pathLength="1"`, animating `strokeDashoffset` from `1` to `0` in lime accent `#D5F278`.

### 3.3 Matrix Simulation Stage (`MatrixSimulationStage.jsx`)
- **Container:** Relative container with aspect ratio / height `min-h-[50em]`, dark background.
- **HTML5 Canvas Background:**
  - Renders authentic high-frequency matrix stream of Unicode glyphs and hex characters.
  - Features vertical scanlines, variable opacity flicker, and subtle radial gradient falloff toward edges.
  - Automatically handles high-DPI retina rendering (`window.devicePixelRatio`) and pauses when offscreen via `IntersectionObserver`.
- **Corner Reticles:** Four corner crosshairs (`+`) anchored to stage boundaries.
- **Top-Left Badge:** `+ By 2040` rendered in accent lime (`#D5F278`) monospace typography.
- **Center Thesis:**
  - *"Intelligence won't feel like an external system anymore — it will feel like cognition."*
  - Styled with Montserrat display, unmasking cleanly on scroll.

### 3.4 Ambitious Mission Climax (`AmbitiousMissionStage.jsx`)
- **Visual Backdrop:** Deep obsidian background with warm atmospheric streak glow (derived from Amethyst's brand purple `#873FFF` and sunrise amber).
- **Heading:** `Sovereign runtime. Local intelligence.`
- **Body:** *"Engineered by systems builders obsessed with local execution, cryptographic privacy, and deterministic AI memory. Free, open source, and built directly on your machine."*
- **Interactive Controls:**
  - Primary CTA: `Download Amethyst` — `rounded-xl` (12px squircle), `#18202F` background, hover `#121622`.
  - Secondary CTA: `View on GitHub` — `rounded-xl`, border `border-white/20`.
  - Strictly follows [AGENTS.md](file:///home/wayne/Documents/GitHub/amethyst-website/AGENTS.md) design guidelines (no circular pill buttons).

---

## 4. Typography & Color Tokens

| Role | Font Family | Size | Weight | Color |
| :--- | :--- | :--- | :--- | :--- |
| **Stage H2** | Montserrat | `clamp(2.5rem, 5.5vw, 5.2rem)` | `400 / 500` | `#FFFFFF` |
| **Timeline Years** | Montserrat | `3rem - 4.5rem` | `400` | `#FFFFFF` |
| **Year Reticle Badge** | SFMono / ui-monospace | `0.75rem - 0.875rem` | `600` | `#D5F278` (Accent Lime) |
| **Narrative Body** | Inter | `1rem - 1.125rem` | `400` | `rgba(255, 255, 255, 0.70)` |
| **Thesis Display** | Montserrat | `1.75rem - 2.5rem` | `400` | `rgba(255, 255, 255, 0.85)` |
| **CTAs** | Montserrat / Inter | `0.875rem` | `600` | `#FFFFFF` / `rounded-xl` |

---

## 5. Mobile & Responsive Layout

- On screens `< 1024px`:
  - `KineticHeadlineGrid` collapses gracefully to single-column vertical flow with top hairline dividers.
  - `TimelineRunway` unpins into a continuous linear timeline; year markers sit alongside each era block with zero horizontal clipping.
  - `MatrixSimulationStage` scales canvas resolution dynamically to match viewport width with responsive typography.

---

## 6. Verification & Acceptance Criteria

1. **Visual Accuracy:** Staggered 3-column headline, line scale animations, crosshair drawings, and timeline layouts match the HIFI screencast video and reference site.
2. **Scroll Performance:** 60fps butter-smooth rendering on desktop and mobile synchronized with Lenis.
3. **No Design System Violations:** Strict adherence to 12px squircle buttons (`rounded-xl`), Montserrat display headings, Inter body, and Amethyst color tokens.
4. **Clean Code & Isolation:** Zero console warnings, clean component isolation, and full unmounting cleanup for canvas event listeners and animation frames.

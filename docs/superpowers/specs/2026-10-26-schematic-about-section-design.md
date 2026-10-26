# Design Specification: Schematic About Section

- **Date:** 2026-10-26
- **Status:** Approved
- **Author:** Antigravity / Wayn-Git
- **Target Subsystem:** `src/components/sections/SchematicAboutSection.jsx` (replacing `SerpentineAboutSection.jsx`)

---

## 1. Executive Summary & Intent

The objective is to replace the existing Serpentine About section with a high-craft, schematic circuit layout inspired by modern AI developer platforms (PlayerZero aesthetic). The new section visualizes the Amethyst Local AI Operating System through:
1. A **central pinned schematic core** with radiating SVG cubic-bezier circuit traces connecting to horizontal input/output rails (`Local Vault`, `IPC Socket`, `Terminal`, `GGUF Kernel`, `Memory`).
2. An authentic vector-rendered **5x7 dot-matrix typography engine** displaying high-contrast headings (`INGEST. REASON.` and `EXECUTE.`) and telemetry metrics.
3. A **scroll-driven animation timeline** where circuit paths ignite and current pulses travel outwards as the user scrolls.
4. A floating **bento proof card** summarizing data sovereignty metrics (`0 bytes` cloud egress, `82 tok/s` streaming speed), enterprise testimonial, and runtime connection CTA.
5. An **Amethyst-1 engine showcase** pairing editorial Montserrat display typography with a real-time, interactive 60fps HTML5 Canvas point-cloud / halftone particle simulation.

---

## 2. Strict Adherence to 30 Laws of UX

| Law of UX | Implementation in Schematic About Section |
| :--- | :--- |
| **1. Aesthetic-Usability Effect** | Precision architectural grid, authentic hardware dot-matrix typography, and smooth sub-pixel vector rendering produce immediate perceived reliability. |
| **2. Doherty Threshold** | All scroll transformations and canvas renders run strictly on GPU compositor layers at sub-16ms frame times (60fps), synchronized with Lenis smooth scroll. |
| **3. Fitts's Law** | All interactive CTA buttons use standardized 12px squircles (`rounded-xl`) with minimum 44x44px touch targets. |
| **4. Hick's Law** | Clear primary action on each stage ("Explore Architecture", "Connect Runtime") eliminates cognitive friction. |
| **5. Jakob's Law** | Uses familiar schematic node-and-wire visual metaphors common in systems engineering and developer tooling. |
| **6. Law of Common Region** | High-contrast squircle boundaries (`rounded-[24px]` and `rounded-[28px]`) group related functionality into distinct regional zones. |
| **7. Law of Proximity** | Input rails group physically near the top; execution rails group near the bottom; telemetry groups within the floating bento card. |
| **8. Law of Pragnanz** | Complex distributed AI runtime architecture is abstracted into clean geometric lines and simple symmetrical blocks. |
| **9. Law of Similarity** | Rail pills share identical 12px squircle styling; dot-matrix headings share identical 5x7 pitch and sizing. |
| **10. Law of Uniform Connectedness** | Continuous SVG cubic-bezier spline traces physically bind decoupled local subsystems to the central Amethyst core. |
| **11. Miller's Law** | Telemetry and social proof are chunked into exactly 4 scannable columns within the bento card. |
| **12. Occam's Razor** | Lightweight 2D canvas particle visual and pure SVG traces are chosen over heavy 500KB 3D WebGL libraries. |
| **13. Pareto Principle** | Focuses primary visual real estate on the 20% of features that matter most: local privacy, inference speed, and local vault indexing. |
| **14. Parkinson's Law** | Smooth scroll pinning limits the inspection journey to an optimal ~200vh runway without unnecessary drag. |
| **15. Peak-End Rule** | Climaxes with the glowing circuit illumination and seamless unpinning into the interactive Amethyst-1 point-cloud simulation. |
| **16. Postel's Law** | Responsive viewport gracefully degrades from desktop multi-trace layout to stacked mobile schematic without loss of telemetry. |
| **17. Serial Position Effect** | Anchors the start with core ingestion inputs and the end with actionable runtime connection CTAs. |
| **18. Tesler's Law** | Runtime complexity (GGUF, IPC sockets, vector indexing) is absorbed into the visual metaphor so the user only sees clean flow. |
| **19. Von Restorff (Isolation) Effect** | The central Amethyst emblem glows with vivid `#873FFF` purple against the neutral off-white `#F7F7F5` backdrop. |
| **20. Zeigarnik Effect** | Progressive trace line illumination and unmasking dot-matrix glyphs prompt the user to continue scrolling to completion. |
| **21. Goal-Gradient Effect** | As the scroll advances past 50%, the acceleration of trace glow and metric appearance intensifies completion desire. |
| **22. Selective Attention** | Electric gradient pulses guide the user's eye from the central core toward the peripheral execution nodes. |
| **23. Sensory Adaptation** | Subtle cursor-tracking displacement in the point cloud keeps the viewer engaged without causing visual fatigue. |
| **24. Weber-Fechner Law** | Color contrast transitions (inactive `#D8DAD5` to active `#18202F`) are tuned for distinct perceptual thresholds. |
| **25. Mental Model** | Aligns with the user's mental model of an integrated circuit / motherboard powering an intelligence engine. |
| **26. Feedback Loop** | Immediate visual hover states, active button press feedback (`scale(0.97)`), and coordinate-sensitive point-cloud reaction. |
| **27. Chunking** | Separates the experience into 3 digestible phases: 1. Schematic Circuit, 2. Bento Proof Card, 3. Engine Showcase. |
| **28. Cognitive Load Theory** | Suppresses extraneous decoration in favor of clear architectural lines, monospace metadata, and whitespace. |
| **29. Visual Hierarchy** | Eye navigates naturally: Center Emblem -> Dot Matrix Headers -> Branching Rails -> Bento Proof -> Sim-1 Headline. |
| **30. Spacing & Pacing** | Carefully calibrated vertical spacing (`h-[220vh]` runway) allows each concept to breathe before transitioning. |

---

## 3. Design System & Geometry Alignment

- **Canvas Background:** `#F7F7F5` / `#F5F6F4` light neutral frame.
- **Structural Blueprint Grid:** `rgba(0, 0, 0, 0.03)` architectural columns and horizontal baseline guides.
- **Central Emblem Node:** `160px × 160px` (desktop), `128px × 128px` (mobile), squircle `rounded-[28px]`, background `#ECEEEA`, border `1px solid rgba(0, 0, 0, 0.08)`, internal `#873FFF` Amethyst emblem.
- **Button & Control Geometry:** Strict `12px` (`rounded-xl`) squircle radius across all buttons and clickable controls. **Zero `rounded-full` pills or circular buttons**, strictly complying with Amethyst design rules.
- **Typography Tokens:**
  - Display Headings: `Montserrat` (`font-heading`, `leading-[1.04]`, `tracking-[-0.035em]`).
  - Body & Testimonials: `Inter` (`font-body`, `text-sm sm:text-base text-neutral-600 leading-relaxed`).
  - Telemetry & Labels: `ui-monospace` (`font-mono text-xs uppercase tracking-wider`).
  - Dot-Matrix Glyphs: Custom 5x7 vector dot grid rendering uppercase ASCII characters, numerals, and symbols.

---

## 4. Component Architecture & Data Flow

```
src/components/sections/SchematicAboutSection.jsx (Master Section)
│
├── src/components/ui/CircuitTraces.jsx (Responsive SVG Splines + Electric Pulses)
│
├── src/components/ui/DotMatrixText.jsx (Vector 5x7 Dot-Matrix Typography Engine)
│
├── src/components/sections/BentoProofCard.jsx (Floating 4-Column Proof & Metric Surface)
│
└── src/components/sections/SimCoreShowcase.jsx (Editorial Display + 60fps 2D Canvas Point Cloud)
```

### 4.1. `DotMatrixText.jsx`
- Accepts `text`, `activeDotsCount` or `scrollProgress`, `dotSize` (e.g. 3px), `gap` (e.g. 2px), and `className`.
- Renders an array of 5x7 dot matrix characters using precomputed font tables for:
  - Letters: `A-Z`, space, period (`.`), hyphen (`-`).
  - Numbers: `0-9`, `%`, `x`.
- Inactive dot color: `#E2E4DE`.
- Active dot color: `#18202F` (deep charcoal obsidian).

### 4.2. `CircuitTraces.jsx`
- Responsive SVG overlay (`viewBox="0 0 1200 600"`, `preserveAspectRatio="xMidYMid meet"`).
- Contains 4 Bezier curves originating from the center emblem corners to horizontal rails:
  - Top Left: Connects to `[ Local Vault ] ●`
  - Top Right: Connects to `● [ IPC Socket ]`
  - Bottom Left: Connects to `[ Terminal ] ●`
  - Bottom Center-Right: Connects to `● [ GGUF Kernel ] ●`
  - Bottom Far-Right: Connects to `● [ Memory ]`
- Scroll-bound animated stroke dashoffset + moving `<linearGradient>` pulse beam traveling outward.

### 4.3. `BentoProofCard.jsx`
- Floating white card (`bg-white rounded-[24px] border border-black/[0.06] shadow-sm p-6 sm:p-8`).
- 4-column responsive layout:
  1. `KEYDATA / RUNTIME` -> Dot-matrix metric `0 bytes` -> "Cloud Egress / 100% Air-Gapped".
  2. `DATA SOVEREIGNTY` -> Testimonial quote: "We can now execute agentic workflows with 100% data sovereignty and zero telemetry leak." — Lead Core Architect.
  3. `GGUF COMPUTE` -> Dot-matrix metric `82 tok/s` -> "Hardware-accelerated local token streaming".
  4. `INTEGRATE` -> Copy: "Connect your local environment. Amethyst ingests, indexes, and executes across vaults in any language." + 12px squircle CTA button.

### 4.4. `SimCoreShowcase.jsx`
- Left: Montserrat heading ("Introducing Amethyst-1 / Our smartest local runtime capable of simulating how agentic code executes").
- Right: HTML5 Canvas 2D interactive point-cloud mesh forming an evolving crystalline neural topology, reacting softly to mouse coordinates with spring-smoothed return.

---

## 5. Scroll Timeline & Physics Specification

- **Total Runway Height:** `h-[220vh]` on desktop, unpinned vertical flow on mobile screens (`<1024px`).
- **Scroll Progress Milestones:**
  - `0.00 - 0.20`: Pin activates. Canvas background architectural grid and central squircle emblem lock into viewport center. Faint inactive dot matrices visible.
  - `0.20 - 0.60`: Traces ignite. Cubic-bezier lines draw outward from center (`strokeDashoffset` 1 -> 0). Moving pulse packets travel toward the rail nodes.
  - `0.40 - 0.80`: Dot-matrix unmasking. The dots of `INGEST. REASON.` and `EXECUTE.` turn from `#E2E4DE` to `#18202F` in sequential cascade.
  - `0.80 - 1.00`: Circuit fully energized with subtle Amethyst `#873FFF` glow. Master container smoothly unlocks/unpins, transitioning the viewport seamlessly into the Bento Proof Card and Sim-1 Engine Showcase.

---

## 6. Verification & Quality Gates

1. **Visual Fidelity:** Matches the attached screenshot in layout balance, dot-matrix styling, and rail aesthetics.
2. **Design System Consistency:**
   - Zero circular pill buttons (all interactive elements use `rounded-xl` 12px squircle).
   - Canvas stays `#F7F7F5`.
   - Fonts use Montserrat (`font-heading`) and Inter (`font-body`).
3. **Performance (Doherty Threshold):**
   - 60fps frame rate during scroll through Lenis.
   - Zero layout thrashing; all scroll animations utilize CSS transforms and SVG stroke offsets.
4. **Mobile Responsiveness:**
   - Graceful collapse to vertical stack on mobile screens (`< 1024px`) without overlapping lines or broken text.

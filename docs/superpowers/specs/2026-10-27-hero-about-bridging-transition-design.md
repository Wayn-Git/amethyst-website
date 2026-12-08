# Design Specification: Hero-to-About Kinetic Bridging Transition for Amethyst

**Date:** 2026-10-27  
**Status:** Approved for Implementation Planning  
**Reference Source:** Guillaume Zhu Portfolio Transition (`big-guillaumezhu-1792934011705-8116.mp4`)  

---

## 1. Overview & Objectives

Implement a seamless, scroll-driven bridging transition between the Amethyst Hero runway and the About section (`HifiAboutSection`).

Inspired by Guillaume Zhu's creative portfolio transition, the animation represents Amethyst bridging personal operating systems and local AI cognition:
1. **Kinetic Text Chorus:** 3-step typographic handoff ("Today" -> "We bridge" -> "the two.").
2. **Dual Sliding Textured Pills:** Left (Warm sunrise coral-violet) and Right (Amethyst purple-indigo) squircle pills sliding inward with tactile film-grain texture.
3. **Pill Fusion:** The two bars meet and merge seamlessly at the screen center behind "the two.".
4. **Full-Bleed Vertical Expansion:** The merged pill blooms vertically from a pill height (~160px) to full viewport height (`100vh`), seamlessly bathing the screen in textured gradient.
5. **Text Strokification & Obsidian Handoff:** Centered text shifts to hollow stroke (`[-webkit-text-stroke:1px_rgba(255,255,255,0.6)]`), then fades out as the textured backdrop transitions smoothly into `#000000` / `#07090E` obsidian for the About section.

---

## 2. Architecture & File Structure

```
src/components/
├── HeroAboutExperience.jsx             # Orchestrates Hero Runway, Bridging Runway, and About Section
└── transitions/
    ├── AtmosphericHorizon.jsx          # Existing atmospheric glow utility
    ├── BridgingTransition.jsx          # New scroll-scrubbed kinetic bridging runway
    └── FilmGrainOverlay.jsx            # Hardware-accelerated SVG fractal noise texture
```

### Component Placement
Mounted inside `src/components/HeroAboutExperience.jsx` directly between the pinned Hero stage runway (`#hero-runway`) and the About section (`#about`).

---

## 3. Motion Choreography & Scroll Milestones

The bridging runway uses a dedicated pinned container (`h-[250vh]` desktop, `h-[220vh]` mobile) tracked with `useScroll`:

| Scroll Range | Visual State | Text Choreography | Pill / Gradient Choreography |
| :--- | :--- | :--- | :--- |
| **0.00 – 0.20** | Stage initialization | **"Today"** centered, glides up and dissolves (`y: 0 -> -36px`, `opacity: 1 -> 0`). | Offscreen pills held at edges. Stage background matches canvas. |
| **0.18 – 0.52** | Inward Glide | **"We bridge"** enters from below (`y: 36px -> 0px`, `opacity: 0 -> 1`), holds briefly, then exits upward (`y: -28px`, `opacity: 0`). | Left pill (`#E84E36` to `#9B30FF`) slides in from `-60vw` to `0vw`. Right pill (`#9B30FF` to `#4F28D9`) slides in from `+60vw` to `0vw`. |
| **0.50 – 0.68** | Fusion / Docking | **"the two."** unmasks in solid white at exact screen center (`opacity: 0 -> 1`, `scale: 0.95 -> 1.0`). | Left and right pills collide and seamlessly lock together at center (`x: 0`). Inner corners dock together forming one wide rounded bar. |
| **0.68 – 0.86** | Vertical Bloom | **"the two."** remains pinned at center. | Fused bar expands vertically: top/bottom insets shrink to `0px`, height scales to `100vh`, border radius interpolates from `24px` to `0px`. Textured grain fills viewport. |
| **0.86 – 1.00** | Strokification & Handoff | **"the two."** morphs to hollow stroke outline (`text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.7)]`), then fades out (`opacity: 1 -> 0`). | Bottom of the textured gradient fades into deep obsidian `#000000`, handing off directly to `HifiAboutSection`. |

---

## 4. Visual Styling & Color Tokens

### 4.1 Gradient Palette
- **Left Pill:** Warm Coral to Twilight Violet
  `linear-gradient(135deg, #E84E36 0%, #FF5E3A 45%, #9B30FF 100%)`
- **Right Pill:** Signature Amethyst Violet to Deep Indigo
  `linear-gradient(135deg, #9B30FF 0%, #873FFF 50%, #4F28D9 100%)`
- **Full Bloom Gradient:**
  `linear-gradient(160deg, #E84E36 0%, #FF5E3A 20%, #9B30FF 55%, #873FFF 80%, #07090E 100%)`

### 4.2 Film Grain Texture
- Embedded base64 SVG fractal noise with `feTurbulence` (type `fractalNoise`, baseFrequency `0.85`, numOctaves `3`).
- Blended with `mix-blend-overlay` at `opacity-25` to `opacity-30` for physical paper/film grain feel without performance penalty.

### 4.3 Typography
- **Font Family:** `Montserrat, sans-serif` (`font-heading`)
- **Sizes:**
  - Desktop: `clamp(3rem, 6.5vw, 6rem)`
  - Mobile: `clamp(2rem, 8vw, 3.5rem)`
- **Weight:** `500` / `600`
- **Tracking:** `-0.03em`

---

## 5. Responsive Behavior
- **Desktop (>= 1024px):** Runway `h-[250vh]`, pill height `160px`, rounded squircle radius `28px`.
- **Mobile (< 1024px):** Runway `h-[210vh]`, pill height `110px`, rounded squircle radius `20px`. Text scaled cleanly to prevent wrapping.

---

## 6. Verification Criteria
1. **Scroll Synchronization:** 60fps butter-smooth scrubbing via Lenis on desktop and mobile.
2. **Seam-Free Collision:** The left and right pills merge without visible gaps or layout jitter.
3. **Smooth Vertical Expansion:** Expansion from pill to full-bleed screen is fluid with zero layout shift.
4. **Color Transition:** Final frame matches `#000000` of `HifiAboutSection` seamlessly.

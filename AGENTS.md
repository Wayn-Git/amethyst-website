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
- **Interactive Buttons:** `12px` (`rounded-xl` squircle) across ALL buttons, CTAs, and interactive controls. Never use `rounded-full` pills or circular buttons.
- **Indicators & Micro-Badges:** Subtle squircle dashes (`rounded-[2px]`) or squircle tags (`rounded-md`). Never use circular dot indicators (`rounded-full w-2 h-2`, `●`, pulsing circles).
- **Footer Architecture:** Full-width container (`w-full`) with rounded top only (`rounded-t-[40px] sm:rounded-t-[56px] lg:rounded-t-[64px] rounded-b-none`). Interior buttons must strictly use `rounded-xl`.
- **Wireframe & Skeleton Philosophy:** Minimalist grey architectural skeletons (`bg-neutral-100`, `border-black/[0.06]`, subtle shimmer, squircle layout grids) instead of mock videos or generic illustrations.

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

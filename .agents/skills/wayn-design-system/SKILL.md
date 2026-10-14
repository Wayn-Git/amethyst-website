---
name: wayn-design-system
description: Use when building, styling, modifying, or reviewing UI components, layouts, buttons, indicators, animations, or wireframes in projects designed by wayn
---

# Wayn Design System & UI Philosophy

## Overview

A clean, architectural, squircle-based design system that replaces generic "vibe-coded" tropes (pill buttons, circular dot indicators, generic stock videos) with disciplined 12px squircle geometry, architectural grey wireframe skeletons, and calibrated natural canvas tones.

## When to Use

Use this skill whenever you are:
- Creating or editing buttons, tags, pills, or modal triggers
- Designing indicators, active state badges, or scrubbers
- Building feature demonstrations, product previews, or UI mockups
- Styling footers, navbars, or section transitions
- Reviewing code for visual consistency or brand compliance

**When NOT to use:**
- Backend-only code, database migrations, or CLI tools without any visual interface.

---

## Core Rules & Design Principles

### 1. Button Geometry: Unified 12px Squircle (`rounded-xl`)

Every interactive button, icon container, modal dismissal trigger, and action element MUST share the same curvature: **`rounded-xl` (12px / 0.75rem)**.

- **Prohibited:** `rounded-full` pills or circular buttons for CTAs, close icons, or navigation controls.
- **Rule:** If it is clickable as a primary, secondary, or icon action, it is `rounded-xl`.

```tsx
// ❌ WRONG: Mismatched roundness or pill buttons
<button className="rounded-full px-6 py-3 bg-[#18202F] text-white">
  Discover Amethyst
</button>
<button className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center">
  <X className="w-4 h-4" />
</button>

// ✅ CORRECT: Unified rounded-xl squircle geometry
<button className="rounded-xl px-6 py-3.5 bg-[#18202F] text-white text-xs font-mono uppercase tracking-wider">
  Discover Amethyst
</button>
<button className="w-8 h-8 rounded-xl bg-neutral-100 flex items-center justify-center">
  <X className="w-4 h-4" />
</button>
```

### 2. Indicator & Badge Geometry: Squircle Dashes (Zero Circular Dots)

Never use circular dot indicators. Round dots look noisy and break the architectural structure.

- **Prohibited:** Circular indicators (`rounded-full w-2 h-2`, `●`, ping circles).
- **Rule:** Use subtle rectangular squircle dashes (`rounded-[2px]`), vertical squircle bars, or compact rounded rectangles (`rounded-md`).

```tsx
// ❌ WRONG: Circular dot indicator
<div className="flex items-center gap-2">
  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
  <span>Live Status</span>
</div>

// ✅ CORRECT: Architectural squircle dash / bar
<div className="flex items-center gap-2">
  <span className="w-2 h-2 rounded-[2px] bg-emerald-500 animate-pulse" />
  <span>Live Status</span>
</div>
```

### 3. Skeletons Over Videos / Generic Mockups

Never use generic placeholder videos, stock animations, or "vibe-coded" widgets with blinking novelty lights.

- **Rule:** When demonstrating software, terminal tools, or desktop workflows, build clean, architectural grey wireframe skeletons (`bg-neutral-100`, `border-black/[0.06]`, subtle shimmer, squircle layout grids).
- **Aesthetic:** Minimalist wireframe title bars, rail columns, and content bars in calm neutrals (`neutral-200`, `neutral-300`).

### 4. Color Harmonies & Canvas Palette

| Role | Color Value | Description & Purpose |
| :--- | :--- | :--- |
| **Canvas Background** | `#F7F7F5` / `#EDEDEA` | Light off-white frame behind cards; zero dark flash on reload |
| **Dark Obsidian** | `#0E131F` / `#18202F` | Deep dark obsidian surrounding framed screens & primary buttons |
| **Brand Purple Accent** | `#873FFF` / `#7C3AED` | Primary brand purple for logos, active indicators, and accents |
| **Border Subtlety** | `border-black/[0.06]` | Crisp hairline borders; never heavy dark strokes on light canvas |

- **Prohibited:** Muddy beiges (`#F1F0E9`), blinding hospital white canvas backgrounds, or oversaturated generic primary colors.

### 5. Footer Architecture: Full-Width with Rounded Top Only

- The footer must span the **full page width** (`w-full`).
- Top edge must have prominent smooth curvature: `rounded-t-[40px] sm:rounded-t-[56px] lg:rounded-t-[64px]`.
- Bottom edge must be flat: `rounded-b-none`.
- All buttons inside the footer must strictly be `rounded-xl`.

### 6. Animation Timing & Hero Sequence Orchestration

- **Zero Flash on Load:** The initial page canvas must render on `#F7F7F5`.
- **Opening Animation Shield:** The navigation bar and floating contents HUD must remain completely invisible (`opacity: 0`, `pointer-events-none`) until the hero clip-path blooming animation finishes (`> 2000ms`).
- **Easing Physics:** Use authentic exponential curves (`cubic-bezier(0.85, 0, 0.15, 1)` or `[0.16, 1, 0.3, 1]`) for layout expansions.

### 7. Authentic Icons Only

- Always source SVGs from authentic brand repositories or [thesvg.org](https://thesvg.org/).
- Never use cartoonish or makeshift icon paths.

---

## Quick Reference

| Element | Tailwind Class | Forbidden Form |
| :--- | :--- | :--- |
| **Primary Buttons** | `rounded-xl px-6 py-3.5` | `rounded-full px-6 py-3.5` |
| **Icon / Arrow Buttons** | `w-11 h-11 rounded-xl` | `w-11 h-11 rounded-full` |
| **Close / Dismiss Buttons** | `w-7 h-7 rounded-xl` | `w-7 h-7 rounded-full` |
| **Step / Scrubber Dots** | `h-1.5 rounded-[2px]` | `h-1.5 rounded-full` |
| **Active Indicators** | `w-2 h-2 rounded-[2px]` | `w-2 h-2 rounded-full` |
| **Status Micro-Badges** | `rounded-md px-2.5 py-1` | `rounded-full px-2.5 py-1` |
| **Footer Frame** | `rounded-t-[40px] lg:rounded-t-[64px] rounded-b-none` | `rounded-[32px] mx-4` (floating card) |
| **Card Containers** | `rounded-2xl` or `rounded-[20px]` | Sharp square corners |

---

## Common Rationalizations & Red Flags

| Rationalization | Reality |
| :--- | :--- |
| *"Pill buttons (`rounded-full`) feel friendlier."* | No. Pill buttons violate the squircle geometry of the design system. All buttons must be `rounded-xl`. |
| *"Circle dots are standard for pagination and carousels."* | No. The user specifically disallows circular indicators. Use `rounded-[2px]` squircle dashes or vertical bars. |
| *"A stock video gives the demo section more motion."* | No. Stock videos look cheap and vibe-coded. Clean grey wireframe skeletons look professional and engineered. |
| *"The footer can float with margin like the other cards."* | No. The footer must span `w-full` with `rounded-t-[64px]` and flat bottom `rounded-b-none`. |
| *"Showing the navbar immediately lets users navigate faster."* | No. Showing the navbar during the hero animation breaks the opening cinematic bloom. Keep it hidden until the hero settles. |

## Red Flags - STOP and Replace

- Any occurrence of `<button className="... rounded-full ...">`
- Any indicator dot defined as `<span className="... rounded-full ...">`
- Any video placeholder in place of an architectural wireframe skeleton
- Any footer that has margins on desktop instead of spanning `w-full`

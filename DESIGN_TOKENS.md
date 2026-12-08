# Amethyst Design Tokens

This document records the enforced design tokens for typography, sizing, colors, and radii. All values are declared in `@theme` in `src/index.css` and enforced in CI via `scripts/audit-design.mjs --check`.

---

## 1. Typography Tokens

### Font Families
- **Display / Headings (`font-heading`):** Montserrat (`--font-heading`). Used for editorial display headlines, section titles, and bento card headers.
- **Body / Interface (`font-body`):** Inter (`--font-body`). Used for paragraphs, explanations, and readable UI copy.
- **Monospace / Code (`font-mono`):** JetBrains Mono (`--font-mono`). Used for badges, tags, metrics, and terminal elements.

### Font Weights
Strictly collapsed to 4 standard steps:
- **`font-normal` (400):** Body copy, descriptions, standard labels.
- **`font-medium` (500):** Navigation links, section subtitles.
- **`font-semibold` (600):** Interactive button labels, bento titles.
- **`font-bold` (700):** Display headings, statistics, strong emphasis.
- *(Exception: `font-extrabold` (800) is reserved exclusively for the navigation logo wordmark).*

### Size Scale
| Token | Value | Target Usage |
| :--- | :--- | :--- |
| `text-micro` | `11px` | Micro tags, status badges, scrubber step indicators |
| `text-xs` | `12px` | Small secondary descriptions, helper notes |
| `text-sm` | `13px` | Compact body text, card descriptions |
| `text-base` | `14px` | Standard interface copy, input labels |
| `text-body` | `16px` | Reading paragraphs, feature lead sentences |
| `text-lg` | `18px` | Subtitles, bento card titles |
| `text-xl` | `20px` | Card headers, modal titles |
| `text-2xl` | `24px` | Prominent highlights, pricing tiers |
| `text-3xl` | `30px` | Section titles on mobile |
| `text-4xl` | `36px` | Section display titles |
| `text-5xl` | `48px` | Large section headers |
| `text-display-sm` | `clamp(1.75rem, 3vw, 2.25rem)` | Fluid subsection display headers |
| `text-display-md` | `clamp(2.25rem, 4vw, 3rem)` | Fluid section headers |
| `text-display-lg` | `clamp(2.75rem, 5vw, 3.75rem)` | Fluid large display headlines |
| `text-display-xl` | `clamp(3.5rem, 6.5vw, 5rem)` | Fluid massive numbers & impact headlines |
| `text-display-hero` | `clamp(2.5rem, 5.5vw, 5.2rem)` | Hero H1 headline (maintains 2-line rule) |
| `text-display-wordmark` | `clamp(6rem, 16vw, 16rem)` | Footer background brand wordmark |

---

## 2. Radius Tokens

All buttons, actions, cards, and indicators adhere to Wayn squircle geometry:
| Token | Value | Intended Usage |
| :--- | :--- | :--- |
| `rounded-indicator` | `2px` | Squircle status dashes, audio bars, progress tracks (replaces dots) |
| `rounded-tag` | `6px` | Micro tags, status chips, compact labels |
| `rounded-control` | `12px` | **All interactive buttons**, CTAs, close icons, input boxes |
| `rounded-card` | `20px` | All bento cards, feature panels, hero stage frame |
| `rounded-t-footer-top` | `40px` | Top edge curvature for full-width footer |

*Rule:* `rounded-full` pills and circle buttons are prohibited. `rounded-full` is only permitted for true background ambient radial glow blur discs.

---

## 3. Color Tokens

### Brand Purples
- **`brand` (`#873FFF`):** The single primary brand purple.
- **`brand-hover` (`#752FE6`):** Hover state for interactive brand elements.
- **`brand-active` (`#5E17EB`):** Active / pressed state.
- **`brand-tint` (`#C4B5FD`):** Primary purple tint for badges and secondary highlights.
- **`brand-tint-light` (`#E9D5FF`):** Soft pastel lavender tint.

### Canvas & Surface
- **`canvas` (`#F7F7F5`):** Primary off-white canvas frame.
- **`canvas-subtle` (`#EFECE6`):** Secondary warm neutral background for subtle panels.
- **`ink` (`#181F2F`):** Primary dark charcoal body copy and screen borders.
- **`ink-muted` (`#5A6275`):** Secondary muted copy.
- **`surface` (`#181F2F`):** Standard dark button and card surfaces.
- **`surface-hover` (`#121622`):** Dark button hover state.
- **`surface-raised` (`#242A38`):** Raised floating cards and popovers.
- **`obsidian` (`#0E131F`):** Deep obsidian outer page and footer backdrop.

### Accent Lime
- **`lime` (`#D5F278`):** High-contrast circular action indicator and arrow CTA accent.
- **`lime-hover` (`#C5E660`):** Hover state for lime elements.

### Status & Chrome Tokens
- **`status-success` (`#10B981` / emerald):** Live status, health, successful sync.
- **`status-warning` (`#F59E0B` / amber):** Warning, waiting, pending.
- **`status-error` (`#EF4444` / red):** Error, air-gap, disconnected.
- **`status-info` (`#3B82F6` / blue):** Info, system notification.
- **`chrome-red` / `chrome-yellow` / `chrome-green`:** Terminal window OS chrome dots.

---

## 4. Enforcement & CI Verification

Run the design token verification check:
```bash
npm run audit:check
```
Any arbitrary `text-[...]`, `rounded-[...]`, or unauthorized `bg/text/border-[#...]` classes will fail the audit and prevent merging.

# Amethyst Pricing Section — Design Specification

**Document:** `docs/superpowers/specs/2026-10-17-pricing-section-design.md`  
**Date:** 2026-10-17  
**Status:** Approved for Implementation Planning  
**Target Path:** Architectural  

---

## 1. Executive Summary & Goals

This specification details the creation and integration of a dedicated, high-aesthetic **Pricing** section for Amethyst. The design presents Amethyst's **Cloud Agent Infrastructure** offerings (Browser automation runners, proxy bandwidth, captcha solving engine, dedicated cloud clusters), aligning directly with the user's reference mockup and design specifications.

### Key Objectives
1. **Accurate Infrastructure Tiers**: Present 4 clear tiers: **Hobby** (Free / $10 credits), **Developers** (Recommended · $99/mo), **Startups** ($499/mo), and **Enterprise** (Custom).
2. **Dedicated Full-Page Deck Experience**: Integrate into [App.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/App.jsx) and [Navbar.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/components/Navbar.jsx) as a top-level deck view (`activeSection === 'pricing'`, URL hash `#pricing`) with smooth slide transitions matching `MeetTheTeam`.
3. **Pryzm-Inspired Atmosphere**: Dark obsidian canvas (`#0A0D16` / `#0E131F`) with procedural SVG film grain, subtle cyan/purple ambient light blooms, and stylized dithered pixel artwork.
4. **Strict Design System Compliance**: Strictly adhere to [AGENTS.md](file:///home/wayne/Documents/GitHub/amethyst-website/AGENTS.md) and [wayn-design-system](file:///home/wayne/Documents/GitHub/amethyst-website/.agents/skills/wayn-design-system/SKILL.md) — 100% `rounded-xl` (12px) squircle button curvature, squircle indicators/badges, Montserrat headings, and Inter body text.

---

## 2. Navigation, Routing & State Orchestration

### 2.1 Navigation Bar Updates ([Navbar.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/components/Navbar.jsx))
- In `navLinks`, add `{ label: 'Pricing', section: 'pricing' }` between *Contents* and *Meet The Team*.
- When `currentSection === 'pricing'`, render the active state squircle dash (`w-2 h-2 rounded-[2px] bg-[#873FFF]`).
- Smoothly close the navigation menu popover upon selecting Pricing and trigger `onNavigate('pricing')`.

### 2.2 Application Root Updates ([App.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/App.jsx))
- **URL Synchronization**:
  - Detect `#pricing` on load: `initialSection = window.location.hash === '#pricing' ? 'pricing' : ...`
  - Update `window.history.replaceState` when switching sections: `#pricing`, `#team`, or clean URL for home.
  - Listen for browser `popstate` to handle back/forward navigation between `#pricing`, `#team`, and home.
- **Section Deck Rendering**:
  - Update `renderSection(sectionId)`:
    - `'home'`: Full landing page flow.
    - `'team'`: `<MeetTheTeam onBackHome={() => handleNavigate('home')} />`.
    - `'pricing'`: `<PricingSection onBackHome={() => handleNavigate('home')} />`.
  - Connect with [SectionTransition.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/components/SectionTransition.jsx) for physical deck slide animations (`[0.16, 1, 0.3, 1]`, `PACE = 1.25`).

---

## 3. Visual Aesthetic & Background Architecture (Pryzm Inspired)

### 3.1 Pryzm Gallery Elements
- **Canvas Hue**: `#0A0D16` deep obsidian background.
- **Procedural Film Grain Filter**:
  ```svg
  <svg className="pointer-events-none absolute inset-0 z-50 size-full opacity-[0.06] mix-blend-soft-light">
    <filter id="pryzm-grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#pryzm-grain)" />
  </svg>
  ```
- **Ink Facet & Mesh Bloom**: Subtle radial gradients in corners and behind the primary card headers:
  - Cyan aura behind Developers card: `radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)`.
  - Amber aura behind Startups card: `radial-gradient(circle, rgba(250,204,21,0.10) 0%, transparent 70%)`.
  - Brand purple ambient light: `radial-gradient(ellipse at 50% -10%, rgba(135,63,255,0.15) 0%, transparent 60%)`.

### 3.2 Stylized Dithered Visuals
Each pricing tier features a custom high-fidelity dithered pixel banner capturing the aesthetic of the reference screenshot:
- **Hobby**: Monochrome grey dithered scene of an engineer at a laptop with headphones.
- **Developers**: Vibrant cyan/teal dithered scene of two engineers collaborating at a multi-monitor workstation.
- **Startups**: Warm yellow/gold dithered scene of a collaborative team in a futuristic hardware/software lab.

---

## 4. Pricing Tiers & Interaction Details

### 4.1 Billing Frequency Toggle
- Interactive switch toggling between **Monthly** and **Annually**.
- Clearly highlights **"Annually (Save 20%)"** with a distinct squircle badge.
- Shows both the discounted monthly rate and the billed annual sum to ensure transparency.

| Tier | Monthly Rate | Annual Rate (Save 20%) | Annual Total | Key Quota / Focus |
| :--- | :--- | :--- | :--- | :--- |
| **Hobby** | Free ($10 Credits/mo) | Free ($10 Credits/mo) | $0 | 100 Browser Hours |
| **Developers** (Recommended) | $99 / mo | $79 / mo | $948 / year | 1,238 Browser Hours, 12 GB Proxy, 28k Captchas |
| **Startups** | $499 / mo | $399 / mo | $4,788 / year | 9,980 Browser Hours, 166 GB Proxy, 166k Captchas |
| **Enterprise** | Custom | Custom (Volume discount) | Custom | Unlimited sessions, Dedicated cluster, Custom SLA |

### 4.2 Card Layout & Alignment Rules
- **Desktop (3 Columns)**:
  - Hobby (Left) | Developers (Center - Highlighted) | Startups (Right).
- **Mobile (1 Column)**:
  - Developers card is ordered first (`order-first` or top on mobile) so the recommended tier is never buried.
- **Vertical Alignment**:
  - Plan name, price display, billing period label, and primary CTA buttons share fixed, matching heights across all 3 cards.
- **Visual Distinction for Developers Tier**:
  - Cyan title text (`text-[#38BDF8]`).
  - Elevated squircle container with cyan hairline glow (`border-sky-400/40 shadow-[0_0_40px_rgba(56,189,248,0.12)]`).
  - Squircle badge: `"MOST POPULAR"` (`bg-sky-500/15 text-sky-400 border border-sky-400/30 rounded-md font-mono text-[10px] px-2 py-0.5`).
  - Cyan CTA button: `bg-[#38BDF8] hover:bg-[#00D2FF] text-[#0A0D16] font-semibold`.

### 4.3 Feature Line Items ("Everything in previous, plus")
- Higher plans begin with `"Everything in previous plan, plus:"` to make upgrade paths immediately clear.
- All checklist items use squircle checkmarks (`rounded-[4px] bg-white/10 text-white` with checkmark icon), strictly avoiding circular dots.

---

## 5. Enterprise Section & Expandable Comparison Table

### 5.1 Enterprise Container
- Positioned below the 3 tier cards.
- Full-width dark squircle container (`rounded-2xl bg-white/[0.03] border border-white/[0.08] p-8 sm:p-10`).
- Headline: *"Enterprise"*, Subtitle: *"Spin up thousands of browser sessions on the cloud."*
- CTA button: `rounded-xl px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/10` (*"Talk to the founders"*).
- Grid of 6 enterprise highlights:
  - Custom Pricing
  - Higher Limits
  - Discounted Rates
  - Dedicated Clusters & APIs
  - Higher Session Concurrency
  - SOC2 Compliance & Custom SLA

### 5.2 Expandable Comparison Matrix
- Triggered by clicking *"detailed pricing breakdown ↗"* or the bottom accordion toggle.
- Accordion smoothly expands with `AnimatePresence` and Framer Motion layout animations.
- Comparison Categories:
  1. **Browser Compute & Execution**: Concurrency limits, max session duration, headless/headful mode, persistent contexts.
  2. **Anti-Bot & Stealth Engine**: Cloudflare Turnstile auto-solve, reCAPTCHA v2/v3, hCaptcha, residential proxy pool, fingerprint randomization.
  3. **Network & Proxies**: Included bandwidth, custom proxy integration, geo-targeting (195+ countries), sticky IP sessions.
  4. **Developer Experience & APIs**: Puppeteer/Playwright SDK drop-in, live debugger WebSocket, live video recordings, audit logs.
  5. **Support & Operations**: Discord community, priority support, dedicated Slack channel, 99.99% uptime SLA.

---

## 6. Strict Design System Checklist

- [x] **Buttons**: Every button uses `rounded-xl` (12px). Absolutely no `rounded-full` pills.
- [x] **Indicators**: Squircle badges (`rounded-md`) and squircle dashes (`rounded-[2px]`). No `rounded-full` dots.
- [x] **Fonts**: Headings in Montserrat (`font-heading`), body in Inter (`font-body`), badges in Monospace (`font-mono`).
- [x] **Footer**: Full-width container with `rounded-t-[40px] sm:rounded-t-[64px]` and `rounded-b-none`.
- [x] **Animations**: Uses `reveal.js` easing `[0.16, 1, 0.3, 1]` and `PACE = 1.25` for scroll reveals.

---

## 7. Verification & Acceptance Criteria

1. **Routing**: Clicking "Pricing" in Navbar navigates to `#pricing`, updates browser URL, and slides in smoothly. Pressing Back in browser returns to Home.
2. **Interactive Toggles**: Toggling Monthly / Annual updates prices dynamically with animated number counters and displays annual billing totals.
3. **Comparison Matrix**: Expand/collapse animation functions cleanly without layout glitches.
4. **Visual Fidelity**: Dither graphics, grain filter, and dark glowing accents render crisply across desktop, tablet, and mobile breakpoints.
5. **Lint & Build**: `npm run build` and `npm run lint` succeed with zero errors.

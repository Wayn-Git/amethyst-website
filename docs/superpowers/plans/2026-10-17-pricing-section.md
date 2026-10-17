# Pricing Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a high-aesthetic, dedicated Amethyst Cloud Agent Infrastructure Pricing page view (`#pricing`) with interactive monthly/annual toggles, highlighted recommended tier, Pryzm-inspired dark textures, dithered visuals, and expandable feature comparison matrix.

**Architecture:** Build a dedicated top-level page view component `PricingSection.jsx` coordinated with `SectionTransition.jsx` and `App.jsx` through `#pricing` URL hash synchronization. Incorporate reusable dithered visual components, stateful billing calculations, and squircle geometric controls meeting the Wayn design system.

**Tech Stack:** React 19, Motion (`motion/react` & `framer-motion`), Tailwind CSS v4, Lucide React icons, Lenis smooth scrolling.

**Spec:** [docs/superpowers/specs/2026-10-17-pricing-section-design.md](file:///home/wayne/Documents/GitHub/amethyst-website/docs/superpowers/specs/2026-10-17-pricing-section-design.md)

## Global Constraints

- **Button Curvature**: All interactive buttons, action triggers, and icon buttons MUST use `rounded-xl` (12px squircle). Prohibited: `rounded-full` pills or circular buttons.
- **Indicators & Badges**: Subtle squircle dashes (`rounded-[2px]`) or squircle tags (`rounded-md`). Prohibited: circular dot indicators (`rounded-full w-2 h-2`, `●`).
- **Typography**: Headings in Montserrat (`font-heading`), body in Inter (`font-body`), micro-labels in Monospace (`font-mono`).
- **Color Tokens**: Obsidian background `#0A0D16` / `#0E131F`, Cyan `#38BDF8`, Yellow `#FACC15`, Brand Purple `#873FFF`, Hairline borders `border-white/[0.08]`.
- **Transitions**: Follow `reveal.js` physics: `[0.16, 1, 0.3, 1]`, `PACE = 1.25`.

## Review Focus

1. **Hash Routing Direct Load**: Loading the page directly at `/#pricing` must render the pricing view without flashing the home screen or breaking Lenis scroll.
2. **Back/Forward History Navigation**: Pressing browser Back button while on `#pricing` must transition back to the home section seamlessly.
3. **Billing Calculation State**: Toggling Annually (Save 20%) must correctly update Developers ($79/mo, billed $948/yr) and Startups ($399/mo, billed $4,788/yr) while leaving Hobby at Free ($0).
4. **Mobile Responsive Hierarchy**: On viewports `< 768px`, the recommended Developers card must be displayed at the top or clearly highlighted so it is never buried below Hobby.
5. **Expandable Comparison Matrix**: Toggling the feature breakdown must animate smoothly without layout jank or clipping nested rows.

---

### Task 1: Navigation Bar & Hash Routing Synchronization

**Files:**
- Modify: `src/components/Navbar.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `onNavigate(targetSection)` from `App.jsx`
- Produces: `currentSection === 'pricing'` active route, `#pricing` URL hash support, and back-to-home handler

- [ ] **Step 1: Update `navLinks` in `src/components/Navbar.jsx`**
  Add `{ label: 'Pricing', section: 'pricing' }` to `navLinks` array between `Contents` and `Meet The Team`.
  Ensure active squircle indicator (`w-2 h-2 rounded-[2px] bg-[#873FFF]`) renders when `currentSection === 'pricing'`.

- [ ] **Step 2: Update hash synchronization and section routing in `src/App.jsx`**
  - Update `initialSection` logic to check `window.location.hash === '#pricing' || search.get('section') === 'pricing'`.
  - Update `useEffect` hash sync to replace state with `#pricing` when `activeSection === 'pricing'`.
  - Update `popstate` event listener to set `activeSection('pricing')` when `window.location.hash === '#pricing'`.
  - Update `renderSection` to return a placeholder `<div id="pricing-root">Pricing View</div>` when `sectionId === 'pricing'`.

- [ ] **Step 3: Verify routing and hash switching**
  Run: `npm run build`
  Verify that visiting `#pricing` triggers the pricing view branch without errors.

- [ ] **Step 4: Commit**
  ```bash
  git add src/components/Navbar.jsx src/App.jsx
  git commit -m "feat(nav): add pricing route and hash navigation support"
  ```

---

### Task 2: Pryzm-Inspired Atmosphere & Dither Visual Artwork

**Files:**
- Create: `src/components/ui/PricingDitherVisuals.jsx`

**Interfaces:**
- Consumes: None (pure presentation components)
- Produces:
  - `PryzmGrainOverlay()`: Procedural SVG turbulence film grain component
  - `DitherHobbyVisual()`: Monochrome silver/grey retro dithered laptop developer scene
  - `DitherDeveloperVisual()`: Vibrant cyan dithered dual-monitor hacker setup
  - `DitherStartupVisual()`: Warm amber/gold dithered collaborative engineering lab

- [ ] **Step 1: Implement `PricingDitherVisuals.jsx`**
  Create SVG/canvas-styled procedural dither components for Hobby, Developers, and Startups.
  Apply tailored color palettes:
  - Hobby: Slate/Monochrome `#94A3B8` / `#64748B` on `#0E131F`
  - Developers: Cyan/Sky `#38BDF8` / `#00D2FF` on `#081426`
  - Startups: Solar Gold/Amber `#FACC15` / `#EAB308` on `#1F1A08`
  Include `PryzmGrainOverlay` with `<feTurbulence baseFrequency="0.75" />` and `mix-blend-soft-light`.

- [ ] **Step 2: Verify component compiles**
  Run: `npm run lint`
  Verify zero syntax or export errors.

- [ ] **Step 3: Commit**
  ```bash
  git add src/components/ui/PricingDitherVisuals.jsx
  git commit -m "feat(ui): add pryzm grain overlay and tier dither visuals"
  ```

---

### Task 3: Core Pricing Section & Tier Cards with Interactive Billing

**Files:**
- Create: `src/components/PricingSection.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes:
  - `onBackHome`: Callback function returning to Home section
  - `PryzmGrainOverlay`, `DitherHobbyVisual`, `DitherDeveloperVisual`, `DitherStartupVisual`
- Produces:
  - Full-screen pricing experience with:
    - Fixed/sticky Back button (`rounded-xl`)
    - H1 header "Our Pricing"
    - Subtitle with jump link to comparison
    - Squircle billing toggle switch (Monthly vs Annually Save 20%)
    - 3-card pricing grid (Hobby, Developers [Recommended], Startups)
    - Aligned price baselines and `rounded-xl` CTA buttons

- [ ] **Step 1: Create `src/components/PricingSection.jsx` foundation**
  - Implement top bar with back-to-home button (`rounded-xl px-4 py-2 bg-white/10 hover:bg-white/15 text-white font-mono text-xs uppercase`).
  - Implement header section with Montserrat H1 *"Our Pricing"*.
  - Implement billing switch state (`isAnnual`, default `false`).
  - Calculate dynamic prices:
    - Hobby: Free · $10 Credits / mo
    - Developers: Monthly $99/mo, Annual $79/mo (billed $948/yr)
    - Startups: Monthly $499/mo, Annual $399/mo (billed $4,788/yr)
  - Layout the 3 cards in CSS Grid (`grid-cols-1 lg:grid-cols-3`):
    - Ensure Developers card has `order-first lg:order-none` for mobile priority.
    - Give Developers card cyan border glow and `"MOST POPULAR"` squircle badge (`rounded-md font-mono text-[10px]`).
    - Use `rounded-xl` for all CTA buttons ("Start For Free", "Get Started").
    - Render checklist items with squircle checkmarks (`w-4 h-4 rounded-[4px] bg-white/10`).

- [ ] **Step 2: Connect `PricingSection` in `src/App.jsx`**
  Import `PricingSection` and update `renderSection`:
  ```jsx
  if (sectionId === 'pricing') {
    return <PricingSection onBackHome={() => handleNavigate('home')} />;
  }
  ```

- [ ] **Step 3: Verify billing toggle and card layout**
  Run: `npm run build && npm run lint`
  Verify no build errors and check that cards, prices, and toggles calculate correctly.

- [ ] **Step 4: Commit**
  ```bash
  git add src/components/PricingSection.jsx src/App.jsx
  git commit -m "feat(pricing): build core pricing cards and annual billing toggle"
  ```

---

### Task 4: Enterprise Banner & Expandable Feature Matrix Table

**Files:**
- Modify: `src/components/PricingSection.jsx`

**Interfaces:**
- Consumes: `PricingSection` state (`isAnnual`)
- Produces:
  - Full-width Enterprise card below the 3 tier cards
  - Collapsible/expandable detailed comparison table
  - Footer integration

- [ ] **Step 1: Add Enterprise Card to `src/components/PricingSection.jsx`**
  - Full-width dark obsidian card (`rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 sm:p-10`).
  - Title: *"Enterprise"* with subtitle *"Spin up thousands of browser sessions on the cloud."*
  - CTA Button: `rounded-xl px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/10` (*"Talk to the founders"*).
  - 6-item feature grid with squircle checkmarks.

- [ ] **Step 2: Add Expandable Comparison Matrix Table**
  - Accordion trigger with animated chevron: *"Detailed specifications & limits breakdown"*.
  - Smooth animation with `motion/react`.
  - Comprehensive feature matrix covering:
    - **Cloud Runtime**: Concurrent sessions (5 / 25 / 100 / Unlimited), session timeout, headless & headful debugger.
    - **Network & Proxies**: Included bandwidth (1GB / 12GB / 166GB / Custom), residential proxy pool, sticky IP sessions.
    - **Anti-Bot Solvers**: Turnstile, reCAPTCHA, hCaptcha, fingerprint rotation.
    - **Developer APIs**: Puppeteer/Playwright drop-in, WebSocket logs, video recording.
    - **Support & SLAs**: Community, Discord, Dedicated Slack, 99.99% uptime SLA.

- [ ] **Step 3: Integrate Footer in `PricingSection.jsx`**
  Add `<Footer onNavigateHome={onBackHome} />` at the bottom of the section with full width and `rounded-t-[40px] sm:rounded-t-[64px]`.

- [ ] **Step 4: Verify build and accordion animation**
  Run: `npm run build && npm run lint`
  Verify zero errors.

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/PricingSection.jsx
  git commit -m "feat(pricing): add enterprise banner, expandable comparison matrix, and footer"
  ```

---

### Task 5: Design Polish, Responsive Verification & End-to-End Testing

**Files:**
- Modify: `src/components/PricingSection.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: Complete pricing experience
- Produces: Fully polished, accessible, responsive section ready for production

- [ ] **Step 1: Verify design system compliance**
  - Audit all `<button>` tags: ensure every button is `rounded-xl` (12px).
  - Audit indicators: ensure zero circular dots (`rounded-full w-2 h-2`).
  - Audit typography: headings use `font-heading` (Montserrat), body uses `font-body` (Inter).
  - Audit borders: hairline borders `border-white/[0.08]` and subtle glowing accents.

- [ ] **Step 2: Verify responsive behavior on mobile & desktop**
  - Check desktop grid (3 balanced cards, aligned button and price baselines).
  - Check tablet and mobile viewports (stacking order, font scaling, touch targets).

- [ ] **Step 3: Run full production build and lint test**
  Run: `npm run lint && npm run build`
  Ensure output is clean with 0 errors.

- [ ] **Step 4: Commit**
  ```bash
  git add -A
  git commit -m "chore(pricing): finalize design system compliance, responsiveness, and animations"
  ```

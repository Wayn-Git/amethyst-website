# Download Experience & Dedicated Downloads Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recreate the Discord-inspired download touchpoints for Amethyst: a cosmic bottom banner for the home page ("YOU CAN'T SCROLL ANYMORE. BETTER GO BUILD." with bot crew) and a dedicated full-page exploration downloads portal (`DownloadsSection.jsx`), adhering to the 30 Laws of UX and Wayn Design System.

**Architecture:** A layered SVG bot crew component powers the visual anchor of the home banner; an OS-detecting CTA provides instant binary access with dropdown fallbacks; a dedicated `DownloadsSection` is mounted through `SectionTransition` in `App.jsx` with route `#download`, offering rich platform showcases (Desktop, Mobile, CLI/Server, Experimental) and smooth 60fps animations.

**Tech Stack:** React 19, Tailwind CSS v4, Motion / Framer Motion, Lucide React, Lenis smooth scrolling.

**Spec:** `docs/superpowers/specs/2026-10-29-download-experience-and-page-design.md`

## Global Constraints

- All interactive buttons MUST use `rounded-xl` (12px squircle), never `rounded-full` pills.
- All indicators and active markers MUST use `rounded-[2px]` or `rounded-md`, never circular dots (`rounded-full w-2 h-2`).
- Frame rate target is sub-16ms (60fps) using GPU compositor transforms (`translate3d`, `scale`).
- Canvas palette: `#0A0D18` / `#0E131F` dark obsidian for starry night stages, `#F7F7F5` for canvas frame, `#873FFF` for Amethyst purple accents.
- Strict compliance with all 30 Laws of UX as detailed in the spec.

## Review Focus

1. **OS detection edge cases**: When User-Agent is obscure or headless, gracefully default to macOS Universal with clear selector dropdown.
2. **Clipboard write failure**: When `navigator.clipboard` is restricted (e.g. non-HTTPS iframe), provide graceful fallback without throwing.
3. **Route switching memory & scroll**: Switching between Home and Downloads preserves scroll position and cleans up RAF timers.
4. **Touch target sizing**: On mobile screens, ensure all platform tabs, dropdown buttons, and copy triggers maintain minimum 44x44px hitboxes (Fitts's Law).
5. **No layout reflow on animation**: Bot crew idle float and card entrance animations use GPU compositor transforms only.

---

### Task 1: Cybernetic Bot Crew Vector Component (`BotCrewIllustration.jsx`)

**Files:**
- Create: `src/components/ui/BotCrewIllustration.jsx`

**Interfaces:**
- Produces: `export default function BotCrewIllustration({ className })`

- [ ] **Step 1: Create `BotCrewIllustration.jsx`**
  Implement 5 distinct stylized cybernetic Amethyst bot companions standing along the bottom horizon:
  - Vector Core: central spherical orb with glowing purple iris and magnetic halo ring.
  - Terminal Mech: blocky companion with CRT monospace display and status LED bar.
  - Scout Drone: aerodynamic flyer with hovering propulsion rings.
  - Architect Bot: sleek humanoid silhouette with holographic blueprint wireframe.
  - Mini Sprite: floating micro-agent with expressive gesture antennae.
  Apply continuous subtle floating physics (`motion.div` floating with offset delays, `animate={{ y: [0, -6, 0] }}`).

- [ ] **Step 2: Verify component builds cleanly**
  Run: `npm run build`
  Expected: PASS with 0 errors.

- [ ] **Step 3: Commit**
  ```bash
  git add src/components/ui/BotCrewIllustration.jsx
  git commit -m "feat(ui): add cybernetic bot crew vector illustration component"
  ```

---

### Task 2: Home Bottom Download Banner (`HomeDownloadBanner.jsx`)

**Files:**
- Create: `src/components/sections/HomeDownloadBanner.jsx`

**Interfaces:**
- Consumes: `BotCrewIllustration` from `src/components/ui/BotCrewIllustration.jsx`
- Produces: `export default function HomeDownloadBanner({ onExploreDownloads })`

- [ ] **Step 1: Create `HomeDownloadBanner.jsx`**
  - Implement cosmic night sky background (`#0A0D18`) with glowing nebula gradients and twinkling procedural SVG stars.
  - Headline: *"YOU CAN'T SCROLL ANYMORE. BETTER GO BUILD."* in Montserrat medium display (`font-heading text-3xl sm:text-5xl md:text-6xl text-white`).
  - Subtitle: *"Amethyst runs 100% locally on your machine. Zero cloud lock-in, zero subscription."*
  - Smart OS detection hook (`navigator.userAgent` -> macOS, Windows, Linux) with download CTA (`rounded-xl px-6 py-3.5 bg-white text-[#181F2F] font-mono text-xs uppercase tracking-wider`).
  - Dropdown selector for alternative formats (`.dmg`, `.exe`, `.AppImage`, `.deb`, `.tar.gz`).
  - Secondary CTA: *"Explore All Platforms"* with right arrow triggering `onExploreDownloads()`.
  - Embed `BotCrewIllustration` anchored along the bottom edge with parallax entrance.

- [ ] **Step 2: Verify component builds cleanly**
  Run: `npm run build`
  Expected: PASS with 0 errors.

- [ ] **Step 3: Commit**
  ```bash
  git add src/components/sections/HomeDownloadBanner.jsx
  git commit -m "feat(home): create home bottom download banner with bot crew"
  ```

---

### Task 3: Dedicated Downloads Portal (`DownloadsSection.jsx`)

**Files:**
- Create: `src/components/DownloadsSection.jsx`

**Interfaces:**
- Produces: `export default function DownloadsSection({ onBackHome })`

- [ ] **Step 1: Create `DownloadsSection.jsx`**
  Implement the 5 comprehensive exploration stages:
  1. **Stage 1 (Hero)**:
     - Header bar with Back to Home button (`rounded-xl px-4 py-2 bg-neutral-200/80 hover:bg-neutral-300`).
     - Display title: *"DOWNLOAD AMETHYST WHEREVER YOU BUILD"*.
     - Auto-detected OS download CTA with version details (`v0.14.2 · Universal Binary · 84 MB`).
     - Floating squircle device previews (Desktop, Mobile, CLI).
  2. **Stage 2 (Desktop Runtime)**:
     - Alternating card layout for macOS (Apple Silicon M1-M4 & Intel), Windows (DirectML & WSL2), Linux (AppImage, deb, rpm, tarball).
     - Format selector pills with immediate download feedback.
     - Architectural grey wireframe window mockup showing local agent workspaces.
  3. **Stage 3 (Mobile Companion)**:
     - iOS TestFlight & Android APK download actions.
     - Smartphone squircle mockup displaying encrypted WireGuard P2P pairing.
  4. **Stage 4 (CLI, Server & Cloud Daemon)**:
     - Tabbed command runner: `curl | sh`, `Homebrew`, `Winget`, `Docker`.
     - Code terminal with 1-click clipboard copy, animated checkmark confirmation, and zero-flicker feedback.
  5. **Stage 5 (Feeling Experimental?)**:
     - Canary, Nightly, and Public Test Build (PTB) selector with live changelog links.
  6. **Footer integration**:
     - Embed `Footer` with `onNavigateHome={onBackHome}`.

- [ ] **Step 2: Verify component builds cleanly**
  Run: `npm run build`
  Expected: PASS with 0 errors.

- [ ] **Step 3: Commit**
  ```bash
  git add src/components/DownloadsSection.jsx
  git commit -m "feat(download): create dedicated downloads portal section"
  ```

---

### Task 4: Navigation, Routing & App Orchestration

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/Footer.jsx`

**Interfaces:**
- Consumes: `HomeDownloadBanner`, `DownloadsSection`
- Connects: URL route `#download`, deck transition order, and navbar links.

- [ ] **Step 1: Update `App.jsx`**
  - Add `#download` and `?section=download` detection to `initialSection`.
  - Replace `MeetYourFirstBotSection` on the home page with `HomeDownloadBanner onExploreDownloads={() => handleNavigate('download')}`.
  - Register `download` in `renderSection(sectionId)`:
    ```jsx
    if (sectionId === 'download') {
      return <DownloadsSection onBackHome={() => handleNavigate('home')} />;
    }
    ```
  - Update browser URL hash syncing for `#download`.

- [ ] **Step 2: Update `Navbar.jsx`**
  - Add `{ label: 'Download', section: 'download' }` into `navLinks`.
  - Render active squircle indicator (`w-2 h-2 rounded-[2px] bg-[#873FFF]`) when `currentSection === 'download'`.
  - Trigger `onNavigate('download')` on selection.

- [ ] **Step 3: Update `Footer.jsx`**
  - Wire the Download link in the navigation column to trigger navigation to `download` section.

- [ ] **Step 4: Verify complete application builds**
  Run: `npm run build`
  Expected: PASS with 0 errors.

- [ ] **Step 5: Commit**
  ```bash
  git add src/App.jsx src/components/Navbar.jsx src/components/Footer.jsx
  git commit -m "feat(routing): integrate download page into app deck navigation"
  ```

---

### Task 5: 30 Laws of UX Validation & Final Polish

**Files:**
- Verify: all touched files.

- [ ] **Step 1: Run linter**
  Run: `npm run lint`
  Expected: 0 errors.

- [ ] **Step 2: Verify 30 Laws of UX checklist**
  - Fitts's Law: All buttons have minimum 44x44px touch targets with 12px squircle curvature.
  - Hick's Law: Instant default download matching user's OS.
  - Law of Common Region: Visual boundary around platform cards.
  - Peak-End Rule: Atmospheric character stage and starry night sky at the home runway end.
  - Doherty Threshold: 60fps GPU compositor animations without layout thrashing.

- [ ] **Step 3: Commit final polish if any**
  ```bash
  git commit -m "chore: verify 30 laws of ux and animation physics"
  ```

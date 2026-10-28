# Amethyst Download Experience & Dedicated Page — Design Specification

**Document:** `docs/superpowers/specs/2026-10-29-download-experience-and-page-design.md`  
**Date:** 2026-10-29  
**Status:** Approved for Implementation Planning  
**Target Path:** Architectural  

---

## 1. Executive Summary & Goals

This specification details the recreation of the **Download Experience** for Amethyst across two distinct touchpoints:

1. **Home Page Bottom Download Banner (`HomeDownloadBanner.jsx`)**:
   - Replaces `MeetYourFirstBotSection.jsx` at the conclusion of the home runway.
   - Recreates the Discord reference image: deep starry night sky, headline *"YOU CAN'T SCROLL ANYMORE. BETTER GO BUILD."*, high-contrast smart OS detection download button, and a stylized cybernetic Amethyst bot crew along the bottom boundary.
   - Features an "Explore All Downloads" secondary action leading to the dedicated page.

2. **Dedicated Full-Page Downloads Section (`DownloadsSection.jsx`)**:
   - Recreates the rich Discord download portal from the screencast reference (`components/Screencast From 2026-10-29 01-22-39.mp4`).
   - Deep sections:
     - **Hero Stage**: *"DOWNLOAD AMETHYST WHEREVER YOU BUILD"* with client OS auto-detection, primary CTA button, and floating multi-device preview stage.
     - **Desktop Section**: Full support for macOS (Apple Silicon & Intel), Windows (DirectML), and Linux (AppImage, deb, rpm, tarball).
     - **Mobile Section**: iOS Companion (TestFlight) & Android Companion (APK) with local WireGuard P2P sync.
     - **CLI & Local Server Section**: Headless daemon, Docker container, Homebrew, and shell installer with copyable commands.
     - **"FEELING EXPERIMENTAL?" Section**: Public Test Builds (PTB), Nightly, and Canary channel releases.

3. **Strict Adherence to 30 Laws of UX & Wayn Design System**:
   - 100% unified 12px squircle buttons (`rounded-xl`), zero circular pills.
   - Micro-squircle badges (`rounded-md`, `rounded-[2px]`), zero circular dot indicators.
   - Sub-16ms 60fps GPU compositor animations, spring dynamics, and smooth transitions.

---

## 2. Navigation, Routing & State Orchestration

### 2.1 Navigation Bar Updates ([Navbar.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/components/Navbar.jsx))
- Add `{ label: 'Download', section: 'download' }` into `navLinks`.
- When `currentSection === 'download'`, render active state squircle dash (`w-2 h-2 rounded-[2px] bg-[#873FFF]`).
- Smoothly close the navigation menu popover upon selecting Download and trigger `onNavigate('download')`.

### 2.2 Application Root Updates ([App.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/App.jsx))
- **URL Synchronization**:
  - Detect `#download` or `?section=download` on initial load.
  - Sync browser history with `window.history.replaceState` on section change (`#download`, `#pricing`, `#team`, or clean URL for home).
  - Handle browser back/forward buttons via `popstate` listener.
- **Section Deck Rendering**:
  - Extend `renderSection(sectionId)`:
    - `'home'`: Full landing page flow ending with `HomeDownloadBanner`.
    - `'download'`: `<DownloadsSection onBackHome={() => handleNavigate('home')} />`.
    - `'pricing'`: `<PricingSection onBackHome={() => handleNavigate('home')} />`.
    - `'team'`: `<MeetTheTeam onBackHome={() => handleNavigate('home')} />`.
  - Connect with [SectionTransition.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/components/SectionTransition.jsx) for physical 3D deck slide animations.

### 2.3 Footer Updates ([Footer.jsx](file:///home/wayne/Documents/GitHub/amethyst-website/src/components/Footer.jsx))
- Connect the "Download" links in the footer navigation to trigger section transition to `'download'`.

---

## 3. Component Architecture & UI Details

### 3.1 Home Bottom Download Banner (`HomeDownloadBanner.jsx`)
- **Atmosphere**: Deep night canvas (`#0A0D18`), glowing purple nebula radial gradients (`rgba(135,63,255,0.18)`), and procedural SVG starry sky with twinkling star particles.
- **Typography**:
  - Super-display headline: *"YOU CAN'T SCROLL ANYMORE. BETTER GO BUILD."* in Montserrat (`font-heading font-medium tracking-tight text-white`).
  - Subtext: *"Amethyst runs 100% locally on your machine. Zero cloud lock-in, zero subscription."*
- **Actions**:
  - Primary button: `Download for [Detected OS]` (e.g. Linux / macOS / Windows) with download icon and format dropdown (`rounded-xl bg-white text-[#181F2F] hover:bg-neutral-100 font-mono text-xs uppercase tracking-wider`).
  - Secondary button: *"Explore All Platforms"* with right arrow (`rounded-xl bg-[#18202F] text-white border border-white/15`).
- **Cybernetic Bot Crew**:
  - 5 distinctive Amethyst bot companions rendered as layered SVG/canvas illustrations standing along the bottom boundary:
    1. **Vector Core (Center)**: Spherical orb bot with glowing purple lens and magnetic halo.
    2. **Terminal Mech (Left)**: Robust blocky bot with monospace CRT status display.
    3. **Scout Drone (Far Left)**: Sleek angled aerodynamic flyer with hovering propulsion rings.
    4. **Architect Bot (Right)**: Tall wireframe humanoid silhouette with glowing schematics.
    5. **Mini Sprite (Far Right)**: Cute floating companion widget with reactive eye gestures.
  - Floating idle hover physics via Framer Motion / CSS keyframes (`translateY`, gentle wobble).

### 3.2 Dedicated Downloads Page (`DownloadsSection.jsx`)
- **Top Header Bar**:
  - Back to Home button (`rounded-xl px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-xs font-mono`).
  - Section title and quick jump pill navigation (`Desktop`, `Mobile`, `Server/CLI`, `Experimental`).
- **1. Hero Showcase**:
  - Title: *"DOWNLOAD AMETHYST WHEREVER YOU BUILD"*
  - Subtitle: *"Talk, coordinate, and orchestrate autonomous agents across desktop, mobile, cloud servers, and edge runtimes."*
  - Instant OS detection download button with version metadata (e.g. `v0.14.2 · 84 MB · Universal Binary`).
  - Interactive device preview cards with floating animations.
- **2. Desktop Runtime**:
  - Large alternating layout:
    - **Left**: Feature descriptions, system requirements (Apple Silicon M1-M4, Intel, Windows 10/11 DirectML, Linux glibc 2.34+).
    - Platform selector buttons: macOS (`.dmg`), Windows (`.exe` / `.msi`), Linux (`.AppImage`, `.deb`, `.rpm`).
    - **Right**: High-end squircle container (`bg-emerald-500/10` or `bg-neutral-100`) with desktop app window mockup showing local agent workspaces.
- **3. Mobile Companion**:
  - Feature highlights: End-to-end encrypted WireGuard loop, push alerts for long-running workflows, local pairing via QR code.
  - Download buttons: App Store / iOS TestFlight button and Google Play / APK direct link.
  - Mockup: Framed smartphone squircle card with companion chat interface.
- **4. CLI, Server & Cloud Daemon**:
  - For headless servers, cloud VPS, Docker, and developer terminals.
  - Tabs: `Shell Script (curl)`, `Homebrew`, `Winget`, `Docker`.
  - Terminal code block with syntax highlight and 1-click clipboard copy with animated checkmark feedback.
- **5. "FEELING EXPERIMENTAL?" (Canary / Nightly)**:
  - Atmospheric dark card container.
  - Options for Public Test Build (PTB), Canary, and Nightly builds.
  - Direct download links and changelog link.

---

## 4. Strict Adherence to 30 Laws of UX

| # | Law of UX | Implementation in Download Experience |
| :- | :--- | :--- |
| **1** | **Aesthetic-Usability Effect** | Precision architectural typography, deep starry nebula background, and fluid floating bot animations induce trust and perceived speed. |
| **2** | **Doherty Threshold** | 60fps GPU compositor transforms (`translate3d`, `scale`) keep all micro-interactions sub-16ms. |
| **3** | **Fitts's Law** | Primary download CTA buttons are 48px tall with 12px squircles (`rounded-xl`) and generous touch target margins. |
| **4** | **Hick's Law** | Automatic OS detection pre-selects the exact right download binary, reducing choices from 8 to 1. |
| **5** | **Jakob's Law** | Follows familiar software download conventions (Discord, Raycast, Linear) for instant cognitive ease. |
| **6** | **Law of Common Region** | High-contrast squircle boundaries (`rounded-[24px]` and `rounded-[28px]`) group each platform into clear isolated stages. |
| **7** | **Law of Proximity** | Platform badges, download CTAs, and version metadata are physically grouped together. |
| **8** | **Law of Prägnanz** | Complex installation options (ARM64, x64, AppImage, systemd) are abstracted into simple, visually symmetrical cards. |
| **9** | **Law of Similarity** | All platform cards and buttons maintain uniform typography, padding, and 12px squircle geometry. |
| **10** | **Law of Uniform Connectedness** | Platform tabs and command snippets are visually bound inside single-bordered cards. |
| **11** | **Miller's Law** | The dedicated download page is chunked into 4 scannable categories: Desktop, Mobile, CLI/Server, and Experimental. |
| **12** | **Occam's Razor** | Eliminates unnecessary configuration steps; single-click direct installer or copyable command. |
| **13** | **Pareto Principle** | 80% of users land on Desktop; Desktop is given prominent hero real estate. |
| **14** | **Parkinson's Law** | Concise scannable cards prevent analysis paralysis during download choice. |
| **15** | **Peak-End Rule** | The home runway climaxes with the animated bot crew and starry sky, delivering an emotionally memorable conclusion. |
| **16** | **Postel's Law** | Layout flexibly adapts from multi-column desktop grid to cleanly stacked mobile cards. |
| **17** | **Serial Position Effect** | Places the most common Desktop downloads first, and bleeding-edge Experimental builds last. |
| **18** | **Tesler's Law** | Binary architecture detection (Apple Silicon vs Intel, ARM64 vs x64) is handled automatically behind the scenes. |
| **19** | **Von Restorff Effect** | Primary download CTA is visually isolated with contrasting bright styling against the dark backdrop. |
| **20** | **Zeigarnik Effect** | Version tags, release highlights, and "Explore All" invites prompt users to inspect the full suite. |
| **21** | **Goal-Gradient Effect** | Visual feedback on download click (spinner/checkmark state) confirms initiation immediately. |
| **22** | **Selective Attention** | Subtle glow around the primary CTA draws user focus directly to the download trigger. |
| **23** | **Sensory Adaptation** | Floating idle animations use gentle, non-fatiguing amplitudes (4-6px vertical displacement). |
| **24** | **Weber-Fechner Law** | Color contrast jumps from `#0A0D18` dark canvas to crisp `#FFFFFF` button surface for optimal threshold differentiation. |
| **25** | **Mental Model** | Matches users' mental model of downloading an operating system and companion apps. |
| **26** | **Feedback Loop** | Active button states (`scale(0.97)`), copy feedback (`"Copied!"`), and platform change transitions provide instant confirmation. |
| **27** | **Chunking** | Binary choices are chunked by operating system and release stability tier. |
| **28** | **Cognitive Load Theory** | Technical details (glibc requirements, package hashes) are stored in collapsed tooltips/dropdowns. |
| **29** | **Visual Hierarchy** | Eye scans naturally: Hero Headline -> Recommended CTA -> Platform Grid -> CLI Snippet -> Experimental Build. |
| **30** | **Spacing & Pacing** | Generous vertical rhythm (`py-24 sm:py-32`) allows each platform showcase to breathe. |

---

## 5. File Changes & Implementation Checklist

1. **[NEW] `src/components/sections/HomeDownloadBanner.jsx`**:
   - Cosmic starry night background with twinkling stars and purple nebula.
   - Headline: *"YOU CAN'T SCROLL ANYMORE. BETTER GO BUILD."*
   - Auto OS detect download CTA + dropdown.
   - Cybernetic bot crew illustrations with idle float physics.
   - "Explore All Downloads" button.

2. **[NEW] `src/components/DownloadsSection.jsx`**:
   - Complete dedicated download experience with Hero, Desktop, Mobile, CLI/Server, and Experimental sections.
   - Interactive format selectors and copy-to-clipboard commands.
   - Back-to-home trigger and Footer integration.

3. **[NEW] `src/components/ui/BotCrewIllustration.jsx`**:
   - Layered vector artwork representing the 5 Amethyst agent bots with animated glowing eyes and floating accessories.

4. **[MODIFY] `src/App.jsx`**:
   - Add `#download` route recognition and state synchronization.
   - Replace `MeetYourFirstBotSection` with `HomeDownloadBanner` on home.
   - Add `download` section rendering with `SectionTransition`.

5. **[MODIFY] `src/components/Navbar.jsx`**:
   - Add `Download` navigation item.
   - Handle navigation to `'download'` section.

6. **[MODIFY] `src/components/Footer.jsx`**:
   - Wire download link to trigger section transition.

---

## 6. Verification Plan

### Automated Build & Syntax
- `npm run build`: Verify clean Vite compilation and zero TypeScript/JSX errors.
- `npm run lint`: Verify no linting violations.

### Manual UX & Animation Verification
- Navigate to `#download` directly via URL: Verify dedicated page mounts smoothly.
- Click "Explore All Platforms" on the home bottom banner: Verify smooth deck transition.
- Test OS auto-detection: Verify correct OS default is selected on Linux/macOS/Windows.
- Test copy command in CLI section: Verify "Copied" feedback state.
- Verify 60fps animation performance without layout thrash.
- Verify full compliance with Wayn Design System (all buttons `rounded-xl`, zero circular pills or dots).

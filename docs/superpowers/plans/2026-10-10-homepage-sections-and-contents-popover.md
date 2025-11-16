# Implementation Plan: Homepage Sections & Visual Contents Popover

**Target Branch:** `master`  
**Spec Document:** `docs/superpowers/specs/2026-10-10-homepage-sections-and-contents-popover-design.md`

---

## Task Breakdown

### Task 1: Contents Popover & Section Registry (`src/components/contents/`)
- Create `src/components/contents/contentsData.jsx`:
  - Array of 7 section entries matching user specification:
    - `about`: "One agent over your files, shell, tasks, calendar and notes." (Violet hero texture preview)
    - `demo`: "The interface, a real multi-step turn, and the permission prompt." (Mini macOS window preview)
    - `how-it-works`: "Ask in one line. It picks the tools. You see what it did." (Node orbit wireframe preview)
    - `what-it-does`: "Agent loop, library, connectors, skills, daily briefing, memory." (Bento modules preview)
    - `local-first`: "Your data in SQLite, secrets in the keychain, a gate on every write." (Security vault preview)
    - `install`: "One command on macOS, Linux and Windows, or Docker. Bring your own model." (Terminal snippet preview)
    - `faq`: "A few things to know before you start." (Dark tile with question mark `?`)
- Create `src/components/contents/ContentsPopover.jsx`:
  - Floating bottom-right quick navigation pill button with "Contents" label & icon.
  - Interactive popover modal/card with glassmorphism, thumbnails, active indicator via ScrollSpy.
  - Smooth scroll anchor transitions.

### Task 2: Live Demo Section (`src/components/sections/LiveDemoSection.jsx`)
- macOS desktop frame with red/yellow/green traffic lights, status badge `● LIVE DEMO`.
- Left sidebar with search and 5 bots: Pacer, Ship room, Relay, Reviewer, Scout.
- Interactive bot switching: selecting a bot updates conversation history.
- Real user turn + permission prompt card (`Wants to change files: Edit src/pace.js`, MacBook Pro - pace, Details >, Allow/Deny buttons).
- Bot turn completion message: `Fixed: isoWeek now takes the year from the Thursday of the week...`
- Bottom input box with microphone/soundwave button.

### Task 3: How It Works Section (`src/components/sections/HowItWorksSection.jsx`)
- 3 columns with custom SVG vector animations:
  1. "Your agents, your machine" with animated laptop terminal and connected bot heads.
  2. "One local harness" with orbital nodes and pulsing 127.0.0.1 event hub.
  3. "Nothing leaves unless you send it" with rotating vault dial and lock mechanism.
- Rich typography and layout matching Screenshot 2.

### Task 4: What It Does Section (`src/components/sections/WhatItDoesSection.jsx`)
- Interactive matrix covering Agent Loop, Connectors, Skills, Daily Briefing, Episodic Memory, and Tool Library.
- Hover micro-interactions and interactive preview state.

### Task 5: Local-First Section (`src/components/sections/LocalFirstSection.jsx`)
- SQLite on-disk database card with query visualization.
- Keychain credential enclave representation.
- Gate on every write interactive authorization modal with live simulation.

### Task 6: Install Once Section (`src/components/sections/InstallSection.jsx`)
- Header: `INSTALL` badge, `Install once.` heading, subtext.
- 4 cards:
  - Mac: Apple icon, Homebrew command `brew install --cask amethyst` with copy button, ` Download for Mac`.
  - Windows: Windows icon, installer instructions, `⊞ Download for PC`.
  - Linux and servers: Terminal penguin icon, `curl -fsSL https://get.amethyst.app | sh` with copy button.
  - iPhone: Phone icon, pairing instructions, ` Download on the App Store`.
- Halftone dot matrix background gradient.

### Task 7: FAQ Section (`src/components/sections/FaqSection.jsx`)
- 8 expandable accordion questions matching Screenshot 1.
- Animated smooth height expansion with Framer Motion.
- Caret rotation physics.
- Resource footer links: Installation help, Discord support, Report an issue.

### Task 8: Meet Your First Bot Section (`src/components/sections/MeetYourFirstBotSection.jsx`)
- Header: `Meet your first bot`, open source description matching Screenshot 5.
- Animated interactive green triangular mascot with blinking eyes and reaction on hover/click.
- Download buttons with OS dropdown (`Download for Ubuntu ▾`, `Explore optional Cloud`).
- Support links.

### Task 9: Integration in `Navbar.jsx` & `App.jsx`
- Add "Contents" trigger button to top floating Navbar.
- Mount `LiveDemoSection`, `HowItWorksSection`, `WhatItDoesSection`, `LocalFirstSection`, `InstallSection`, `FaqSection`, `MeetYourFirstBotSection`, and `ContentsPopover` in `App.jsx`.
- Verify smooth scrolling, build check with `npm run build`, and lint check with `npm run lint`.

# Design Specification: Homepage Sections & Visual Contents Popover

**Date:** 2026-10-10  
**Status:** Approved  
**Targets:** `src/App.jsx`, `src/components/sections/*`, `src/components/contents/*`, `src/components/Navbar.jsx`

---

## 1. Executive Summary & Goals

This specification defines the architecture, visual design, interactive states, and motion physics for extending the Amethyst website homepage with seven dedicated sections and a floating Contents popover:
1. **Interactive Live Demo** (`#demo`) — A real macOS window running an Amethyst desktop simulation with bot switcher, user turn, file modification permission prompt, and bot confirmation.
2. **How It Works** (`#how-it-works`) — 3 architectural pillars with vector line art animations: "Your agents, your machine", "One local harness", and "Nothing leaves unless you send it".
3. **What It Does** (`#what-it-does`) — The complete capability matrix: Agent Loop, Tool Library, Connectors, Skills, Daily Briefing, and Private Memory.
4. **Local-First Architecture** (`#local-first`) — Deep-dive security breakdown: SQLite on-disk, OS Keychain credentials, and the explicit Gate-on-Write authorization model.
5. **Install Once** (`#install`) — 4 cross-platform cards (Mac, Windows, Linux & Servers, iPhone + Docker toggle) with terminal code snippets and instant copy buttons.
6. **FAQ** (`#faq`) — 8 expandable accordion items answering key user and developer questions with smooth spring transitions.
7. **Meet Your First Bot / CTA** (`#first-bot`) — Open source footer conversion stage featuring the animated green triangular mascot with interactive platform dropdown.
8. **Contents Popover** — A floating quick-access navigation capsule (and top navbar entry) rendering rich visual thumbnails, one-line descriptions, and active scrollspy indicators.

---

## 2. Component Hierarchy & File Structure

```
src/
├── components/
│   ├── contents/
│   │   ├── contentsData.jsx            # Registry of 7 sections with descriptions, anchors, thumbnail renderers
│   │   └── ContentsPopover.jsx         # Floating capsule + Navbar trigger + thumbnails + scrollspy
│   ├── sections/
│   │   ├── LiveDemoSection.jsx         # macOS window, bot switcher (Pacer, Ship room, Relay, Reviewer, Scout), chat, permission card
│   │   ├── HowItWorksSection.jsx       # 3 animated SVG wireframe pillars
│   │   ├── WhatItDoesSection.jsx       # 6 capability cards (Agent Loop, Connectors, Skills, Briefing, Memory, Tool Library)
│   │   ├── LocalFirstSection.jsx       # SQLite, Keychain, Permission Gate interactive card
│   │   ├── InstallSection.jsx          # Mac, Windows, Linux, iPhone, Docker tabs & copy buttons
│   │   ├── FaqSection.jsx              # Expandable 8-item FAQ accordion with support links
│   │   └── MeetYourFirstBotSection.jsx # Animated triangular mascot, download dropdown & links
│   ├── Navbar.jsx                      # Updated with Contents trigger button
│   └── App.jsx                         # Section mounting and smooth scroll coordination
```

---

## 3. Section Specifications

### 3.1 Contents Popover (`ContentsPopover.jsx`)
- **Dock Capsule**: Floating bottom-right pill (`bg-[#181F2F]/90 text-white backdrop-blur-md border border-white/10 shadow-2xl px-4 py-2.5 rounded-full flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 transition-transform`).
- **Popover Card**: Glassmorphic dark card (`w-[380px] sm:w-[420px] bg-[#121722]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-[0_24px_64px_rgba(0,0,0,0.5)]`).
- **Entries**:
  - `About`: "One agent over your files, shell, tasks, calendar and notes." | Violet hero texture thumbnail.
  - `Demo`: "The interface, a real multi-step turn, and the permission prompt." | Mini macOS window preview thumbnail.
  - `How it works`: "Ask in one line. It picks the tools. You see what it did." | 3-node connected vector thumbnail.
  - `What it does`: "Agent loop, library, connectors, skills, daily briefing, memory." | Bento modular grid thumbnail.
  - `Local-first`: "Your data in SQLite, secrets in the keychain, a gate on every write." | Vault / padlock wireframe thumbnail.
  - `Install`: "One command on macOS, Linux and Windows, or Docker. Bring your own model." | Terminal `./run.sh` prompt thumbnail.
  - `FAQ`: "A few things to know before you start." | Dark tile with question mark `?` thumbnail.
- **Scrollspy**: Updates active section indicator automatically as the user scrolls through the page.

### 3.2 Live Demo Section (`LiveDemoSection.jsx`)
- **Header**: `● LIVE DEMO` badge, subtext: *"The real Amethyst desktop app, running in your browser. Click a bot, open a room, send a message."*
- **App Frame**: macOS style container with traffic lights, title bar (`1 connected ▾`, `+`).
- **Sidebar**:
  - Search input box.
  - Bot items:
    - **Pacer** (Active): *"Fixed: `isoWeek` now takes the year fro..."*
    - **Ship room**: *"Scout: Done a quick pass: only `src/pac..."*
    - **Relay**: *"Added `weeklyTotals` to group run dist..."*
    - **Reviewer**: *"I found no blockers. The ISO week math..."*
    - **Scout**: *"I added `weeklyTotals(runs)` to `src/pa..."*
  - Footer items: Marketplace, Account.
- **Chat Feed**:
  - User bubble: *"Fix the isoWeek New Year bug you mentioned."*
  - Permission Prompt Card:
    - Title: **Wants to change files**
    - File tag: `Edit src/pace.js`
    - Meta: `🖥 Runs on MacBook Pro · pace`
    - Action: `Details >` and `Always allowed` / `Allow` / `Deny`.
  - Bot turn bubble:
    - *"Fixed: `isoWeek` now takes the year from the Thursday of the week, so Dec 30, 2024 is 2025-W01. I added a test for it and all 6 tests pass."*
  - Input footer: `+`, placeholder *"Ask Pacer..."*, interactive voice wave button.

### 3.3 How It Works Section (`HowItWorksSection.jsx`)
- **Heading**: `"How it works"` (Montserrat display H2).
- **Three Columns**:
  1. **Your agents, your machine**: Animated wireframe laptop with terminal prompt `> _`, linked to 3 floating bot icons.
     - Subtext: *"Bots run on the claude, codex, and grok CLIs already installed on your computer, using your logins and your subscriptions, with no proxy in the middle."*
  2. **One local harness**: Circular radial node diagram with central terminal node `> _` and rotating orbital particle ring.
     - Subtext: *"A single server on 127.0.0.1 owns every agent process and normalizes each provider's native protocol into one event stream."*
  3. **Nothing leaves unless you send it**: 3D wireframe safe / bank vault with rotating dial lock.
     - Subtext: *"Transcripts, keys, and events live in ~/.amethyst on your own disk. Local-first is the default, not a setting."*

### 3.4 What It Does Section (`WhatItDoesSection.jsx`)
- **Heading**: `"What it does"`
- **Subtext**: *"Agent loop, library, connectors, skills, daily briefing, memory."*
- **Grid Layout**: 6 interactive capability tiles:
  - Agent Loop: Autonomous reasoning, planning, and tool dispatch cycle.
  - Connectors: GitHub, Slack, Notion, Google Workspace, PostgreSQL, Linear integrations.
  - Skills: Extensible markdown skills with hot-reloading.
  - Daily Briefing: Automated morning summary compiled from overnight events.
  - Episodic Memory: Local vector embeddings and conversation search.
  - Tool Library: Bash execution, browser automation, and secure filesystem access.

### 3.5 Local-First Section (`LocalFirstSection.jsx`)
- **Heading**: `"Local-first"`
- **Subtext**: *"Your data in SQLite, secrets in the keychain, a gate on every write."*
- **3 Visual Tiers**:
  - SQLite Database: Local schema, zero cloud sync required, encrypted at rest.
  - OS Keychain: Hardware enclave credential storage (Touch ID / Secret Service).
  - Gate on Every Write: Interactive authorization simulation demonstrating confirmation prompts before disk mutations.

### 3.6 Install Section (`InstallSection.jsx`)
- **Header**: Tag `INSTALL`, Display H2 `"Install once."`, Subtext *"Put Amethyst on the computer your agents run on, then pair your phone from it."*
- **4 Cards**:
  - **Mac**: Apple icon, description, `brew install --cask amethyst` code snippet with copy button, ` Download for Mac` pill.
  - **Windows**: Windows icon, description, `⊞ Download for PC` pill.
  - **Linux and servers**: Linux icon, description, `curl -fsSL https://get.amethyst.app | sh` snippet with copy button.
  - **iPhone**: iPhone icon, description, ` Download on the App Store` badge.
  - Halftone dot matrix background gradient overlay.

### 3.7 FAQ Section (`FaqSection.jsx`)
- **Heading**: `"A few things to know before you start."`
- **Accordion Items**:
  1. What is free, and what do I pay for?
  2. Which platforms can I use?
  3. Do I need to connect Gmail, Slack, or a cloud computer?
  4. What can a bot access, and when does it ask for approval?
  5. Is my data local or in the cloud?
  6. Does the phone app run my bots?
  7. What happens when my computer is off?
  8. Where can I get help?
- **Footer Links**: `Installation help` · `Discord support` · `Report an issue`

### 3.8 Meet Your First Bot / CTA Section (`MeetYourFirstBotSection.jsx`)
- **Heading**: `"Meet your first bot"`
- **Subtext**: *"Free and open source. Connect one supported provider and start with a useful task. Provider fees and limits apply."*
- **CTAs**: `[ Download for Ubuntu ▾ ]` and `[ Explore optional Cloud ]`
- **Illustration**: Interactive animated green triangular mascot with blinking eyes and playful hover response.
- **Resource links**: `Installation help` · `Discord support` · `Report an Issue`

---

## 4. Animation & Motion Design (`AGENTS.md` Aligned)
- Entrance pacing: `src/lib/reveal.js` (`PACE = 1.25`, `ENTER_EASE = [0.16, 1, 0.3, 1]`).
- Smooth scroll integration across all anchor targets (`#demo`, `#how-it-works`, `#what-it-does`, `#local-first`, `#install`, `#faq`, `#first-bot`).
- Hover states with spring scaling (`whileHover={{ scale: 1.02 }}` and `:active` scale 0.98).

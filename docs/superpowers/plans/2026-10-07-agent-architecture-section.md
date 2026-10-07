# Agent Architecture & OS Workspace Demo Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and integrate the new Agent Architecture, Reasoning Trace, Capability Pillars, and OS Workspace Demo Video section (`AgentWorkspaceSection`) on the Amethyst website landing page.

**Architecture:** Create `src/components/AgentWorkspaceSection.jsx` containing three cohesive subcomponents: `AgentThoughtEngine` (Tier 1: live step-by-step reasoning trace with scenario switching), `AgentPillarsGrid` (Tier 2: 3-column micro-interaction capability cards for tools, memory, and verification), and `AgentWorkspaceStage` (Tier 3: macOS/Amethyst OS desktop frame with cinematic video player and floating tool windows). Mount this section directly between `HeroAboutExperience` and `BuildInProduction` in `src/App.jsx`.

**Tech Stack:** React 19, Vite, Tailwind CSS v4, Motion (Framer Motion), Lucide React.

**Spec:** `docs/superpowers/specs/2026-10-07-agent-architecture-section-design.md`

## Global Constraints

- Header font: Montserrat (`font-heading`) with tracking `[-0.035em]`.
- Body font: Inter (`font-body`).
- Monospace font: `font-mono` for micro badges and telemetry tags.
- Background canvas: `#F7F7F5`.
- Dark button and pill tokens: `#181F2F` with hover `#121622`.
- Brand accent: `#873FFF` (Amethyst Purple), `#D5F278` (Accent Lime).
- Card border radii: Concentric `rounded-[20px]`.
- Zero broken mobile layouts: all subcomponents must gracefully adjust for viewport widths below 1024px.
- Zero generic AI clichés: all copy and interactions reflect real agent tooling (memory graph, SEC validation, AST refactoring, Docker sandbox).

## Review Focus

- **Interactive Scenario Switcher**: Clicking different scenario tabs updates the step trace instantly without race conditions or memory leaks from timers.
- **Scrubber Playback Controls**: Play, pause, forward, and backward controls correctly sync active step indices and allow manual user override.
- **Micro-Interaction Popovers**: Hovering or clicking highlighted phrases in the tool card reveals the explanation popover without layout jump or horizontal page scroll.
- **Demo Video Player**: Video container maintains a strict 16:9 aspect ratio and renders interactive controls, ambient glow, and fallback poster without crashing when real video URL is omitted.
- **Mobile Viewport (< 1024px)**: No cards overflow horizontally, touch targets exceed 40px, and font sizes scale down properly.

---

### Task 1: Implement Tier 1 — `AgentThoughtEngine` in `src/components/AgentWorkspaceSection.jsx`

**Files:**
- Create: `src/components/AgentWorkspaceSection.jsx`

**Interfaces:**
- Produces: `AgentThoughtEngine` internal subcomponent rendering the 2-column reasoning trace with scenario tabs, auto-play scrubber, and expandable inspection drawers.

- [ ] **Step 1: Scaffold `src/components/AgentWorkspaceSection.jsx` and define scenario datasets**
  Define 3 realistic scenarios (`market-audit`, `code-refactor`, `memory-recall`), each with 4 sequential steps (interleaved `THINKING`, `ACTION`, and `VERIFIED` states) including real tools, inputs, and outputs.

- [ ] **Step 2: Implement `AgentThoughtEngine` with Framer Motion transitions**
  Build the editorial copy on the left and the interactive trace card on the right with play/pause timer, manual step pills, and click-to-expand details drawer.

- [ ] **Step 3: Verify component compiles with oxlint**
  Run: `npm run lint`  
  Expected: PASS with 0 errors in `AgentWorkspaceSection.jsx`.

- [ ] **Step 4: Commit Task 1**
  ```bash
  git add src/components/AgentWorkspaceSection.jsx
  git commit -m "feat(agent-workspace): add Tier 1 AgentThoughtEngine with interactive scenarios"
  ```

---

### Task 2: Implement Tier 2 — `AgentPillarsGrid` in `src/components/AgentWorkspaceSection.jsx`

**Files:**
- Modify: `src/components/AgentWorkspaceSection.jsx`

**Interfaces:**
- Consumes: Design tokens from `AGENTS.md` and Lucide icons.
- Produces: `AgentPillarsGrid` subcomponent with 3 interactive bento capability cards.

- [ ] **Step 1: Build the 3-column capability grid layout**
  Implement the centered display header *"On the same page. Ready for anything."* followed by 3 responsive bento cards with concentric `rounded-[20px]`.

- [ ] **Step 2: Add interactive micro-states for each card**
  - Card 1 (Tool Autonomy): Floating hover/click popover card for inline explanations.
  - Card 2 (Private Memory): Multi-source meeting and conversation context aggregator.
  - Card 3 (Deterministic Verification): Interactive diff correction card with `Knowledge Checker` pill.

- [ ] **Step 3: Verify linting and build**
  Run: `npm run lint && npm run build`  
  Expected: PASS with exit code 0.

- [ ] **Step 4: Commit Task 2**
  ```bash
  git add src/components/AgentWorkspaceSection.jsx
  git commit -m "feat(agent-workspace): add Tier 2 AgentPillarsGrid capability cards"
  ```

---

### Task 3: Implement Tier 3 — `AgentWorkspaceStage` (Amethyst OS Desktop & Demo Video Player)

**Files:**
- Modify: `src/components/AgentWorkspaceSection.jsx`

**Interfaces:**
- Produces: `AgentWorkspaceStage` subcomponent rendering the macOS/Amethyst OS desktop frame, floating tool windows, and interactive 16:9 cinematic video player.

- [ ] **Step 1: Construct Amethyst OS screen bezel and desktop environment**
  Build the outer container with dark border, macOS window control dots (`#FF5F56`, `#FFBD2E`, `#27C93F`), title bar, and twilight gradient desktop wallpaper.

- [ ] **Step 2: Implement the 16:9 cinematic video player container**
  Build the video player with interactive play/pause button, ambient brand purple glow (`#873FFF`), glassmorphic control bar (scrubber, timecode, 4K badge), and rich placeholder simulation.

- [ ] **Step 3: Add floating desktop companion tool windows**
  Render floating mini-terminal, Kanban task board, and agent status dock on the wallpaper surface with subtle depth.

- [ ] **Step 4: Verify linting and build**
  Run: `npm run lint && npm run build`  
  Expected: PASS with exit code 0.

- [ ] **Step 5: Commit Task 3**
  ```bash
  git add src/components/AgentWorkspaceSection.jsx
  git commit -m "feat(agent-workspace): add Tier 3 AgentWorkspaceStage and cinematic video player"
  ```

---

### Task 4: Mount `AgentWorkspaceSection` in `src/App.jsx`

**Files:**
- Modify: `src/App.jsx:165-180`

**Interfaces:**
- Consumes: `default export AgentWorkspaceSection` from `./components/AgentWorkspaceSection`.
- Produces: Seamless page layout flow (`HeroAboutExperience` $\rightarrow$ `AgentWorkspaceSection` $\rightarrow$ `BuildInProduction`).

- [ ] **Step 1: Import and mount `AgentWorkspaceSection` in `src/App.jsx`**
  Add `import AgentWorkspaceSection from './components/AgentWorkspaceSection'` and mount it directly under `<HeroAboutExperience />` in the `home` section view.

- [ ] **Step 2: Run full build and lint suite**
  Run: `npm run lint && npm run build`  
  Expected: PASS with exit code 0.

- [ ] **Step 3: Commit Task 4**
  ```bash
  git add src/App.jsx
  git commit -m "feat: mount AgentWorkspaceSection on landing page"
  ```

---

### Task 5: End-to-End Verification & Responsive Polish

**Files:**
- Review: `src/components/AgentWorkspaceSection.jsx`
- Review: `src/App.jsx`

- [ ] **Step 1: Test interactive states across all 3 tiers**
  - Verify scenario switching in Tier 1.
  - Verify play/pause scrubber and step expansion in Tier 1.
  - Verify hover tooltips and diff toggles in Tier 2.
  - Verify video player play/pause and progress scrubbing in Tier 3.

- [ ] **Step 2: Test responsive layouts on mobile (< 1024px)**
  Check that 3-column grid stacks cleanly into 1 column on mobile screens, text remains crisp, and desktop bezel scales down gracefully.

- [ ] **Step 3: Run final verification commands**
  Run: `npm run build && npm run lint`  
  Expected: Exit code 0 with zero errors.

- [ ] **Step 4: Commit Task 5**
  ```bash
  git add -A
  git commit -m "chore(agent-workspace): polish responsive layout and animations"
  ```

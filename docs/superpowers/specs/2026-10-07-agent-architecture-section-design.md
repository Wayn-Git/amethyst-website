# Design Specification: Agent Architecture & OS Workspace Demo Section

**Date:** 2026-10-07  
**Status:** Approved  
**Component:** `src/components/AgentWorkspaceSection.jsx`  
**Host Target:** `src/App.jsx`  

---

## 1. Executive Summary & Product Goals

The Amethyst landing page currently transitions from the Hero directly into the About section (Automation, Integrations, Model Providers, Security), and then into the developer-focused production runtime (`BuildInProduction`).

To demonstrate the real-world power of the agentic personal operating system, this new section bridges the About section and Build in Production. It introduces a high-craft, non-generic interactive demonstration detailing:
1. **Autonomous Reasoning**: How the agent plans, reasons, cross-references, and verifies before acting (*"It reasons before it acts"*).
2. **Execution Pillars**: Three distinct capabilities showcasing tool usage without losing context, episodic private memory synthesis, and real-time inline verification.
3. **OS Workspace Stage & Demo Video**: A full macOS/Amethyst OS desktop environment housing a cinematic product demo video with custom playback controls and interactive desktop tool windows.

---

## 2. Component Hierarchy & File Structure

```
src/
├── components/
│   ├── AgentWorkspaceSection.jsx       # Master section container
│   │   ├── AgentThoughtEngine          # Tier 1: Thought & Tool interactive execution trace
│   │   ├── AgentPillarsGrid            # Tier 2: 3-column micro-interaction capability cards
│   │   └── AgentWorkspaceStage         # Tier 3: Amethyst OS desktop frame & Demo Video Player
│   ├── HeroAboutExperience.jsx
│   ├── BuildInProduction.jsx
│   └── ui/
│       ├── OrganicButton.jsx
│       └── TextAnimate.jsx
```

### Component Placement in `App.jsx`
```jsx
<main className="w-full min-h-screen bg-[#F7F7F5] ...">
  <Navbar ... />
  <SectionTransition
    currentSection={activeSection}
    renderSection={(id) => (
      id === 'home' ? (
        <div className="w-full min-h-screen flex flex-col">
          <HeroAboutExperience ... />
          <AgentWorkspaceSection />
          <BuildInProduction />
          <Footer />
        </div>
      ) : <MeetTheTeam ... />
    )}
  />
</main>
```

---

## 3. Tier 1: Agent Thought Engine (*"It reasons before it acts"*)

### 3.1 Narrative & Visual Layout
- **Left Column**:
  - Badge: `Autonomous Execution` (`font-mono text-[10px] sm:text-[11px] uppercase tracking-wider bg-black/5 px-2.5 py-1 rounded-full border border-black/5`).
  - Display H2: `"It reasons before it acts."` (`font-heading font-medium text-3xl sm:text-5xl tracking-tight text-[#181F2F]`).
  - Subtext: *"Your agent plans each step, cross-checks sources when data conflicts, and only moves forward once it's confident. Think chain-of-thought, but with real tools, private memory, and verifiable outputs."*
  - Interactive Scenario Selector:
    - `Market Audit` (Web scraping + SEC financial validation)
    - `Code Refactor` (AST analysis + test sandbox verification)
    - `Memory Recall` (Local vector search + private enclave decrypt)
  - Interactive Scrubber: Play / Pause toggle, Step Backward / Step Forward, Step progress indicator dots.
- **Right Column**:
  - Container `bg-white rounded-2xl p-5 sm:p-6 border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.06)]`.
  - Header: `Agent Thought Process` with status tag `Active Execution · Local Sandbox`.
  - Step Sequence:
    - **Amber Box (`THINKING`)**: Warm yellow pill with subtle ambient border, displaying internal reasoning, conflict detection, and plan formulation.
    - **Blue Box (`ACTION`)**: Crisp indigo/blue pill displaying tool invocation (e.g. `Browsing 12 industry sources in agent browser`, `Running 24 unit tests in Docker sandbox`).
    - **Green Box (`VERIFIED`)**: Emerald pill displaying successful deterministic conclusion.
  - Deep Inspection: Clicking any step reveals an expandable drawer with real tool arguments, return data, and vector match latencies.

---

## 4. Tier 2: Capability Pillars Grid (*"On the same page. Ready for anything."*)

### 4.1 Narrative Header
- Centered Display H2: `"On the same page. Ready for anything."`
- Subtitle: Clean editorial subtext describing unified contextual awareness.

### 4.2 Three Interactive Bento Cards
1. **Pillar 1: Tool Autonomy — *"Look it up without looking away"***
   - UI Card: Document editor with a highlighted keyword (`"run rate"` or `"memory footprint"`).
   - Interaction: Hovering or tapping reveals an elegant floating popover explanation card (`Explain: Run rate is a projection...`) without navigating away from the page.
   - Body copy: Explains in-place tool execution and contextual definitions.
2. **Pillar 2: Episodic Private Memory — *"Go from noise to next steps"***
   - UI Card: Multi-stream meeting/thread prep card with sources (`Zoom`, `Slack`, `Notion`).
   - Interaction: Toggleable items dynamically distill raw chatter into 3 structured next steps.
   - Body copy: Highlights local private memory graphs connecting past work to current tasks.
3. **Pillar 3: Deterministic Verification — *"Get your facts right as you type"***
   - UI Card: Inline diff correction card with a `Knowledge Checker` pill.
   - Interaction: Shows real-time value validation (e.g., strikethrough correction: `Retention came in at ~128%~ 125% in Q2`) backed by local database verification.
   - Body copy: Explains automated fact checking and safe deterministic execution.

---

## 5. Tier 3: The OS Workspace & Demo Video (*"A full workspace. Not just a chat window."*)

### 5.1 Display Header
- Display H2: `"A full workspace. Not just a chat window."`
- Editorial Subtext: *"Your agent gets its own browser, email, terminal, file system, and task board — the same tools you'd give a new hire on day one."*

### 5.2 Amethyst OS Frame
- **Window Geometry**: Concentric `rounded-[20px]` bezel with `border border-black/[0.1]` and deep shadow.
- **Title Bar**: macOS traffic light buttons (`#FF5F56`, `#FFBD2E`, `#27C93F`), centered title `Amethyst OS — Autonomous Personal Workspace`.
- **Desktop Interior**: High-definition nature twilight mountain wallpaper with subtle vignette.
- **Centerpiece Demo Video Player**:
  - Aspect ratio: `16:9` with fluid responsive scaling.
  - Interactive playback state (`isPlaying`, `progress`, `isMuted`).
  - Glassmorphic bottom control bar: Play/Pause button, timeline scrubber, timecode (`01:24 / 03:45`), volume toggle, `4K 60FPS` badge, and fullscreen toggle.
  - Video asset integration: Supports HTML5 `<video>` or iframe when the user provides the media file; renders an interactive animated simulation preview in the meantime.
  - Ambient Glow: Smooth radial purple bloom behind the video player when active.
- **Desktop Workspace Windows**:
  - Floating mini-terminal window (`$ amethyst agent daemon --interactive`).
  - Floating Kanban task board (`To Do`, `In Progress`, `Done`).
  - Floating Agent Messenger window with live response status.

---

## 6. Design Tokens & Styling Rules (`AGENTS.md`)

- **Canvas Background**: `#F7F7F5` / `#EDEDEA`.
- **Text Primary**: `#181F2F` (Dark Charcoal).
- **Text Muted**: `#181F2F`/75 to `#181F2F`/90.
- **Accent Purple**: `#873FFF` (Amethyst brand color).
- **Accent Lime**: `#D5F278` for interactive play/action buttons.
- **Headings**: Montserrat (`font-heading`).
- **Body & UI**: Inter (`font-body`).
- **Telemetry & Badges**: Monospace (`font-mono`).
- **Border Radii**: `20px` (`rounded-[20px]`) for cards, `rounded-full` for interactive pills.

---

## 7. Verification Plan

1. **Vite Production Build**: `npm run build` must complete with zero errors.
2. **Linter Check**: `npm run lint` (`oxlint`) must pass with zero issues.
3. **Interactive Validation**:
   - Scenario switching updates thought/action steps smoothly.
   - Play/pause scrubber controls step progression.
   - Video player play/pause toggles cleanly with ambient glow.
   - Hover tooltips and diff toggles respond instantly.
   - Responsive layout checks across mobile (< 1024px) and desktop (>= 1024px).

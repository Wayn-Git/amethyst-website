import os

prompt_header = """# AMETHYST WEBSITE - COMPLETE CODEBASE & DESIGN SYSTEM BUNDLE

> **Target Model:** Gemini (Argon / 2.0 / 1.5 Pro / Flash / Advanced)
> **Goal:** Comprehensive visual & UX elevation: typography, micro-interactions, layout polish, color harmony, glassmorphism, responsive behavior, and modern aesthetics.
> **Project Context:** Amethyst — Personal Autonomous AI Operating System (Local-first, zero-telemetry, private).

---

## 🎯 SYSTEM PROMPT FOR GEMINI:
You are an elite principal UI/UX designer and frontend engineer specializing in award-winning web design (Awwwards, Apple, Linear, IntegratedBio, Stripe, and Vercel design aesthetic).

Your objective is to deeply analyze, critique, and provide concrete visual improvements for the Amethyst website components and stylesheets below:
1. **Visual Polish & Depth**: Implement rich aesthetics, subtle glassmorphism, ambient glow, refined borders (1px border-white/10 or dark/0.06), and balanced negative space.
2. **Typography & Rhythm**: Elevate the editorial Montserrat + Inter pairing, improving heading leading, tracking, optical scale, and contrast.
3. **Motion & Micro-interactions**: Smooth hover transitions, tactile button physics, refined enter states with spring curves, and delightful interactive states.
4. **Color Harmony**: Balance the signature Amethyst `#873FFF` purple, electric lime `#D5F278`, deep obsidian `#181F2F`, and clean canvas `#F7F7F5`.
5. **Component Redesigns**: Provide improved drop-in replacements for any component, focusing on Hero, Interactive Demos, Cards, Terminal, and Navbars.

When suggesting improvements, provide clear rationale and drop-in code replacements for the modified CSS and JSX files.

---
"""

core_files = [
    ("DESIGN SYSTEM SPECIFICATION", "AGENTS.md"),
    ("PACKAGE CONFIGURATION", "package.json"),
    ("GLOBAL CSS & DESIGN TOKENS", "src/index.css"),
    ("APP & WORKBENCH STYLING", "src/App.css"),
    ("MODULE CSS: IN-VIEW TITLE", "src/components/ui/in-view-title.module.css"),
    ("MODULE CSS: TEXT REVEAL", "src/components/ui/text-reveal.module.css"),
    ("MAIN APP CONTAINER", "src/App.jsx"),
    ("NAVIGATION BAR", "src/components/Navbar.jsx"),
    ("HERO & ABOUT ORCHESTRATION", "src/components/HeroAboutExperience.jsx"),
    ("PAGE TRANSITIONS", "src/components/SectionTransition.jsx"),
    ("SKY GRADIENT WEBGL/CSS CANVAS", "src/components/SkyGradient.jsx"),
    ("ATMOSPHERIC HORIZON TRANSITION", "src/components/transitions/AtmosphericHorizon.jsx"),
    ("SECTION: ABOUT INTRO & METRICS", "src/components/sections/AboutIntroSection.jsx"),
    ("SECTION: PRODUCT STORY & CORE VALUE", "src/components/sections/ProductStorySection.jsx"),
    ("SECTION: LIVE DEMO & PLAYGROUND", "src/components/sections/LiveDemoSection.jsx"),
    ("SECTION: INTEGRATIONS & CONNECTIVITY", "src/components/sections/ConnectsToAppsSection.jsx"),
    ("SECTION: HOW IT WORKS ARCHITECTURE", "src/components/sections/HowItWorksSection.jsx"),
    ("SECTION: CUSTOMER STORIES & BENCHMARKS", "src/components/sections/CustomerStoriesSection.jsx"),
    ("SECTION: FAQ ACCORDION", "src/components/sections/FaqSection.jsx"),
    ("SECTION: INSTALL & QUICKSTART CLI", "src/components/sections/InstallSection.jsx"),
    ("SECTION: MEET YOUR FIRST BOT / AI WORKER", "src/components/sections/MeetYourFirstBotSection.jsx"),
    ("SECTION: MEET THE TEAM / FOUNDERS", "src/components/MeetTheTeam.jsx"),
    ("PAGE: 404 NOT FOUND", "src/components/NotFound.jsx"),
    ("POPOVER: TABLE OF CONTENTS HUD", "src/components/contents/ContentsPopover.jsx"),
    ("DATA: TABLE OF CONTENTS SECTIONS", "src/components/contents/contentsData.jsx"),
    ("VISUALS: INVESTORS & LOGOS", "src/components/InvestorVisuals.jsx"),
    ("VISUALS: SHIMMER PLACEHOLDERS", "src/components/ShowcaseShimmer.jsx"),
    ("UI PRIMITIVE: ORGANIC BUTTON", "src/components/ui/OrganicButton.jsx"),
    ("UI PRIMITIVE: ORGANIC CARD", "src/components/ui/OrganicCard.jsx"),
    ("UI PRIMITIVE: ORGANIC CARD SMALL", "src/components/ui/OrganicCardSmall.jsx"),
    ("UI PRIMITIVE: BORDER BEAM", "src/components/ui/BorderBeam.jsx"),
    ("UI PRIMITIVE: ANIMATED BEAM", "src/components/ui/AnimatedBeam.jsx"),
    ("UI PRIMITIVE: SHINY TEXT", "src/components/ui/AnimatedShinyText.jsx"),
    ("UI PRIMITIVE: CANDY BUTTON", "src/components/ui/CandyButton.jsx"),
    ("UI PRIMITIVE: GENERATE CTA BUTTON", "src/components/ui/GenerateButton.jsx"),
    ("UI PRIMITIVE: STATS COUNTER", "src/components/ui/StatsCounter.jsx"),
    ("UI PRIMITIVE: AMETHYST CORE SCULPTURE", "src/components/ui/AmethystCoreSculpture.jsx"),
    ("UI PRIMITIVE: IN-VIEW TITLE", "src/components/ui/InViewTitle.jsx"),
    ("UI PRIMITIVE: TEXT ANIMATE", "src/components/ui/TextAnimate.jsx"),
    ("UI PRIMITIVE: TEXT REVEAL", "src/components/ui/TextReveal.jsx"),
    ("UI PRIMITIVE: SCROLL TEXT REVEAL", "src/components/ui/ScrollTextReveal.jsx"),
    ("UI PRIMITIVE: MORPH TEXT", "src/components/ui/MorphText.jsx"),
    ("UI PRIMITIVE: FAQ ACCORDION ITEM", "src/components/ui/FaqAccordion.jsx"),
    ("UI PRIMITIVE: HORIZONTAL ICONIC SKELETON", "src/components/ui/HorizontalIconicSkeleton.jsx"),
    ("TOKENS: MOTION CURVES & TIMING", "src/components/ui/motion-tokens.js"),
    ("LIBRARY: UTILS & CLSX MERGE", "src/lib/utils.js"),
    ("LIBRARY: REVEAL & VIEWPORT CONFIG", "src/lib/reveal.js"),
    ("SECTION: OVERVIEW SECTION (FULL VIEW)", "src/components/sections/OverviewSection.jsx"),
    ("COMPONENT: AGENT WORKSPACE (RICH HUD)", "src/components/AgentWorkspaceSection.jsx"),
    ("COMPONENT: ABOUT SECTION (EXPANDED)", "src/components/AboutSection.jsx"),
    ("COMPONENT: BUILD IN PRODUCTION HERO", "src/components/BuildInProduction.jsx"),
    ("COMPONENT: HERO SECTION STANDALONE", "src/components/HeroSection.jsx")
]

def generate():
    out_lines = [prompt_header]
    out_lines.append("## 📋 TABLE OF CONTENTS\n")
    for i, (title, path) in enumerate(core_files, 1):
        anchor = path.replace("/", "-").replace(".", "-").lower()
        out_lines.append(f"{i}. [{title} (`{path}`)](#{anchor})")
    
    out_lines.append("\n---\n\n")

    for i, (title, path) in enumerate(core_files, 1):
        if not os.path.exists(path):
            continue
        with open(path, "r", encoding="utf-8") as f:
            content = f.read()

        ext = path.split(".")[-1]
        lang = "css" if ext == "css" else "jsx" if ext == "jsx" else "json" if ext == "json" else "javascript" if ext == "js" else "markdown"
        anchor = path.replace("/", "-").replace(".", "-").lower()

        out_lines.append(f'<a id="{anchor}"></a>')
        out_lines.append(f"## File {i}/{len(core_files)}: {title}")
        out_lines.append(f"**Path:** `{path}`\n")
        out_lines.append(f"```{lang}\n{content}\n```\n")
        out_lines.append("---\n")

    full_output = "\n".join(out_lines)

    for filename in ["AMETHYST_WEBSITE_CODEBASE.md", "AMETHYST_WEBSITE_CODEBASE.txt"]:
        with open(filename, "w", encoding="utf-8") as f:
            f.write(full_output)

    print(f"Successfully created AMETHYST_WEBSITE_CODEBASE.md and .txt")
    print(f"Total size: {len(full_output) / 1024:.2f} KB ({len(full_output)} bytes)")
    print(f"Total lines: {full_output.count(chr(10))}")

if __name__ == "__main__":
    generate()

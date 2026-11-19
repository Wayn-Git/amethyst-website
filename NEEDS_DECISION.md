# Needs Decision

This document lists design-system token mappings that are ambiguous, require trade-off consideration, or intentionally preserved display weights/sizes.

| File | Line | Current Value | Proposed Value | Context / Reason | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `src/components/sections/ConnectsToAppsSection.jsx` | 17, 170 | SVG brand hexes (`#EA4335`, `#E01E5A`, `#36C5F0`, `#0ACF83`, etc.) | Kept authentic brand SVG fills | Third-party partner brand logos (Google, Slack, Spotify, Figma). Modifying them breaks brand fidelity. | Kept as Exception |
| `src/components/ui/BotCrewIllustration.jsx` | multiple | Multicolored SVG character fills (`#67E8F9`, `#06B6D4`, `#EC4899`, etc.) | Tokenized primary robot bodies to `#873FFF`, `#181F2F`, `#0E131F`; preserved minor decorative accents | Complex illustrative SVG character artwork. | Documented Exception |
| `src/components/Navbar.jsx` | 216 | `font-extrabold` (800) | Preserved 800 weight | Amethyst uppercase logo wordmark in navigation bar. Weight 800 preserved for brand identity. | Kept as Exception |
| `src/components/Footer.jsx` | 185, 203 | `text-[16vw]`, `text-[18vw]` | Replaced with `text-display-wordmark` (`clamp(6rem, 16vw, 16rem)`) | Massive background wordmark Amethyst in footer. Tokenized as fluid clamp display token. | Tokenized |

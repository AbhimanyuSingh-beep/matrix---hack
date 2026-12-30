# Matrix Multimedia Club — Schedule & Timeline Module

Bold, scroll-driven **React + Vite + Tailwind CSS + `motion`** implementation of the Schedule / Timeline page for the **Matrix Multimedia Club (VIT Bhopal)** hackathon website.

## Local Setup

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Key Features
- **Parallax pixel-art hero** (`ScheduleHero.jsx`) using local Figma artwork (`pixel-moon-clouds.png`, `mmc-mascot.png`) with scroll-linked counter-drift and pixel display typography.
- **Scroll-drawn glowing neon timeline** (`GlowingTimeline.jsx`) driven by `useScroll` + `useSpring` — a cyan→lavender→magenta beam draws down the dashed spine with a traveling comet spark.
- **Alternating interactive milestone cards** (`TimelineMilestone.jsx`) — dramatic slide/tilt entrance reveals, live center-viewport node ignition, cursor spotlight hover glow, micro 3D tilt, click-to-expand details, deep-link copying (`#event-<id>`), and `.ics` export once dates lock.
- **Stage chapter gates** (`PhaseBanner.jsx`) dividing `PRE-EVENT`, `DAY 01`, and `DAY 02`.
- **Sticky filter HUD & `SCHEDULE.txt` export** (`TimelineSection.jsx`) with animated active pill, scroll progress bar, and back-to-top button.

## Project Structure

```text
src/
├── assets/                   # Local Figma artwork (zero expiring URLs)
│   ├── pixel-moon-clouds.png # Figma node 457:2487 (hero parallax sky)
│   ├── mmc-mascot.png        # Figma node 457:2449 (pixel mascot, bg removed)
│   ├── twilight-road-bg.png  # Figma node 457:2456 (timeline backdrop)
│   └── footer-camp-scene.png # Figma node 457:2465 (campfire finish strip)
├── components/
│   ├── motionPresets.js      # Shared motion/react springs & variants
│   ├── FlourishDivider.jsx   # Ornamental divider from Figma node 457:2
│   ├── ScheduleHero.jsx      # Parallax pixel hero header
│   ├── PhaseBanner.jsx       # Stage gate dividers (Stage 00 / 01 / 02)
│   ├── TimelineMilestone.jsx # Alternating scroll-reactive card + drawer
│   ├── GlowingTimeline.jsx   # Scroll-drawn glowing spine + beacon
│   └── TimelineSection.jsx   # Drop-in complete section component
├── data/
│   └── schedule.js           # Single source of truth for events & phases
├── pages/
│   └── SchedulePage.jsx      # Standalone route wrapper (/schedule)
├── utils/
│   └── calendar.js           # Client-side SCHEDULE.txt & .ics exporters
├── App.jsx                   # Preview shell (strip when mounting in router)
├── index.css                 # Tailwind v4 theme tokens & motion fallbacks
└── main.jsx
```

## Updating Content
Edit only `src/data/schedule.js` to swap confirmed dates, times, venues, speakers, and ISO timestamps. Setting `confirmed: true` with `icsStart`/`icsEnd` activates one-click `.ics` calendar downloads automatically.
"# matrix---hack" 
"# tatva-hack" 
"# tatva-hack" 

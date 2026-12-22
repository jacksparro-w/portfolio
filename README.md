# Brajin S J — Next.js Animated Portfolio

Migrated Next.js (App Router + TypeScript + Tailwind CSS) version of Brajin S J's Cofounder.co-inspired animated developer portfolio, preserving every visual detail, interaction, and 60fps animation.

## Key Features & Animations
- **Adaptive Sticky Header (`src/components/SiteHeader.tsx`)** — Transitions from translucent hero glass pills to frosted cream chrome on scroll, with responsive mobile navigation.
- **Full-Viewport Animated Hero (`src/components/HeroSection.tsx`)** — Breathing rooftop artwork (`ambientBreath`), cursor parallax (`translate3d`), dual swaying sunbeams & lens flare, staggered hero entrances, sequential iOS-style Live Build Feed with replay, pulsing scroll cue pill, and 4×24 mosaic square-block fade (`MosaicEdge.tsx`).
- **60fps 12-Layer HTML5 Canvas Engine (`HeroSection.tsx`)** — Drifting clouds, flapping birds, expanding water ripples, twinkling glints, pulsing cyan cube glow, orbiting sparks, curling mug steam, mouse-repelled dust motes & tumbling petals, sinusoidal wind ribbons, falling droplets, floating bokeh orbs, and interactive click particle bursts.
- **Interactive macOS Engineering Workspace (`src/components/WorkspaceSection.tsx`)** — App dock switching across Overview, Projects, Internship, Skills, and Education, paired with a resume-grounded interactive Q&A chat pane.
- **3-Step Expanding Process Accordion (`src/components/ProcessSection.tsx`)** — Smooth `flex-grow` cubic-bezier transitions across Architect, Build, and Ship stages.
- **6-Card Asymmetric Frosted Bento Grid (`src/components/ToolkitSection.tsx`)** — Sky-gradient backdrops with frosted glass widgets.
- **Interactive Projects Carousel, Modal & Toast (`src/components/BuildsSection.tsx`, `src/components/PortfolioApp.tsx`)** — Metric sparklines, pill tabs, pagination dots, Esc/backdrop-dismissible detail modal, email clipboard copy toast, and mosaic-fade illustrated footer (`src/components/CtaAndFooter.tsx`).

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

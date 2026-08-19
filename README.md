# CareerOS — Personal Career Command Center

> *"Your career deserves a command center."*

CareerOS turns the messy, fragmented job-search process into a single visual mission board. Instead of jumping between 10 browser tabs, spreadsheets, Apple Notes, and calendar invites, CareerOS organizes your entire job search into a spatial journey: **DISCOVER → APPLY → PREPARE → FOLLOW UP → MOVE FORWARD**.

Built for the **Acdyon Technologies Frontend Challenge (Part 2 — The Premium Home Page)**.

---

## 📱 Mobile 390px & Zero Horizontal Overflow Guarantee

> [!IMPORTANT]
> CareerOS has been strictly designed and verified for 390px mobile viewports and 1440px desktop displays. Zero horizontal scrolling (`overflow-x: hidden`) occurs across all device widths.

### Mobile 390px Adaptation Details:
1. **Vertical Journey Timeline (`CareerMap.jsx`)**: Spatial 2D map nodes automatically adapt into a vertical journey timeline on screens smaller than 768px (`block md:hidden`).
2. **Mobile Navigation Overlay (`Navbar.jsx`)**: Clean hamburger toggle drawer with minimum 44px tap targets.
3. **Responsive Grid Controls**: Grid columns gracefully collapse to 1-column layouts (`grid-cols-1 md:grid-cols-3`) on mobile viewports.
4. **Typography Scaling**: Headings dynamically scale down (`text-3xl sm:text-5xl md:text-6xl`) to avoid text wrapping clipping or horizontal overflow.

---

## 🚀 Product Concept & Vision

Generic SaaS landing pages focus on generic purple gradients, fabricated user statistics, and meaningless feature cards. CareerOS takes an intentional editorial approach inspired by **Mission Control**, **Career Journey Mapping**, and **Premium Developer Tooling**.

### Key Concept Pillars:
1. **Warm Human Palette**: Warm Oat/Cream background (`#F7F5F0`), Deep Obsidian text (`#191A1C`), and Burnt Terracotta Rust accents (`#D95338`).
2. **Predictive "Next Move" Engine**: Moves beyond passive record-keeping to dynamically calculate your single highest-leverage preparation task.
3. **Designed for Decisions**: Categorizes opportunities into **DO NOW**, **WAIT**, and **LET GO** to protect candidate mental energy.
4. **Honest Design Guarantee**: Zero fake testimonials, fake user counts, or fabricated customer logos.

---

## ⚡ Features & Component Architecture

- **Navbar (`src/components/Navbar.jsx`)**: Minimalist header with live system telemetry status pill (`SYS: STANDBY` / `SYS: ACTIVE`), desktop nav, and responsive mobile drawer for 390px viewports.
- **Hero & Mission Control (`src/components/Hero.jsx`, `src/components/MissionControl.jsx`)**: Large editorial display typography with an interactive right-hand HUD preview. Micro-interaction activates node progression when hovering `Enter CareerOS →`.
- **Fragmented Workflow (`src/components/FragmentedWorkflow.jsx`)**: Demonstrates the chaos of scattered tabs (LinkedIn, Indeed, Naukri, Sheets, Resume.pdf, Notes) and provides an interactive toggle to consolidate them into a unified CareerOS stream.
- **The Career Map (`src/components/CareerMap.jsx`)**: Spatial interactive stage map (Discover, Apply, Interview, Follow Up, Offer) with inspectable node cards. Auto-adapts into a zero-overflow vertical journey on mobile screens.
- **Next Move Command (`src/components/NextMove.jsx`)**: Priority action engine with interactive preparation checklists, task tags, and progress meter.
- **Editorial Showcase (`src/components/FeatureShowcase.jsx`)**: 4-part visual demonstration grid highlighting map view, priority tasks, pipeline velocity, and interview context.
- **Designed for Decisions (`src/components/DecisionSection.jsx`)**: 3 decision columns for workload prioritization.
- **Honesty Banner (`src/components/HonestyBanner.jsx`)**: Explicit commitment to transparent product language without fabricated social proof.
- **Easter Egg (`src/components/EasterEgg.jsx`)**: Konami Code listener (`↑ ↑ ↓ ↓ ← → ← →`) triggering a developer override status modal.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite 5
- **Styling**: Tailwind CSS v3 with custom tactical grid utilities and font tokens
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Google Fonts (*Space Grotesk*, *Plus Jakarta Sans*, *JetBrains Mono*)
- **Deployment**: Vercel ready (Static SPA)

---

## 💻 Local Setup Instructions

### Prerequisites
- Node.js `v18.0.0` or higher
- npm `v9.0.0` or higher

### Installation & Development Server

```bash
# 1. Clone or navigate to the project directory
cd Acdyon

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Open `http://localhost:5173` in your browser to view CareerOS live.

---

## 📦 Production Build

To compile a minified production build:

```bash
npm run build
```

The output assets will be generated in the `/dist` folder. To preview the production bundle locally:

```bash
npm run preview
```

---

## 🌐 Vercel Deployment Steps

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: complete CareerOS frontend challenge submission"
   git remote add origin https://github.com/YOUR_USERNAME/careeros.git
   git push -u origin main
   ```
2. Log into [Vercel](https://vercel.com) and click **Add New Project**.
3. Import the `careeros` repository.
4. Framework Preset will be automatically detected as **Vite**.
5. Click **Deploy**. Vercel will output a live production URL.

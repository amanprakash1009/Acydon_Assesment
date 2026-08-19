# Architectural & Design Decisions — CareerOS

> **Acdyon Technologies Frontend Challenge Submission**

---

### 1. Why this implementation approach instead of the obvious alternative?

**Approach**: A custom, lightweight React + Vite architecture utilizing Tailwind CSS v3 with CSS variables and custom utility classes, avoiding heavy UI component libraries (like shadcn or Material UI) or generic SaaS landing page templates.

**Rationale**: 
The obvious alternative for a landing page challenge is using a pre-packaged template or generic SaaS layout. However, templates result in generic AI-looking aesthetics (floating purple gradients, standard 3-column card grids, sci-fi HUD clutter) that fail to create a memorable, authentic product concept.

By building bespoke React components from scratch:
- We retain total line-by-line control over the **Human Editorial aesthetic** (warm oat/cream background `#F7F5F0`, deep obsidian text `#191A1C`, soft borders `#E3DDD4`, and organic burnt sienna / terracotta rust accents `#D95338`).
- We achieve zero-runtime overhead, lightweight bundle sizes (~200KB minified), and instant hot-reloading in Vite.
- We implement spatial visual logic (e.g., the interactive `CareerMap` and signature `MissionControl` hover activation) natively via React component state and CSS transitions without external canvas dependencies or sci-fi jargon clutter.

---

### 2. What trade-off did I make under the time limit and what would I do with a real week?

**Trade-Off Made Under Time Limit**:
- **Simulated Telemetry vs. Full Backend Persistence**: The spatial career map nodes and preparation task toggles use reactive local React component state (`useState`) with illustrative demo data rather than a full Supabase/PostgreSQL backend integration with persistent drag-and-drop state.
- **Mobile Responsive Layout Mode (390px)**: For 390px viewports, rather than forcing a complex 2D canvas zoom/pan interface, the spatial map gracefully transforms into a clean, vertical journey timeline to guarantee zero horizontal overflow and optimal touch targets.

**What I Would Build With a Full Week**:
1. **Full CRUD & Persistence**: Integrate Supabase / IndexedDB to allow candidates to create custom mission boards, drag nodes between stages, upload PDF resumes, and track live application emails.
2. **Browser Extension Integration**: Build a Chrome Extension to ingest job descriptions directly from LinkedIn/Indeed into CareerOS with 1 click.
3. **AI Interview Prep Sandbox**: Add a real-time LLM-powered mock technical interview simulator directly inside the `Next Move` preparation drawer.

---

### 3. Where did I use AI and what did I personally verify or change?

**AI Usage**:
- **Structure Scaffolding**: Utilized AI as a high-velocity pair programmer to scaffold initial React component signatures (`Navbar`, `Hero`, `CareerMap`, `NextMove`, `DecisionSection`).
- **Demo Data Generation**: Generated structured JSON arrays for realistic engineering role telemetry (comp ranges, velocity indices, preparation tasks).

**Personal Verification & 390px Mobile Responsive Verification**:
- **Strict 390px & 1440px Verification**: Verified layout behavior down to 390px (and 320px) viewports with zero horizontal scrolling (`overflow-x: hidden`).
- **Human Palette Crafting**: Replaced generic high-contrast dark gradients with a hand-curated warm editorial color system (`#F7F5F0` warm cream, `#191A1C` obsidian, `#D95338` terracotta rust, `#4A6B6C` muted sage).
- **Purging Bot/Sci-Fi Clutter**: Removed robotic jargon labels (e.g., `VECT-01`, `NODE LAT 01`, `SYS_OVERRIDE`) to make the interface look like a real, thoughtful product built by a human designer for ambitious engineers.
- **Honesty Guarantee**: Strictly purged all boilerplate template assets, fake customer reviews, logo ribbons, and artificial user count badges.

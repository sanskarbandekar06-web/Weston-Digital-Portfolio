# WESTON DIGITAL — EDITORIAL PORTFOLIO ATELIER

A high-fashion, editorial digital portfolio and atelier website implemented for **Weston Digital**. Built with modern Vanilla CSS, semantic HTML5, and modular JavaScript using Vite.

---

## 🏛️ Design System & Aesthetic Foundation

The implementation strictly follows the approved **Editorial Studio & Atelier** design system (`stitch_weston_digital_creative_portfolio/editorial_studio_atelier/DESIGN.md`):

- **Color Palette**:
  - Base Canvas: `#f7f1ea` (warm unbleached paper tone) / `#fff8f4`
  - Container Surfaces: `#ece2d7` (soft alabaster cardstock) / `#f3eae0`
  - Primary / Charcoal Soot: `#1e1c1a` (deep printer’s ink)
  - Secondary / Blush-Mauve / Terra Taupe: `#c29b88` / `#775747` / `#ffd4bf`
  - Inverted Dark Vault: `#191816` / `#252320`
  - Editorial Hairline Rules: `rgba(30, 28, 26, 0.14)`
- **Typography (Google Fonts)**:
  - Display & Headlines: `Oswald` (uppercase, condensed industrial authority)
  - Body & Project Briefs: `DM Sans` (clean geometric sans)
  - Labels & Monospace Metadata: `Space Grotesk` (tracked `0.08em` to `0.14em`)
  - Editorial Script Flourishes: `Playfair Display` (italic) & `Instrument Serif` (italic)
- **Grid & Framing**:
  - 12-column architectural grid with 1px editorial hairlines
  - Pill badges (`9999px`) and softened card radii (`4px`)
  - Refined device frames (`1rem`–`1.5rem` curvature) for 9:16 vertical reels and interactive browser viewports

---

## 🚀 Pages & Features Implemented

### 1. Homepage (`#/`)
- **Editorial Hero**:
  - Top meta bar with live studio status, archive volume, and senior collective credits.
  - Oversized condensed masthead typography with cursive flourish (`the 2026 squad roster`).
  - **4-Person Hero Grid**: Prominently features all four team members in individual cards with their roles, tenure badges, and hover duotone transitions.
  - **Roster Switcher Toggle**: Allows instant switching between **Current Collective (Supplied Team Photos)** and **Approved Atelier Roster (Editorial Prototype)**.
  - Telemetry statistics: `180+` Completed Commissions, `42M+` Weekly Video Views, `14` Editorial Awards, `100%` In-House Scope.
- **Who We Are & The Collective**:
  - 4 capability cards for Vance (Art Direction), Sterling (Digital Architecture), Kross (Motion & 3D), and Lin (Viral Strategy & Growth), complete with primary tooling chips.
- **My Work Includes (Featured Works Matrix)**:
  - Asymmetrical 7:5 layout featuring **Aura Spatial Soundworks** with an interactive sound visualizer, **Velo Urban Mobility**, and **Curated Omnichannel Feed**.
  - Functional discipline filter pills that toggle displayed projects in real time.
- **Interactive Audio Waveform Visualizer**:
  - Real-time HTML5 Canvas harmonic sine wave simulation with frequency controls (Sub-Bass 32Hz, Mid Resonance 1.28kHz, Spatial Air 16kHz).
  - Web Audio API generative chord synthesizer with play/pause and mute controls.
- **Videography & Kinetic Reels (Dark Inverted Vault)**:
  - 4 vertical 9:16 phone mockup frames with play indicators, 4K ProRes badges, and duration stamps.
  - Clicking any reel opens the interactive 9:16 vertical video player modal.
- **Case Snapshot & Telemetry**:
  - Editorial case study preview for Aura Soundworks with conversion velocity curve and billboard imagery.
- **Creative Workflow & Delivery Cadence**:
  - 4-phase sequential roadmap (Phases 1 through 4) with durations and locked milestones.
- **CMS Schema Architecture**:
  - Interactive table displaying structured data records, contributor bindings, and publication status (`PUBLISHED` / `DRAFT`).
- **Initiate a Project Commission**:
  - Responsive commission intake form with discipline pill selectors, budget tier dropdown, and validation.

### 2. Portfolio / All Works Archive (`#/works`)
- Faithful implementation of `works_portfolio_archive/screen.png`.
- **Working Category Filters**: `All Works (48)`, `Web & Systems (14)`, `Social Campaigns (16)`, `Video & 9:16 Reels (12)`, and `Brand Identity (6)`.
- **Real Search Filter**: Filter projects by client name, material, technology, or keyword.
- **Collective Works Display**: Unified presentation of studio outputs across all four practitioners without siloed individual work pages.
- **View Toggle**: Grid view vs single-column list view.
- **Empty State**: Clear fallback when no projects match active criteria, with a one-click reset button.
- Retainer commission intake banner.

### 3. Project Case Studies (`#/case-study/:slug`)
- Reusable case study template referencing `case_study_aura_soundworks/screen.png`.
- Project overview, client metadata, and squad attribution badges.
- Inverted telemetry banner (+312% audience uptake, 4.8M reach, 0.42s latency, 99.4% stability).
- Problem Space vs The Weston Intervention with pull quote.
- Spatial Engine & Checkout Flow with live canvas visualizer and mobile checkout mockup.
- Vertical Cinematics & Packaging (3 vertical reels + Shibuya 3D Billboard & sustainable packaging photos).
- Headless pipeline specifications (Next.js 15, Three.js GLSL, Shopify Storefront API, Sanity Studio) + legacy vs Weston benchmark delta comparison table.
- Launch benchmarks (+142% conversion velocity, 4m 12s immersion, 38% retention).
- Previous and next project navigation.

### 4. Team Squad Directory (`#/team`)
- Faithful implementation of `team_squad_directory/screen.png`.
- 4 principal dossiers arranged in exact sequence:
  1. **Sanskar Bandekar** — Web Developer (~1.5 yrs exp) & Social Media Handling
  2. **Durwank Parab** — Social Media Handler & Video Editor
  3. **Amey Dalvi** — Marketing Head & Manager
  4. **Parth Patil** — Web Developer (~2.5 yrs exp)
- Original portraits from WhatsApp photo archive.
- Manifesto Note #08 ("The Senior Agile Atelier").
- **Collaborative Practice Architecture**: Squad Synergy Matrix table comparing retainers, web builds, and video sprints.
- 4-stage sprint cadence cards (Brief Alignment, Parallel Forge, Algorithmic Push, Handoff & Scale).
- Direct collective works navigation (`#/works`).

### 6. Services & Studio Delivery Workflow (`#/services`)
- Faithful implementation of `services_workflow/screen.png`.
- Studio hero block with Venice Beach atelier imagery.
- **Core Disciplines Matrix**: 6 service cards with delivery timelines, descriptions, included deliverables, and technology tags.
- **4-Step Sprint Cadence**: Phases 01 through 04 with milestone deliverables.
- **Engagement Tiers**: Tier A (Single Discipline Sprint), Tier B (Full Flagship Launch — Recommended), and Tier C (Strategic Retainer).
- Editorial showcase photography trio.
- Bottom project brief commission form.

### 7. 9:16 Kinetic Video & Social Portfolio (`#/reels`)
- Dedicated showcase for vertical 9:16 videography and omnichannel social campaigns.
- Vertical phone frames with duration badges, view counts, and category tabs (Fashion & Runway, Beauty & Skincare, Streetwear, 3D & Tech).
- Instagram-style flatlay carousels, 3D billboard captures, and print monograph spreads.

### 8. Interactive 9:16 Reel Player Modal
- Accessible vertical video player simulation.
- Sound toggle (`Muted` by default, unmutable on tap, respecting reduced-motion and sound policies).
- Animated scrub bar and play/pause controls.
- Client metadata and contributor credits.

### 9. Contact Page (`#/contact`)
- Responsive commission intake with service selection pills, budget selector, timeline picker, and project brief textarea.
- Client-side validation with instant feedback banner and toast notification.
- Documented backend integration specifications (e.g., Resend, SendGrid, or custom Node API).

### 10. Additional States & Infrastructure
- Branded editorial 404 page (`#/404`).
- Non-intrusive toast notifications.
- Fully responsive across Desktop (1200px+), Tablet (768px–1023px), and Mobile (<768px).
- Mobile bottom app bar for quick touch navigation.

---

## 🛠️ Technology Stack & Architecture

- **Build Tool**: Vite v6.4
- **Language**: Vanilla JavaScript (ES Modules)
- **Styling**: Vanilla CSS with CSS custom properties (Tokens architecture)
- **Fonts**: Google Fonts (`Oswald`, `DM Sans`, `Space Grotesk`, `Playfair Display`, `Instrument Serif`)
- **Audio / Graphics**: HTML5 Canvas 2D Context + Web Audio API (Generative synthesizer)
- **Routing**: Lightweight hash router (`#/`, `#/works`, `#/case-study/:id`, `#/team/:id`, etc.)

---

## 📦 How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# The website will be available at http://localhost:5173/

# 3. Build production bundle
npm run build
```

---

## 🔮 Phase 6: Future Team CMS Integration

The data architecture in `src/data/` has been prepared to seamlessly decouple and bind to a headless CMS (such as Sanity Studio, Medusa, Strapi, or Supabase):

- `src/data/projects.js` maps 1:1 to a `project` document schema.
- `src/data/team.js` maps 1:1 to a `teamMember` document schema.
- `src/data/services.js` maps 1:1 to a `serviceOffering` schema.
- `src/data/cmsSchema.js` provides the configuration and publishing status model (`status: 'PUBLISHED' | 'DRAFT'`).

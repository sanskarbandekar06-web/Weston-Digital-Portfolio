---
name: Editorial Studio & Atelier
colors:
  surface: '#fff8f4'
  surface-dim: '#e3d8ce'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fef2e7'
  surface-container: '#f8ece1'
  surface-container-high: '#f2e6dc'
  surface-container-highest: '#ece1d6'
  on-surface: '#201b14'
  on-surface-variant: '#4b4640'
  inverse-surface: '#362f29'
  inverse-on-surface: '#fbefe4'
  outline: '#7d766f'
  outline-variant: '#cec5bd'
  surface-tint: '#615e5b'
  primary: '#020201'
  on-primary: '#ffffff'
  primary-container: '#1e1c1a'
  on-primary-container: '#888481'
  inverse-primary: '#cbc5c2'
  secondary: '#775747'
  on-secondary: '#ffffff'
  secondary-container: '#ffd4bf'
  on-secondary-container: '#7a5a49'
  tertiary: '#030201'
  on-tertiary: '#ffffff'
  tertiary-container: '#201c18'
  on-tertiary-container: '#8b837e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e7e1de'
  primary-fixed-dim: '#cbc5c2'
  on-primary-fixed: '#1d1b19'
  on-primary-fixed-variant: '#494644'
  secondary-fixed: '#ffdbcb'
  secondary-fixed-dim: '#e8beaa'
  on-secondary-fixed: '#2c1609'
  on-secondary-fixed-variant: '#5d4031'
  tertiary-fixed: '#eae1da'
  tertiary-fixed-dim: '#cec5bf'
  on-tertiary-fixed: '#1f1b17'
  on-tertiary-fixed-variant: '#4b4641'
  background: '#fff8f4'
  on-background: '#201b14'
  surface-variant: '#ece1d6'
typography:
  display-xl:
    fontFamily: Oswald
    fontSize: 96px
    fontWeight: '700'
    lineHeight: 96px
    letterSpacing: 0.02em
  display-xl-mobile:
    fontFamily: Oswald
    fontSize: 52px
    fontWeight: '700'
    lineHeight: 54px
    letterSpacing: 0.02em
  display-lg:
    fontFamily: Oswald
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 68px
    letterSpacing: 0.03em
  display-lg-mobile:
    fontFamily: Oswald
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Oswald
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: 0.04em
  headline-md:
    fontFamily: Oswald
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: 0.04em
  headline-sm:
    fontFamily: Oswald
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 26px
    letterSpacing: 0.05em
  body-lg:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 21px
  body-sm:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 17px
  label-lg:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.08em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.12em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 13px
    letterSpacing: 0.14em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system channels an elevated editorial fashion layout inspired by high-end print lookbooks, agency portfolios, and contemporary digital curation. It blends architectural layout discipline with sensory warmth: tactile taupe, brushed clay, soft blush mauve, and charcoal ink surfaces.

The style operates at the crossroads of **High-Fashion Editorial** and **Refined Creative Agency Minimalism**. It rejects generic dashboard aesthetics in favor of tight magazine columns, distinct framing rules, oversized condensed display typography, and deliberate typographic tension between bold industrial headers and delicate italic/cursive flourishes.

The interface should evoke:
- **Curated exclusivity**: Unhurried pacing, generous negative space balanced against tight micro-margins and framing.
- **Editorial authority**: Purposeful art direction, disciplined photo-grid collages, and prominent typography.
- **Warm tactile modernism**: Understated luxury achieved through organic earth neutrals rather than cold synthetic grays.

## Colors

The color palette is rooted in tactile paper stock, warm sand, and charcoal printer’s ink:

- **Primary (`#1E1C1A`)**: Deep charcoal soot. Used for dominant typography, bold header treatments, high-emphasis icons, and structural divider lines.
- **Secondary (`#C29B88`)**: Warm blush-mauve / terra taupe. Serves as an accent for editorial tags, highlighted badges, active pill states, and creative callouts.
- **Tertiary (`#7A736E`)**: Muted warm stone. Used for secondary body text, captions, date stamps, and understated borders.
- **Neutral (`#D7CCC2`)**: Sand taupe ground. Provides the base canvas tint, creating a soft, unbleached paper ambiance rather than stark clinical white.

### Surface Hierarchy
- **Canvas Base**: `#D7CCC2` (Warm sand paper tone)
- **Surface Elevation 1 (Card/Container)**: `#E4DDD6` (Soft alabaster wash for cards and module containers)
- **Surface Elevation 2 (Elevated Inset)**: `#ECE6DF` (Highlight surfaces, inner phone frame mocks, and modal backgrounds)
- **Surface Dark (Inverted Module)**: `#2A2725` (For dark feature panels and contrast blocks)
- **Surface Dark Card**: `#383431` (For cards resting inside dark feature blocks)

### Semantic & Border Tokens
- **Editorial Hairline**: `rgba(30, 28, 26, 0.14)` for light modes; `rgba(215, 204, 194, 0.2)` on dark surfaces.
- **Active State / Selection**: `#C29B88` with text rendered in `#1E1C1A` or pure `#FFFFFF` depending on contrast context.

## Typography

The typographic hierarchy is inspired by oversized magazine mastheads and high-fashion spreads:

- **Display & Headlines (`Oswald`)**: All uppercase, condensed, high-impact sans-serif. Used with slight letter-spacing expansions to create architectural rhythm. Headline headers command immediate focal weight.
- **Body (`DM Sans`)**: Clean, low-contrast, contemporary geometric sans-serif that ensures effortless legibility across editorial descriptions, project briefs, and bio copy.
- **Labels & Navigation (`Space Grotesk`)**: Monospaced-leaning geometric sans applied with full uppercase and generous tracking (`0.08em` to `0.14em`). Delivers technical, creative agency precision across category tags, status chips, and table metadata.
- **Script Accents (Editorial Flourish)**: For distinctive cursive callouts (e.g. signature overlays, "get to know me", handwritten annotations), pair layout displays with a fluid, organic brush script layer positioned intentionally crossing grid boundaries.

## Layout & Spacing

The layout philosophy mirrors multi-column editorial print layouts, utilizing a disciplined **12-column modular grid** framed with thin editorial partition lines.

### Layout Rhythm
- **Outer Margins**: Tight margins on mobile (`1rem`) expanding to a stable frame on desktop (`3rem`).
- **Section Blocking**: Content is structured in tight editorial boxes. Rather than floating freely, modules are organized in distinct boxed panels separated by 1px neutral hairline rules or framed containment cards.
- **Collage & Reflow**:
  - **Desktop (12 Columns)**: Split views with asymmetrical proportions (e.g., 5-col profile hero paired with 7-col case study matrix).
  - **Tablet (8 Columns)**: 4-column balanced pairings; media phone mockups wrap into 2x2 grids.
  - **Mobile (4 Columns)**: Single-column stacked cards with horizontal scroll carousels for multi-part phone frames and asset reels.

## Elevation & Depth

This design system avoids heavy drop shadows and artificial neomorphic blur. Hierarchy is established through **tonal layering**, **structural hairlines**, and **tactile framing**:

- **Tonal Stepping**: Depth is conveyed by stepping shades of warm stone: base canvas (`#D7CCC2`) holds modules in `#E4DDD6`, with active inputs and inner phone mockups elevated to `#ECE6DF`. Inverted focus blocks adopt dark charcoal (`#2A2725`).
- **Editorial Ghost Borders**: High-precision 1px borders using `rgba(30, 28, 26, 0.12)` provide clean containment without visually cluttering the composition.
- **Micro-Shadow Accent**: When an element must float (such as an interactive badge, floating quick-action pill, or modal sheet), use a whisper-soft, warm-tinted shadow:
  `box-shadow: 0 8px 24px -4px rgba(30, 28, 26, 0.08)`.

## Shapes

The design uses a **Soft Architectural (`1`)** shape language that blends razor-sharp editorial corners with softened edges for interactive controls:

- **Cards & Editorial Frames**: Subtly softened corners (`0.25rem` / `4px`) preserve the look of printed magazine panels and trimmed cardstock.
- **Chips, Badges & Pill Buttons**: Full rounded pill geometries (`9999px`) for interactive qualification chips, platform links, and CTAs, matching the reference's signature rounded qualification capsules.
- **Mockups & Media Frames**: Phone frames, video showcases, and portrait containers utilize refined curvature (`1rem` to `1.5rem`) to authentically replicate handheld digital devices.

## Components

### Buttons
- **Primary Action**: Solid `#1E1C1A` fill with `#FFFFFF` or `#D7CCC2` uppercase `Space Grotesk` text. Rounded-pill (`9999px`) shape or crisp soft-square (`4px`). Subtle scale down (`0.98`) on press.
- **Secondary Action**: Clear background with a 1px `#1E1C1A` border and dark text.
- **Editorial Pill (Quick Link)**: `#ECE6DF` background, 1px border `rgba(30,28,26,0.14)`, dark charcoal text, pill radius.

### Cards & Editorial Panels
- **Standard Module**: `#E4DDD6` surface, 1px border `rgba(30, 28, 26, 0.12)`, `4px` corner radius, internal padding of `space-md` (`1rem`) to `space-lg` (`1.5rem`).
- **Dark Inverted Module**: `#2A2725` background with `#E4DDD6` text, hairline border `rgba(215, 204, 194, 0.12)`. Applied to biographical or spotlight feature blocks.

### Badges & Qualification Chips
- Pill-shaped (`9999px`), white or `#ECE6DF` surface, 1px outline in `rgba(30, 28, 26, 0.18)`, containing centered, tracked `Space Grotesk` text. Multi-line pill badges use compact vertical padding (`space-xs`).

### Device Mockup Frames (Mobile & Media Displays)
- Vertical portrait aspect ratio (9:19.5) with rounded corners (`1rem` to `1.25rem`), a solid 2px outer bezel in `#1E1C1A` or dark charcoal, and subtle top notch/island accents. Displays reel-style videography or social screen captures.

### Typography Headers & Overlays
- Master titles feature large, condensed uppercase display titles (`Oswald`) accompanied by script flourishes layered diagonally across headers or imagery.
- Section titles feature full-width top hairpins with uppercase section identifiers.

### Form Inputs
- Minimalist underline or boxed hairline fields: `#ECE6DF` background with 1px border `rgba(30, 28, 26, 0.2)`. Focus shifts border to `#1E1C1A` with zero outer glow.
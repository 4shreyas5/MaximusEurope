# Maximus — Style Reference
> warm paper under whispered serifs — a hand-set editorial spread, now carrying a restrained coastal-pastel identity, where a hairline serif at weight 300 still carries all the voice.

**Theme:** light

Maximus operates in an editorial register: a warm ivory canvas (#f4f1ea) replaces both the SaaS-standard pure white and the earlier, colder monochrome cream, and a light serif (Cormorant Garamond, weight 300) does all the headline work while Inter at a single weight (400) handles everything else. The palette is no longer strictly monochrome — it is a warm neutral editorial foundation carrying a restrained set of desaturated natural accents, led by a muted coastal green. Color here creates hierarchy, atmosphere, and brand recognition; it is never decoration for its own sake. Surfaces stay flat with no shadows; structure comes from generous border-radius (24–32px on cards, fully pill-shaped buttons), tonal surface variation between sections, and tight tracking on the serif. The result should still read like a design studio monograph or a luxury print catalog — just one with a real, memorable color identity rather than an interior in black and white.

## Color Philosophy

The earlier version of this system enforced strict monochrome — 0% colorfulness — on the theory that hierarchy should come entirely from scale, tracking, and serif/sans contrast. That produced a clean but flat result. The evolved rule:

> Maximus uses a warm neutral editorial foundation with a restrained palette of desaturated natural accents. Color creates hierarchy, atmosphere, and brand recognition rather than decoration.

Target proportions across any given page:

- **65–70%** warm neutrals (ivory canvas, ink text, stone text)
- **15–20%** white/warm-white surfaces (cards, elevated panels)
- **8–12%** Bay Green / Mist Green (the primary brand accent, in its various strengths)
- **3–5%** Dusty Sand, Terracotta, Coastal Blue combined (secondary and tertiary accents, used sparingly)

The site should read as unmistakably colored, never as colorful. If a screenshot could be mistaken for a lifestyle or startup site, too much color has been used. If it still reads as black-and-white, not enough has landed.

## Tokens — Colors

### Foundation

| Name | Value | Token | Role |
|------|-------|-------|------|
| Ink | `#171714` | `--color-ink` | Primary text, strong headings, dark sections — a warm near-black, not pure black |
| Warm Ivory | `#f4f1ea` | `--color-ivory` | Primary page canvas — replaces the earlier, colder cream |
| Warm White | `#fbf9f4` | `--color-surface` | Cards, elevated surfaces, and content areas that need to sit slightly apart from the ivory canvas |
| Soft Sand | `#e7dfd0` | `--color-sand` | Borders, dividers, subtle backgrounds, secondary surfaces — one shade deeper than the canvas |
| Stone | `#6f6c64` | `--color-stone` | Secondary and tertiary text, muted labels — never used for primary copy |

### Primary Accent — Bay Green

A sophisticated muted green inspired by coastal/bay environments. Natural, calm, intelligent, international, premium. Never bright emerald, corporate green, neon green, or fintech green.

| Name | Value | Token | Role |
|------|-------|-------|------|
| Bay Green | `#789b8a` | `--color-bay` | The main Maximus accent — primary CTA fills, index numbers, active accents, brand linework |
| Deep Bay | `#456657` | `--color-bay-deep` | Stronger accent areas, CTA hover state, occasional dark-section backgrounds, dark-green typography |
| Mist Green | `#dde8e0` | `--color-bay-mist` | Soft tinted section backgrounds, card tints, subtle visual grouping |

### Secondary Accent — Dusty Sand

Used sparingly for warmth and visual variation, never as a dominant surface.

| Name | Value | Token | Role |
|------|-------|-------|------|
| Dusty Sand | `#d8c4a8` | `--color-dusty-sand` | Small accent details, one service's accent identity, rare card tints |
| Pale Sand | `#eee6d8` | `--color-pale-sand` | Very soft section or card backgrounds, paired with Dusty Sand accents |

### Tertiary Accent — Muted Terracotta

Not a primary brand color. Exists only to keep the palette from reading as "everything is green." Extremely sparing use: a tiny editorial marker, one small accent, a rare hover state. Never allowed to dominate a section.

| Name | Value | Token | Role |
|------|-------|-------|------|
| Muted Terracotta | `#c58e78` | `--color-terracotta` | One service's accent identity, rare decorative marks |

### Supporting — Coastal Blue

Optional, extremely restrained. Used only where useful — not applied by default.

| Name | Value | Token | Role |
|------|-------|-------|------|
| Coastal Blue | `#9aaeb1` | `--color-coastal` | One service's accent identity, occasional cool counterpoint to the green/sand system |

## Tokens — Typography

Typography is unchanged from the original system. Color, not weight, now carries part of the hierarchy that used to rest entirely on scale and tracking — but the two-font, two-weight contract is non-negotiable.

### Cormorant Garamond — All headlines and display text
- **Weight:** 300 (the closest widely-available whisper-weight serif; do not substitute a heavier weight)
- **Sizes:** 20px, 28px, 40px, 72px
- **Line height:** 1.00
- **Letter spacing:** -0.03em uniformly across all sizes
- **Color:** Ink by default; Bay Green, Deep Bay, or Warm White/Ivory in specific brand-signature and dark-section contexts (see Components)

### Inter — Body text, nav items, buttons, labels, metadata
- **Weight:** 400 only — no bold, medium, or semibold
- **Sizes:** 12px, 14px, 16px
- **Line height:** 1.33, 1.43, 1.50
- **Letter spacing:** -0.013em at 12px, -0.011em at 14px, -0.009em at 16px
- **Color:** Ink for primary copy, Stone for secondary/tertiary copy, Warm White/Ivory on dark or saturated accent backgrounds

### Type Scale

| Role | Size | Line Height | Letter Spacing | Token |
|------|------|-------------|----------------|-------|
| caption | 12px | 16 | -0.013em | `--text-caption` |
| body-sm | 14px | 20 | -0.011em | `--text-body-sm` |
| body | 16px | 24 | -0.009em | `--text-body` |
| subheading | 20px | 20 | -0.03em | `--text-subheading` |
| heading-sm | 28px | 28 | -0.03em | `--text-heading-sm` |
| heading | 40px | 40 | -0.03em | `--text-heading` |
| display | 72px | 72 | -0.03em | `--text-display` |

## Tokens — Spacing & Shapes

Unchanged from the original system.

**Base unit:** 4px · **Density:** comfortable

### Border Radius

| Element | Value |
|---------|-------|
| tags | 9999px |
| cards | 24–32px |
| inputs | 8px |
| buttons | 9999px |

### Layout

- **Page max-width:** 1200px
- **Section gap:** 48px+
- **Card padding:** 28–32px
- **Element gap:** 16px

## Components

### Primary Filled CTA Button
**Role:** The primary brand action

Bay Green (`#789b8a`) background, Warm White (`#fbf9f4`) text, Inter 14px weight 400, fully pill-shaped radius (9999px), padding 10px 18px. Hover state deepens to Deep Bay (`#456657`). No border, no shadow. Ink remains available as an alternate treatment inside dark sections, but Bay Green is now the default brand CTA everywhere else. Never more than two CTA treatments visible on one screen.

### Secondary / Ghost Button
**Role:** Secondary actions alongside a primary CTA

Warm Ivory or transparent background, Ink text, Inter 14px weight 400, Soft Sand border, pill-shaped radius. Hover darkens the border toward Ink. No fill, no shadow.

### Ghost Navigation Link
**Role:** Top-level nav items and inline links

Inter 14px weight 400, Ink text, no underline by default. Sits directly on the canvas with no background.

### Editorial Display Headline
**Role:** Hero and section titles

Cormorant Garamond weight 300, sizes 40–72px, line-height 1.0, letter-spacing -0.03em. Ink by default; reversed to Warm White/Ivory in the one strategic dark section per page.

### Card Surface
**Role:** Content cards and feature blocks

Background Warm White by default, occasionally Mist Green, Pale Sand, or Ivory where it creates deliberate grouping (never randomly assigned). Border-radius 24–32px, padding 28–32px. No shadow. Where a card's fill is close in tone to its section background, add a 1px Soft Sand hairline to keep the edge legible — the only case where a border is required rather than optional.

### Signature Mark
**Role:** The Maximus M-line brand device

A single hairline stroke tracing the geometry of the M initial (see `SignatureMark`). Rendered in one of four treatments depending on context:
- **A — Bay Green hairline:** the default brand-forward treatment (dividers, service accents)
- **B — Deep Bay hairline:** dark or high-contrast contexts
- **C — Ink hairline:** neutral utility contexts (header/footer logo lockup)
- **D — Mist Green fill with Bay Green linework:** background geometry, larger compositions

Used deliberately — a hero crest, a divider, a section transition, a footer detail — never as filler illustration repeated without purpose.

### Navigation Bar
**Role:** Persistent top navigation

Transparent/Ivory background. Logo left, nav links and primary CTA right. Inter 14px weight 400, Ink text. Minimal height (~56–72px), no bottom border, no shadow.

## Do's and Don'ts

### Do
- Use Cormorant Garamond weight 300 for all headlines — never substitute a heavier serif weight
- Use Inter weight 400 exclusively for all non-display text
- Set serif headline line-height to exactly 1.0, tracking to -0.03em, uniformly across sizes
- Use Warm Ivory as the default page canvas; vary section backgrounds deliberately between Ivory, Warm White, Mist Green, and Pale Sand to create an editorial sequence rather than one continuous canvas
- Use Bay Green as the primary brand accent — CTAs, index numbers, signature linework, one deliberate feature card per grouping
- Reserve Deep Bay, Dusty Sand, Terracotta, and Coastal Blue for smaller, more occasional accents; never let a secondary or tertiary accent dominate a section
- Keep exactly one strong dark section per page (Ink or Deep Bay background) — it is what makes the surrounding pastel sections read as intentional
- Build component separation through radius, whitespace, and tonal surface variation rather than shadows
- Use pill-shaped (9999px radius) buttons for all actions

### Don't
- Do not turn the site colorful — target 8–12% Bay Green/Mist Green and 3–5% secondary/tertiary accents combined; the rest stays warm neutral
- Do not use bold or semibold weights in either font family
- Do not set serif line-height above 1.0
- Do not use pure black (#000000) or pure white (#ffffff) as primary tokens — Ink and Warm White are warmer, deliberately off-pure
- Do not add drop shadows, glows, glassmorphism, or gradients
- Do not assign accent colors randomly — each use should create grouping or hierarchy (one service, one card, one moment)
- Do not make more than one section per page strongly dark — it stops being strategic and starts being a dark theme
- Do not put pastel text on a pastel background without checking contrast; pastels are for surfaces, shapes, borders, and accents, not for primary reading text
- Do not mix serif and sans within a single text block

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Canvas | `#f4f1ea` | Full page background — warm ivory base |
| 0.5 | Tinted canvas | `#dde8e0` / `#eee6d8` | Section-level variation — Mist Green or Pale Sand bands between neutral sections |
| 1 | Card | `#fbf9f4` | Default card and panel surface |
| 1.5 | Tinted card | `#dde8e0` / `#eee6d8` / `#f4f1ea` | Deliberate card grouping within a section |
| 2 | Dark surface | `#171714` / `#456657` | The one strategic dark section per page |

## Elevation

No shadows anywhere. Structure is built through tonal contrast between ivory, warm-white, tinted (mist/sand), and dark surfaces, plus generous radius and whitespace. A hairline Soft Sand border is used only where a surface would otherwise be indistinguishable from what sits behind it.

## Imagery

Visuals stay minimal and abstract rather than photographic. The Maximus signature mark — in its four treatments — is the site's one recurring visual device: a hero composition, a section divider, background geometry. If real photography is ever introduced, it should be candid rather than staged, warm and naturally lit, and free of stock-photo clichés (handshakes, boardrooms, headset call-center shots, people pointing at charts). Abstract design is preferred over generic stock photography — the site should never fabricate a look of documentary proof it doesn't have.

## Layout

Centered or asymmetric editorial compositions depending on section — the hero and closing CTA read centered; sections built around a visual device (like the hero composition) may extend that device asymmetrically beyond the text column. Sections should feel like a sequence of distinct editorial spreads: each with its own surface tone, not one continuous canvas. Wide section gaps (48px+), no sidebars, no dense multi-column grids. Navigation is a minimal top bar with logo left, links and primary CTA right.

## Typographic Philosophy

Unchanged: bureauSerif-class display at 300, Inter at 400, everything else. Color is now the second lever — alongside family, size, and tracking — used to build emphasis. It is never a substitute for weight: a Bay Green word in the body copy still sits at Inter 400, never bold.

## Quick Start

### CSS Custom Properties

```css
:root {
  /* Foundation */
  --color-ink: #171714;
  --color-ivory: #f4f1ea;
  --color-surface: #fbf9f4;
  --color-sand: #e7dfd0;
  --color-stone: #6f6c64;

  /* Bay Green — primary accent */
  --color-bay: #789b8a;
  --color-bay-deep: #456657;
  --color-bay-mist: #dde8e0;

  /* Dusty Sand — secondary accent */
  --color-dusty-sand: #d8c4a8;
  --color-pale-sand: #eee6d8;

  /* Terracotta — tertiary, sparing use */
  --color-terracotta: #c58e78;

  /* Coastal Blue — supporting, sparing use */
  --color-coastal: #9aaeb1;

  /* Typography */
  --font-display: 'Cormorant Garamond', ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
  --font-body: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  --text-caption: 12px; --leading-caption: 16px; --tracking-caption: -0.013em;
  --text-body-sm: 14px; --leading-body-sm: 20px; --tracking-body-sm: -0.011em;
  --text-body: 16px; --leading-body: 24px; --tracking-body: -0.009em;
  --text-subheading: 20px; --leading-subheading: 20px; --tracking-subheading: -0.03em;
  --text-heading-sm: 28px; --leading-heading-sm: 28px; --tracking-heading-sm: -0.03em;
  --text-heading: 40px; --leading-heading: 40px; --tracking-heading: -0.03em;
  --text-display: 72px; --leading-display: 72px; --tracking-display: -0.03em;

  --font-weight-light: 300;
  --font-weight-regular: 400;

  --radius-cards: 24-32px;
  --radius-inputs: 8px;
  --radius-buttons: 9999px;
}
```

### Tailwind v4

```css
@theme {
  --color-ink: #171714;
  --color-ivory: #f4f1ea;
  --color-surface: #fbf9f4;
  --color-sand: #e7dfd0;
  --color-stone: #6f6c64;

  --color-bay: #789b8a;
  --color-bay-deep: #456657;
  --color-bay-mist: #dde8e0;

  --color-dusty-sand: #d8c4a8;
  --color-pale-sand: #eee6d8;

  --color-terracotta: #c58e78;
  --color-coastal: #9aaeb1;

  --font-display: 'Cormorant Garamond', ui-serif, Georgia, serif;
  --font-body: 'Inter', ui-sans-serif, system-ui, sans-serif;

  --text-caption: 12px; --text-caption--line-height: 16px; --text-caption--letter-spacing: -0.013em;
  --text-body-sm: 14px; --text-body-sm--line-height: 20px; --text-body-sm--letter-spacing: -0.011em;
  --text-body: 16px; --text-body--line-height: 24px; --text-body--letter-spacing: -0.009em;
  --text-subheading: 20px; --text-subheading--line-height: 20px; --text-subheading--letter-spacing: -0.03em;
  --text-heading-sm: 28px; --text-heading-sm--line-height: 28px; --text-heading-sm--letter-spacing: -0.03em;
  --text-heading: 40px; --text-heading--line-height: 40px; --text-heading--letter-spacing: -0.03em;
  --text-display: 72px; --text-display--line-height: 72px; --text-display--letter-spacing: -0.03em;

  --radius-card: 28px;
  --radius-input: 8px;
}
```

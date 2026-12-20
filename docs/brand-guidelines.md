# Brand & Design System — Saiful Anik

This document explains how to use the visual identity defined in
`src/app/globals.css`. The portfolio is **nature-inspired and minimal**:
**white space first, black typography, leaf green for actions, and a warm
brick-berry red for highlights.** No other accent colours are used.

All tokens live in `src/app/globals.css` — there is no `tailwind.config.*`
(Tailwind CSS v4). Never hard-code brand hex values in components; always use
the tokens below.

---

## 1. Colour palette

### Core brand palette

| Name | Hex | Token | Tailwind utilities | Role |
| --- | --- | --- | --- | --- |
| Nature Green | `#2F6B4E` | `--color-brand-green` | `bg-brand-green`, `text-brand-green`, `border-brand-green` | **Action colour:** every button, link hover, nav hover/underline, focus ring, logo mark and interactive hover |
| Brick Berry Red | `#B5433C` | `--color-brand-red` | `bg-brand-red`, `text-brand-red`, `border-brand-red` | **Highlight colour:** every badge, pill, tag, eyebrow label, section rule, marker, emphasis word and dark-panel quote |
| Black | `#111111` | `--color-brand-black` | `text-foreground`, `bg-brand-black` | Primary text colour (headings and body) |
| White | `#FFFFFF` | `--color-brand-white` | `bg-background`, `bg-brand-white` | Dominant page and card surface |
| Soft Sage | `#F2F6F2` | `--color-brand-sage` | `bg-brand-sage` | Alternate natural surface (Skills section, chips, muted areas, watermarks) |
| Forest | `#1C1C1B` | `--color-brand-forest` | `bg-brand-forest` | Dark panels (About page) and the stats band |
| Soft Gray | `#F5F5F5` | `--color-brand-gray` | `bg-brand-gray` | Legacy neutral fallback |

### Derived steps (interaction, tints, dark surfaces)

| Token | Hex | Contrast | Use for |
| --- | --- | --- | --- |
| `--color-brand-green-strong` | `#25573F` | 8.35:1 with white | Green hover/pressed state (`--primary-hover`) |
| `--color-brand-green-soft` | `#EAF3EE` | — | Soft green background shapes/tints |
| `--color-brand-green-light` | `#73C79C` | 8.43:1 on forest | Green on dark surfaces (`dark` mode primary) |
| `--color-brand-red-strong` | `#8F352F` | 7.73:1 on white · 6.73:1 on red-soft | Small deep-red text (card numbers, tag text) |
| `--color-brand-red-soft` | `#FBECEA` | 4.77:1 with red | Soft red badge/tag surfaces and background shapes |
| `--color-brand-red-light` | `#F08A82` | 7.04:1 on forest | Red highlights on dark surfaces (About page eyebrow, quote) |
| `--color-brand-forest-muted` | `#C7CDC7` | 10.55:1 on forest | Secondary text on dark panels |

> **Contrast:** both core colours pass WCAG AA with white text and on white
> backgrounds — green `#2F6B4E` is **6.30:1** and red `#B5433C` is **5.48:1**,
> so there is no separate "AA red" step. Black `#111111` on white is 18.88:1.

### Semantic tokens (shadcn/ui compatible)

Defined in `:root` (and `.dark`) and exposed to Tailwind via `@theme inline`:

| Token | Light value | Tailwind utility | Meaning |
| --- | --- | --- | --- |
| `--background` | `#FFFFFF` | `bg-background` | Page background |
| `--foreground` | `#111111` | `text-foreground` | Primary text (black) |
| `--card`, `--popover` | `#FFFFFF` | `bg-card`, `bg-popover` | Elevated surfaces |
| `--primary` | `#2F6B4E` (green) | `bg-primary`, `text-primary` | **Action** colour — buttons, links, active/hover |
| `--primary-foreground` | `#FFFFFF` | `text-primary-foreground` | Text on green |
| `--primary-hover` | `#25573F` | `hover:bg-primary-hover` | Hover/pressed green |
| `--highlight` | `#B5433C` (red) | `bg-highlight`, `text-highlight` | **Highlight** colour — badges, eyebrows, markers |
| `--highlight-foreground` | `#FFFFFF` | `text-highlight-foreground` | Text on red badges |
| `--highlight-strong` | `#8F352F` | `text-highlight-strong` | Small deep-red text on soft tints |
| `--highlight-soft` | `#FBECEA` | `bg-highlight-soft` | Soft red badge/pill surfaces |
| `--secondary`, `--muted`, `--accent` | `#F2F6F2` (soft sage) | `bg-secondary`, `bg-muted`, `bg-accent` | Soft natural neutral surfaces |
| `--muted-foreground` | `#4B504C` | `text-muted-foreground` | Secondary/supporting text (8.23:1 on white) |
| `--destructive` | `#8F352F` | `text-destructive` | Error state (deep red) |
| `--border` | `#E1E7E1` | `border-border` | Hairlines and dividers |
| `--input` | `#CDD6CD` | `border-input` | Form control borders |
| `--ring` | `#2F6B4E` | `ring-ring` | Focus rings (green) |

`.dark` tokens are provided for forward compatibility (deep forest-black
background, soft-sage text, light green/red steps). The site defaults to
light: white is the dominant background.

### Colour usage rules — one standard format

The system is **role-based, never item-based**. Do not alternate colours
between similar elements (never "one button green, another red" or "one badge
green, another red"). Every element of the same type gets the same colour:

| Element type | Colour | Examples |
| --- | --- | --- |
| **Actions / interactive** → GREEN | `--primary` (`#2F6B4E`) | Navbar "Let's Talk" button, hero "Explore selected work" button, About Me "View Projects" button, text-link hover, nav-link hover + underline, logo hover, card hover border, focus rings, selection |
| **Highlights / static emphasis** → RED | `--highlight` (`#B5433C`) | Hero "01 / 03 · Built around real-world use" note badge, "2 Years Experience" badge, all skill tags/pills, all eyebrow labels + their short rules, card index numbers (`01`–`04`), About Me italic emphasis phrase, `+` list markers, About page eyebrow and quote (light red on forest) |
| **Brand mark** → GREEN | `--primary` | Navbar "SA" monogram link, hero circular "SA" monogram (green leaf ring) |
| **Text** → BLACK / NEUTRAL | `--foreground` (`#111111`) | All headings and body copy; secondary copy uses `--muted-foreground` (`#4B504C`), and `--color-brand-forest-muted` on dark panels |
| **Surfaces** → WHITE / SOFT SAGE | `#FFFFFF` / `#F2F6F2` | White dominates; soft sage alternates (Skills section, chips, watermarks); forest (`#1C1C1B`) only for the stats band and the About page panel |

Specific rules:

1. **Green means "you can act."** If it clicks, hovers, focuses or navigates,
   it is green. Button hover darkens to `#25573F` — it never turns red.
2. **Red means "look here."** Badges, tags, eyebrows, numbers and italic
   emphasis words are red. Red is never used for a button, link, hover state
   or focus ring.
3. **Black carries the words.** Headings and body copy are black `#111111`;
   muted secondary copy is `#4B504C`. On forest panels use white / soft sage.
4. **White is dominant, sage is the only other light surface.** Target roughly
   70% white/sage, 20% black typography, ~5% green and ~5% red. Do not flood
   large backgrounds with green or red.
5. **Current section mapping** (all follow the same format):
   - Hero: green primary button + green monogram mark; red eyebrow + red note
     badge; green link hover.
   - Stats band: forest `#1C1C1B` with white outlined numbers — neutral.
   - About Me: green outline/fill button + green soft shape; red "2 Years
     Experience" badge, red eyebrow/rule, red emphasis phrase and `+` markers;
     red soft shape.
   - Skills & Expertise: soft-sage surface; centered red eyebrow pill with
     side rules, red italic emphasis word in the heading; green active category
     tab (and green tab hover); white icon cards with black icons on soft-sage
     tiles, whose hover lifts the card with a green border and fills the icon
     tile green. No per-category colours, counters or progress bars.
   - Selected Work / Projects: plain white surface;
     centered red eyebrow pill with side rules, red italic emphasis word;
     green active category tab (WordPress / Next.js); white screenshot cards
     with red type badge and red-soft tech tags, green border/lift hover and
     green outline "View details" button (fills green on hover). Details open
     in a forest `#1C1C1B` dialog: screenshot on the left, light-red eyebrow /
     section labels / feature markers / tech chips on the right, green primary
     "Live Site" button and green outline "Client Code" button.
   - Site-wide Footer: forest surface with a soft green glow; brand block
     (green-light SA mark, white name, muted role + blurb); red-light column
     titles and contact icons (email, phone, WhatsApp, location); muted
     nav/contact links and circular bordered social icon links that hover
     green-light; bottom bar with copyright, location and back-to-top.
   - About page: forest panel, white heading, red-light eyebrow and quote.
6. **Accessibility first.** Body text ≥ 4.5:1, large text and UI boundaries
   ≥ 3:1. The derived steps above cover every surface.
7. **No raw hex in new components.** Use Tailwind utilities (`bg-primary`,
   `bg-primary-hover`, `text-highlight`, `bg-highlight-soft`,
   `text-muted-foreground`) or CSS variables (`var(--primary)`,
   `var(--highlight)`, `var(--color-brand-*)`) in `globals.css` section rules.

---

## 2. Typography system

Only two font families are loaded, both via `next/font/google` in
`src/app/layout.tsx` (self-hosted, zero layout shift, `latin` subset). These
are the original banner fonts — restored per client preference:

| Family | CSS variable | Tailwind | Weights loaded | Role |
| --- | --- | --- | --- | --- |
| **Geist** | `--font-geist-sans` | `font-sans`, `font-heading` | Variable 100–900 | Primary font: body text, headings, navigation, buttons, labels, UI |
| **Instrument Serif** | `--font-instrument-serif` | `font-serif`, `font-display` | 400, roman + italic | Secondary display font: italic headlines, editorial highlights, quotes |

Rules:

- Do not add or load any other font family.
- Instrument Serif is **display only** — never use it for body copy,
  navigation, buttons or form controls. Keep italics as its signature.
- Inside `h1` and `h2`, an `<em>` element is automatically styled in italic
  Instrument Serif 400 (the "editorial highlight").
- Instrument Serif only ships weight 400 — never fake-bold it with
  `font-weight: 600/700`; let its natural italic weight carry the contrast.
- Weight guidance: Geist 400 body, 500–600 UI/sub-headings, 600–700
  headings, 700 eyebrow labels; Instrument Serif 400 italic for headlines and
  quotes.

### Type scale

Each token generates a Tailwind utility (`text-h2`, `text-body`, …) that sets
font size, line height, letter spacing and weight together.

| Token / utility | Size (fluid where noted) | Line height | Tracking | Weight | Use for |
| --- | --- | --- | --- | --- | --- |
| `text-display` | `clamp(2.75rem → 5.5rem)` | 1.02 | -0.035em | 700 | Hero / campaign headlines (one per page) |
| `text-h1` | `clamp(2.25rem → 3.5rem)` | 1.06 | -0.03em | 700 | Page `<h1>` (default for `h1`) |
| `text-h2` | `clamp(1.875rem → 3rem)` | 1.1 | -0.025em | 700 | Section headings (`h2`) |
| `text-h3` | `clamp(1.5rem → 2.25rem)` | 1.18 | -0.02em | 600 | Sub-sections / feature titles (`h3`) |
| `text-h4` | `clamp(1.25rem → 1.5rem)` | 1.3 | -0.01em | 600 | Card titles (`h4`) |
| `text-h5` | `1.125rem` (18px) | 1.4 | -0.01em | 600 | Minor headings (`h5`) |
| `text-h6` | `1rem` (16px) | 1.45 | 0 | 600 | Smallest headings (`h6`) |
| `text-lead` | `clamp(1.0625rem → 1.25rem)` | 1.65 | -0.005em | 400 | Intro paragraphs / lead copy |
| `text-body` | `1rem` (16px) | 1.7 | 0 | 400 | Default body copy (applied to `body`) |
| `text-small` | `0.875rem` (14px) | 1.6 | 0 | 400 | Captions, meta, helper text |
| `text-caption` | `0.75rem` (12px) | 1.5 | 0.01em | 400 | Fine print, image credits |
| `text-eyebrow` | `0.75rem` (12px) | 1.4 | 0.14em | 700 | Uppercase section labels (pair with `uppercase`) |

`h1`–`h6` are pre-styled in the base layer with their scale token, heading
font, black colour and balanced wrapping, so semantic headings look right
without extra classes. Section-specific CSS (e.g. `.hero h1`,
`.about-me-title`) may override size or weight, but should keep the semantic
element.

---

## 3. Where the tokens live

| File | Purpose |
| --- | --- |
| `src/app/globals.css` — `@theme` | Nature palette (green, red, black, sage, forest), derived steps, type scale |
| `src/app/globals.css` — `@theme inline` | Maps semantic tokens (`primary`, `highlight`, …) + fonts to Tailwind utilities |
| `src/app/globals.css` — `:root` / `.dark` | Semantic colour values (shadcn/ui compatible) |
| `src/app/globals.css` — `@layer base` | Body typography, heading defaults, selection, focus ring |
| `src/app/globals.css` — section rules | Plain-CSS classes for `.hero*`, `.stats*`, `.about-saiful*`, `.about-me*`, `.skills*` (all consume tokens) |
| `src/app/layout.tsx` | Loads Geist + Instrument Serif and exposes the CSS variables |
| `public/images/og-image.jpg` | 1200 × 630 social card in the current palette (white, black, red highlight, green accent) |

There is no `tailwind.config.*`; Tailwind CSS v4 is configured entirely in CSS.

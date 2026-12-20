<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Saiful Anik — personal portfolio

Single Next.js 16 App Router app (npm, `package-lock.json`). Static portfolio page; no API routes, no backend, no test suite.

## Commands

- `npm run dev` — Turbopack dev server on :3000 (Turbopack is the Next 16 default; don't pass `--turbopack`)
- `npm run build` — runs TypeScript too; use this as the full verification step
- `npm run lint` — bare `eslint` over the whole repo (flat config); `npx eslint --fix` to autofix
- `npx tsc --noEmit` — typecheck only; needs `.next/types` from a prior `dev`/`build` (route prop types like `LayoutProps<'/'>` are generated globals, not imports)

There is no test runner, formatter, or CI config — don't invent scripts; ask before adding tooling.

## Where things live

- `src/app/layout.tsx` — root layout: loads Geist + Instrument Serif (the original banner fonts), exports root metadata + viewport, mounts `Navbar`, the site-wide `Footer` and the site-wide JSON-LD
- `src/app/page.tsx` — home page: exports metadata via `createMetadata`, renders `<main>` with `Banner` + `Stats` + `AboutMe` + `Skills` + `Projects`
- `src/components/home/` — home page sections (`Banner.tsx` hero, `Stats.tsx` forest stats band with CV-verifiable numbers, `AboutMe.tsx` About Me section modelled on the reference design, `Skills.tsx` client-component Skills & Expertise with interactive category tabs and tech icon cards, `Projects.tsx` client-component Selected Work with WordPress / Next.js tabs and project cards, `ProjectDialog.tsx` project details modal, plus `TechIcons.tsx` monochrome Simple Icons SVG set rendered in `currentColor`). Sections live here, not under `src/app/`
- `src/components/about/AboutSaiful.tsx` — About page split layout (full-bleed photo left, forest `#1C1C1B` panel right with light-red quote/eyebrow, Instrument Serif italic accents, pill tags); rendered by `src/app/about/page.tsx` at `/about`
- `src/components/Container.tsx` — shared page-width wrapper (`max-w-[1380px]` + `px-6 sm:px-10 lg:px-16`) used by the Navbar; `.shell` in `globals.css` is its plain-CSS equivalent (sections written with CSS classes use `.shell`)
- `src/components/Navbar.tsx` — client component sticky nav (Home `/`, About Me `/about`, Portfolio `/#work`, Contact `/#contact`), mounted in `layout.tsx`; `#contact` scrolls to the site-wide Footer
- `src/components/Footer.tsx` — site-wide footer mounted in `layout.tsx` (`id="contact"`, `scroll-margin-top: 80px`): forest surface, brand block, "Get in touch" (email, phone, WhatsApp, location), "Explore" nav, "Follow" circular icon links (LinkedIn, GitHub, Facebook, Instagram, Twitter, Behance) and copyright + back-to-top. Reads identity/contact from `siteConfig`; the four new socials are `#` placeholders in `siteConfig.social` until real URLs are supplied
- `src/components/ui/` — shadcn-generated primitives, `base-nova` style built on `@base-ui/react` (not Radix)
- `src/app/globals.css` — brand/design tokens (`@theme`, `@theme inline`, `:root`, `.dark`, base layer) and all plain-CSS section styles (`.shell`, `.hero*`, `.stats*`, `.about-saiful*`, `.about-me*`, `.skills*`, `.projects*`, `.project-dialog*`, `.site-footer*`)
- `src/lib/site.ts` — single source of truth for identity, contact, socials, keywords, skills (from the CV). Update this first when CV facts change
- `src/lib/projects.ts` — single source of truth for the Selected Work section: category tabs, the three CV WordPress projects, the four Next.js projects (live + GitHub links), screenshots under `public/images/work/`. Add new projects here
- `src/lib/seo/metadata.ts` — `rootMetadata`, `createMetadata()` (canonical + OG + Twitter + robots), `absoluteUrl()`
- `src/lib/seo/schema.ts` — JSON-LD builders (`siteGraph` = Person + WebSite, `profilePageGraph`) rendered via `src/components/seo/JsonLd.tsx`
- `src/app/sitemap.ts`, `src/app/robots.ts` — generated `/sitemap.xml` and `/robots.txt` (static; fixed `lastModified` keeps the sitemap prerendered)
- `docs/brand-guidelines.md`, `docs/seo-strategy.md` — palette/typography rules and the full SEO playbook (titles, canonicals, keywords, headings, alt text, sitemap, JSON-LD, new-page checklist)
- `public/` — `images/*`, `saiful-islam-resume.pdf`, referenced by absolute path from components; renaming breaks links. `images/og-image.jpg` is the default 1200×630 social card

## Toolchain quirks

- `next.config.ts` turns on `cacheComponents` + `partialPrefetching`: data fetching is dynamic by default, opt in with `use cache`; PPR is the default behavior; the `runtime` route segment config is unsupported (Node only). Read `node_modules/next/dist/docs/` before touching caching, metadata, or routing APIs — this major differs from older training data.
- `reactCompiler: true` — don't add manual `useMemo`/`useCallback` for memoization.
- `@tailwindcss/turbopack` is wired as the loader for `*.css` in `next.config.ts`; leave that rule alone.
- Tailwind v4 with no `tailwind.config.*`: raw palette values, type-scale `--text-*` tokens and radii go in `@theme`; semantic colour/font tokens that reference `:root` variables go in `@theme inline` in `globals.css`.
- Generated components import `cn` from the `cn` package, and `src/lib/utils.ts` only re-exports it; `components.json` aliases point at `@/lib/utils`, so both work — match the file you're editing.
- Path alias `@/*` → `src/*`.
- Fonts: only two families — Geist (`--font-geist-sans`, primary: body, headings, nav, buttons, UI) and Instrument Serif (`--font-instrument-serif`, 400 normal+italic, secondary display: italic headlines and editorial highlights), loaded in `layout.tsx`. These are the original banner fonts (Manrope/Cormorant were tried and rejected by the client — do not reintroduce them). `globals.css` maps `font-sans`/`font-heading` → Geist and `font-serif`/`font-display` → Instrument Serif via `@theme inline`; `h1 em, h2 em` gets Instrument Serif italic at weight 400 automatically. Don't add a third family or fake-bold Instrument Serif.
- `public/images/saiful-hero.jpg` has EXIF orientation 8 and renders sideways through `next/image` (sharp output drops orientation); the banner, About Me section and OG image use `saiful-hero-banner.jpg`, an upright 4:5 crop generated from it. Prefer new upright files over reusing `saiful-hero.jpg`.

## Style conventions

- Palette (nature rebrand — exact tokens in `docs/brand-guidelines.md`): white `#FFFFFF` dominant surfaces, soft sage `#F2F6F2` alternate surface, black `#111111` text, forest `#1C1C1B` dark panels/stats band, **nature green `#2F6B4E` = ACTION** (every button, link/nav hover, focus ring, logo mark, interactive card hover; hover step `#25573F`), **brick-berry red `#B5433C` = HIGHLIGHT** (every badge, pill, tag, eyebrow + rule, marker, emphasis word, dark-panel light-red `#F08A82` accents). No blue, yellow or terracotta remains; do not reintroduce them.
- **One standard colour format — never alternate:** never make one button green and another red, or one badge green and another red. Same element type = same role colour (buttons/hover → green, badges/eyebrows/emphasis → red). Never hard-code brand hex in components — use the Tailwind tokens (`bg-primary`, `hover:bg-primary-hover`, `text-highlight`, `bg-highlight-soft`, `text-highlight-strong`, `text-foreground`, `text-muted-foreground`, `bg-brand-*`) or CSS variables (`var(--primary)`, `var(--primary-hover)`, `var(--highlight)`, `var(--highlight-foreground)`, `var(--highlight-soft)`, `var(--color-brand-*)`) inside `globals.css` section rules.
- New sections follow the green-action / red-highlight format and the type scale (`text-display`, `text-h1`, …, `text-lead`, `text-body`, `text-small`, `text-eyebrow`); semantic `h1`–`h6` are pre-styled in the base layer.
- `src/components/home/Banner.tsx`, `src/components/home/Stats.tsx`, `src/components/home/AboutMe.tsx`, `src/components/home/Skills.tsx`, `src/components/home/Projects.tsx`, `src/components/home/ProjectDialog.tsx`, `src/components/about/AboutSaiful.tsx` and `src/components/Footer.tsx` are styled via plain CSS class names defined in `globals.css` (not inline Tailwind utilities) — edit the matching rules there instead of adding utility classes. `Navbar.tsx` uses Tailwind token utility classes.
- Stats band numbers (`src/components/home/Stats.tsx`) must stay CV-verifiable: 2 years at Devwings LLC (since Jan 2025), 3 featured projects, 15+ skills/tools, 3.44 CGPA (BSc EEE). Never replace them with fake client/award/project totals.
- Skills (`src/components/home/Skills.tsx`) is an interactive tech-stack section with six category tabs — WordPress (WordPress, Elementor, WooCommerce, HTML5, CSS3, PHP), Frontend (HTML5, CSS3, Tailwind CSS, JavaScript, TypeScript, React, Next.js), Backend (Next.js, Node.js, Express.js, TypeScript, JWT), Database (MongoDB, MySQL), Tools (VS Code, Git, GitHub, Figma, Canva), AI Skill (ChatGPT / Codex, Claude, Lovable, Vercel). Each tool is a white card with a monochrome icon tile; hover lifts the card with a green border and fills the icon tile green. No proficiency percentages/bars, counters or terminal-style status bars (deliberately dropped from the reference design). Tabs are ARIA `tablist`/`tab`/`tabpanel` with arrow-key navigation, and every panel stays in the DOM (`hidden` when inactive) for SEO. Tech icons live in `TechIcons.tsx` (Simple Icons CC0 paths, `fill="currentColor"`); do not add an icon package or brand-colour icons — the palette stays green/red/black/white/sage. Keep `siteConfig.knowsAbout` in `src/lib/site.ts` in sync when the stack changes.
- SEO: every page builds metadata with `createMetadata()` from `src/lib/seo/metadata.ts` (never raw metadata objects), keeps one `<h1>` inside `<main>`, adds its canonical route to `src/app/sitemap.ts`, and stays within CV-verifiable facts. Read `docs/seo-strategy.md` before adding pages or JSON-LD.
- The home page has a `#about` section (`AboutMe.tsx`) and a `#work` section (`Projects.tsx` — plain white surface, red eyebrow pill + italic emphasis, green active WordPress / Next.js tabs, white screenshot cards with red badges/tags and green outline "View details" buttons; details open in the forest `ProjectDialog` modal with screenshot left, description / key features / tech stack / live + GitHub links right). `#contact` scrolls to the site-wide `Footer`.
- Projects (`src/lib/projects.ts`) are data-driven: WordPress entries come from the CV (Brandstad Consulting UK, Smiley Foods and Stores, Motorflog — live links only), Next.js entries are PizzaHub, BookNook, BazarDor and FitLog (live Vercel link + GitHub client repo). Keep `Stats.tsx`'s "3 featured projects" number CV-based; don't invent clients or metrics.
- New primitives: `npx shadcn@latest add <name>` writes into `src/components/ui`.
- Copy describes a WordPress developer in Dhaka; the resume PDF is a download link in `Banner.tsx`.

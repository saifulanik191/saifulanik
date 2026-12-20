# SEO Strategy — saifulanik.com

SEO for this portfolio is built around one idea: **be the clearest, most
accurate source of information about Saiful Anik's WordPress work in Dhaka and
Bangladesh.** Everything is generated from a single source of truth
(`src/lib/site.ts`) and only states facts that are supported by the CV and
visible on the site.

---

## 1. Professional identity (source of truth)

Taken from `public/saiful-islam-resume.pdf`:

- **Name:** Saiful Anik (legal name on CV: Saiful Islam — included as
  `alternateName` in structured data)
- **Role:** WordPress Website Designer & Developer
- **Location:** Dhaka, Bangladesh
- **Website:** https://saifulanik.com
- **Email / phone:** anik8187@gmail.com · +8801793085564
- **Current experience:** WordPress Web Designer (project basis), Devwings
  LLC — Jan 2025 – present
- **Recent projects:**
  - Brandstad Consulting UK — business consulting website (WordPress,
    Elementor, HTML, CSS) — https://brandstad.co.uk/
  - Smiley Foods and Stores — e-commerce website (WordPress, WooCommerce,
    Elementor, Rank Math for SEO) — https://smileyfoodandstores.ca/
  - Motorflog — vehicle e-commerce platform (WordPress, WooCommerce, Elementor)
    — https://shop.motorflog.co.uk/
- **Education:** BSc in Electrical & Electronic Engineering (EEE), Green
  University of Bangladesh (Jan 2019 – Feb 2023), CGPA 3.44/4.00
- **Certifications:** Complete WordPress & E-commerce Development (CodeManBD,
  Feb 2025); WordPress Malware Removal (Udemy, Dec 2024)
- **Skills:** WordPress, Elementor / Elementor Pro, WooCommerce, HTML5, CSS3,
  JavaScript (ES6), Figma/PSD/XD/AI to WordPress, responsive web design, speed
  optimization, Core Web Vitals, on-page SEO, Git/GitHub, VS Code — plus the
  stack Saiful currently uses: PHP, Tailwind CSS, TypeScript, React, Next.js,
  Node.js, Express.js, JWT, MongoDB, MySQL, Figma, Canva, and AI tools
  (ChatGPT / Codex, Claude, Lovable, Vercel)
- **Profiles:** LinkedIn (linkedin.com/in/saifulanik), GitHub
  (github.com/saifulanik191)

When the CV changes, update `src/lib/site.ts` first; metadata and JSON-LD are
derived from it.

---

## 2. Metadata API configuration

Implemented in `src/lib/seo/metadata.ts` and consumed by every page.

### Root defaults (`rootMetadata`, exported from `src/app/layout.tsx`)

| Field | Value |
| --- | --- |
| `metadataBase` | `https://saifulanik.com` |
| Default title (`title.default`) | `Saiful Anik \| WordPress Website Designer & Developer in Dhaka` |
| Title template | `%s \| Saiful Anik` (applies to child segment titles) |
| Description | `Saiful Anik is a WordPress website designer and developer in Dhaka, Bangladesh, building responsive business and WooCommerce websites with Elementor Pro.` |
| Keywords | Focused home-page set (see §6) |
| Authors / creator / publisher | Saiful Anik — https://saifulanik.com |
| Open Graph | `website`, site name, locale `en_US`, 1200 × 630 image |
| Twitter/X | `summary_large_image` card with the same image |
| Robots | `index, follow`; Googlebot max-image-preview `large`, max-snippet `-1` |
| Viewport | `theme-color: #ffffff`, `color-scheme: light` (`viewport` export) |

### Per-page metadata

Every page exports metadata built with `createMetadata()`:

```ts
export const metadata: Metadata = createMetadata({
  title: "About",                 // → "About | Saiful Anik"
  description: "…140–160 chars…",
  path: "/about",                 // canonical path
  keywords: ["…"],                // optional, focused
});
```

`createMetadata()` returns the title, description, canonical URL, Open Graph,
Twitter card and robots directives together so they can never drift apart.
Use `title: { absolute: "…" }` when a complete title is needed (used on the
home page and `/about`), and `noIndex: true` for pages that should never be
indexed (e.g. thank-you or preview pages).

The root layout deliberately does **not** set `alternates.canonical`: metadata
is inherited by child segments, so a root canonical would leak onto every page.

### Current pages

| Route | Document title | Canonical | Source file |
| --- | --- | --- | --- |
| `/` | `Saiful Anik \| WordPress Website Designer & Developer in Dhaka` | `https://saifulanik.com` | `src/app/page.tsx` |
| `/about` | `About Saiful Anik \| WordPress Developer in Dhaka` | `https://saifulanik.com/about` | `src/app/about/page.tsx` |

Rules for new pages:

- Titles: 50–60 characters, lead with the page topic, include a location or
  service term only when natural. Don't repeat the brand name in `title` —
  the template adds it.
- Descriptions: 140–160 characters, written as a sentence a human would read,
  one clear value proposition, no keyword lists.
- Never set metadata on the root layout that only applies to one page.

---

## 3. Canonical URL strategy

- **Origin:** `https://saifulanik.com` — HTTPS, no `www`, no trailing slash on
  sub-paths. `SITE_URL` in `src/lib/site.ts` is the only place the origin is
  defined.
- **One canonical per page:** set via `path` in `createMetadata()`.
  - Home: `/` → `https://saifulanik.com` (matches what Next.js emits).
  - Sub-pages: `/about`, `/work/brandstad-consulting-uk`, … (lowercase,
    hyphenated, no trailing slash, no `.html`, no query strings or hash).
- **Hash targets** (`/#work`, `/#contact`) are in-page anchors, never
  canonical URLs and never listed in the sitemap.
- **Duplicates:** if a page becomes reachable through tracking parameters or
  alternate paths (e.g. `/index`, `?ref=…`), it still points its canonical at
  the clean URL above. Redirects (301) should be handled at the hosting/DNS
  level and the origin must stay consistent (`www` → apex, `http` → `https`).
- The sitemap, Open Graph `og:url`, Twitter metadata and canonical link all use
  the same URLs.

---

## 4. Open Graph & social sharing

- **Default card:** `public/images/og-image.jpg` — 1200 × 630, 68 KB. White
  background, black sans-serif typography, red highlight badge/eyebrow/italic
  line, green accent stripe and domain, portrait.
- **Alt text:** `Saiful Anik — WordPress Website Designer & Developer in Dhaka, Bangladesh`
  (set on `og:image:alt` and `twitter:image:alt`).
- **Per page:** `createMetadata({ image })` can override the card. When new
  pages get their own card, keep 1200 × 630, well under 1 MB (ideally < 300 KB),
  white/black/green/red nature brand styling, and descriptive alt text.
- **Twitter/X:** `summary_large_image` card. `twitter:site` / `twitter:creator`
  are omitted because no X handle is listed on the CV — add them to
  `createMetadata()` if a profile is created.
- **Open Graph title caveat:** OG/Twitter titles do not pass through the Next.js
  title template, so `createMetadata()` appends `| Saiful Anik` itself.

---

## 5. Semantic HTML & heading hierarchy guidelines

### Landmarks & structure

- `<header>` (sticky Navbar) → `<nav>` for navigation → `<main>` for the
  unique page content → `<section>` per page section → `<footer>` (site-wide
  `Footer`, `#contact`, rendered in the root layout).
- Exactly **one `<main>`** per page, wrapping everything unique to that page.
  The root layout renders the shared `<Navbar />`; each page renders its own
  `<main>`.
- Each `<section>` has a heading and an accessible name:
  `<section id="about" aria-labelledby="about-heading">` with the heading
  carrying that `id`.
- Use `<article>` for self-contained project case-study cards/pages and
  `<aside>` only for genuinely tangential content.
- Use real interactive elements: `<a href>` for navigation and downloads,
  `<button type="button">` for in-page actions. Never attach click handlers to
  `<div>`/`<span>`.
- Lists are marked up as `<ul>`/`<ol>`/`<li>` (nav links, feature bullets,
  tags). Decorative visuals use CSS pseudo-elements or `aria-hidden="true"` and
  are never read aloud (e.g. the "About" watermark).
- Interactive controls have visible focus styles (global `:focus-visible`
  outline using the brand red ring). Toggles set `aria-expanded` and
  `aria-controls` (see `Navbar.tsx`).
- `<html lang="en">` is set in the root layout.

### Heading hierarchy

- **One `<h1>` per page.** On the home page it is the hero headline
  (`Banner.tsx`, `#hero-title`); on `/about` it is the About headline
  (`AboutSaiful.tsx`, `#about-title`).
- Sections use `<h2>`; sub-sections `<h3>`; card titles `<h4>`. Never skip
  levels (no `h2` → `h4`) and never choose a heading level for its size — use
  the typography utilities/tokens instead.
- Home page outline today: `h1` (hero) → visually hidden `h2` labelling the
  stats band (`#stats-heading`) → `h2` (About Me, `#about-heading`) → `h2`
  ("Technologies I Know", `#skills-heading`) with one visually hidden `h3` per
  skill category (WordPress, Frontend, Backend, Database, Tools, AI Skill) →
  `h2` ("Projects that deliver results", `#projects-heading`) with one visually
  hidden `h3` per project tab (WordPress, Next.js) and an `h4` per project
  card → site-wide `footer` with a visually hidden `h2` (`#footer-heading`)
  and `h3` column titles. Future sections (Services, Contact) add `h2`s. The
  project details dialog uses an `h2` title and `h3` labels.
- Headings are concise and describe the section's real topic; the visible
  section label (`<p class="eyebrow">` / `About Me`) is not a heading itself.
- `<em>` inside `h1`/`h2` is a styling device for the Instrument Serif
  italic highlight; it does not replace the semantic heading text.

---

## 6. Keyword strategy

### Primary keyword themes → where they belong

| Theme | Primary placement | Supporting placement |
| --- | --- | --- |
| WordPress Developer in Bangladesh | Home title, meta description, About page copy, Person `jobTitle`/`knowsAbout` | About page description, future Services section |
| WordPress Website Designer in Dhaka | Home title, hero copy, About Me copy, About page title | Footer location line, contact section |
| Elementor Pro Developer | About page description, About Me highlights, project descriptions | Skills list, project tech-stack lines |
| WooCommerce Website Developer | Home meta description, About page description, e-commerce project copy | Skills list, future services |
| WordPress Website Design | Home meta description, service descriptions | Case-study intro copy, image alt text where natural |

The meta keywords tag in `src/lib/site.ts` mirrors these themes for
completeness, but rankings come from on-page copy, titles, headings, project
case studies, internal links and real external mentions — not the meta
keywords tag.

### Supporting terms (use naturally, not as a list)

WordPress web designer Dhaka · WordPress developer Bangladesh · Elementor
expert · WooCommerce store development · Figma to WordPress · responsive
WordPress website · WordPress speed optimization · Core Web Vitals ·
on-page SEO · WordPress website migration/maintenance (only when describing
actual work from the CV).

### Rules to avoid keyword stuffing and misleading claims

- **One primary idea per page/section.** A keyword appears where it reads
  naturally in a title, heading, first paragraph, or image alt — not repeated
  in every sentence. If a sentence sounds written for a crawler, rewrite it.
- **Only CV-verifiable facts.** Do not invent clients, testimonials, awards,
  project counts, revenue results or services that are not on the CV.
- **No superlatives or guarantees:** avoid "best WordPress developer in
  Bangladesh", "#1", "guaranteed ranking", "award-winning agency",
  "10× faster", "hundreds of clients".
- **Experience claims:** the CV lists project-basis work with Devwings LLC
  starting January 2025. The home About Me badge ("2 Years Experience") is
  derived from that start date as of December 2026 — update the copy rather
  than inflating it, and phrase job titles exactly as the CV does.
- **Project results:** state what was built and which stack was used (as the
  CV does); do not claim traffic, conversion or ranking outcomes that are not
  documented.
- **Case-study pages (when added):** one page per project under a clean route
  such as `/work/brandstad-consulting-uk`, targeting the project name +
  "WordPress" / "WooCommerce" naturally, with screenshots, the CV's project
  description, tech stack and a live link (`rel="noopener"`).

### Current on-page keyword coverage

- Home title: name + "WordPress Website Designer & Developer" + Dhaka.
- Home meta description: WordPress website designer and developer + Dhaka,
  Bangladesh + business/WooCommerce + Elementor Pro.
- Hero: "WordPress Website Designer · Dhaka, BD" eyebrow, WordPress website
  design copy.
- Stats band (home): CV-verifiable numbers only — 2 years of experience, 3
  featured projects, 15+ skills & tools, 3.44 CGPA (BSc in EEE).
- About Me (home): "WordPress developer", WordPress website designer and
  developer in Dhaka, Elementor Pro, WooCommerce, HTML5, CSS3, JavaScript,
  speed optimization, Core Web Vitals, on-page SEO.
- Skills & Expertise (home): "Technologies I Know" with six tabbed panels
  (all present in the DOM) — WordPress (WordPress, Elementor, WooCommerce,
  HTML5, CSS3, PHP), Frontend (HTML5, CSS3, Tailwind CSS, JavaScript,
  TypeScript, React, Next.js), Backend (Next.js, Node.js, Express.js,
  TypeScript, JWT), Database (MongoDB, MySQL), Tools (VS Code, Git, GitHub,
  Figma, Canva), AI Skill (ChatGPT / Codex, Claude, Lovable, Vercel).
- Selected Work (home, `#work`): "Projects that deliver results" with two
  tabbed panels (both present in the DOM) — WordPress: Brandstad Consulting UK,
  Smiley Foods and Stores, Motorflog (CV projects); Next.js: PizzaHub,
  BookNook, BazarDor, FitLog (live links + GitHub). Each card links to the live
  site through the details dialog.
- Site-wide footer (`#contact`, every page): email, phone, WhatsApp, Dhaka,
  Bangladesh; quick links (Home, About Me, Portfolio, Contact); social links
  (LinkedIn, GitHub, Facebook, Instagram, Twitter, Behance — the last four are
  `#` placeholders in `siteConfig.social` until real URLs are added).
- About page: "WordPress Developer in Dhaka", WordPress website designer and
  developer, Elementor Pro, WooCommerce.

---

## 7. Image SEO & alt text guidelines

- Always use `next/image` with explicit `fill`/dimensions and a `sizes` prop
  that matches the rendered column (e.g. hero `(max-width: 1024px) 88vw, 446px`;
  About Me portrait `(max-width: 1023px) 80vw, 420px`).
- Only the LCP image (hero portrait) uses `priority`; everything below the
  fold loads lazily by default. Do not add `priority` to section images.
- **Alt text = what the image shows + who/where it matters, without keyword
  stuffing.**
  - Good: `Saiful Anik, WordPress website designer and developer in Dhaka, Bangladesh`
  - Good (project screenshot): `Brandstad Consulting UK homepage showing the business strategy and ESG consulting services layout`
  - Decorative (pure shapes, watermarks, duplicate portrait next to the same
    name): `alt=""` or CSS background/`aria-hidden`.
  - Avoid: `wordpress developer dhaka wordpress website design best wordpress`, `image1.jpg`, `photo`.
- File names are descriptive kebab-case: `saiful-hero-banner.jpg`,
  `og-image.jpg`, `brandstad-consulting-uk-home.jpg`.
- Keep a single upright portrait source (`saiful-hero-banner.jpg`);
  `saiful-hero.jpg` has EXIF orientation issues and should not be used with
  `next/image`.
- Social card: 1200 × 630 JPEG/PNG under 1 MB with `og:image:width/height/alt`
  set through `createMetadata()`.
- Project screenshots should be added under `public/images/work/` with
  explicit width/height and descriptive alt text; consider including them in
  the sitemap via the `images` property when case-study pages are added.
- The résumé PDF link already exposes descriptive link text ("Download CV");
  keep anchor text meaningful rather than "click here".

---

## 8. Sitemap strategy (`src/app/sitemap.ts`)

- Generated by Next.js at `/sitemap.xml` from a typed route list.
- **Only canonical, indexable HTML pages** are listed — no hash fragments
  (`/#work`, `/#contact`), no `/robots.txt`, no PDFs, no noindex pages.
- Each entry carries `lastModified`, `changeFrequency: "monthly"` and a
  `priority` (`1` for home, `0.8` for `/about`). Priority is a hint only.
- `lastModified` is a fixed ISO date so the route stays statically prerendered
  under `cacheComponents` (using `new Date()` would make it dynamic). Bump the
  date when page content changes.
- When a new route is created, add it to `src/app/sitemap.ts` in the same PR,
  and extend `docs`/tests checklist. For large numbers of case studies, generate
  entries from the project data source instead of hand-maintaining the list.
- Submit `https://saifulanik.com/sitemap.xml` in Google Search Console and
  Bing Webmaster Tools after deploy; `robots.txt` also references it.

---

## 9. Robots strategy (`src/app/robots.ts`)

Current output:

```txt
User-Agent: *
Allow: /

Host: https://saifulanik.com
Sitemap: https://saifulanik.com/sitemap.xml
```

- Everything public is crawlable; `/_next/` assets stay crawlable so Google can
  render pages properly. Never disallow CSS/JS.
- When private or low-value URLs appear (e.g. `/thank-you`, preview/deployment
  URLs, internal search results), add them to `disallow` **and** mark the page
  `noIndex: true` via `createMetadata()` — robots.txt only prevents crawling,
  not indexing of linked URLs.
- Don't add `Crawl-delay`; Google ignores it and it slows discovery.
- Keep `sitemap` pointing at the canonical sitemap URL.

---

## 10. JSON-LD structured data strategy

Implemented with typed builders in `src/lib/seo/schema.ts` and rendered by
`src/components/seo/JsonLd.tsx` (native `<script type="application/ld+json">`,
with `<` escaped to `\u003c`).

### Current markup

- **Site-wide (`src/app/layout.tsx`):** `@graph` with
  - `Person` (`#person`) — name, alternateName ("Saiful Islam"), URL, image,
    jobTitle, description, email, telephone, postal address (Dhaka, BD),
    `worksFor` Devwings LLC, `alumniOf` Green University of Bangladesh,
    `knowsAbout` (WordPress, Elementor Pro, WooCommerce, HTML5, CSS3,
    JavaScript, responsive design, Figma to WordPress, speed optimization,
    Core Web Vitals, on-page SEO), `sameAs` (LinkedIn, GitHub).
  - `WebSite` (`#website`) — name, alternateName, URL, description,
    `inLanguage: "en"`, `publisher` → `#person`.
- **Home page (`src/app/page.tsx`):** `ProfilePage` (`#webpage`) referencing
  `#website`, `about` and `mainEntity` → `#person`.
- There is deliberately **no** `SearchAction` (the site has no search), no
  ratings/reviews, no prices and no service offers.

### Rules for extending

- Only describe content that is actually visible on the page and supported by
  the CV. Never add fake `AggregateRating`, `Review`, `Offer` or `award`.
- Keep `@id` values stable (`https://saifulanik.com/#person`, `#website`,
  `#webpage`) and reference entities by `@id` instead of duplicating them.
- When case-study pages are added: `CreativeWork` / `WebPage` with
  `about` → project, `creator` → `#person`, `image`, `url`, `datePublished`
  (only if known), plus `BreadcrumbList` for `/work` → `/work/[slug]`.
- Add `BlogPosting` only for real articles, `FAQPage` only for FAQs visibly
  rendered on the page, `Service` only when a services section exists.
- Keep email/phone/address in sync with `src/lib/site.ts`.
- Validate after changes with Google's
  [Rich Results Test](https://search.google.com/test/rich-results) and the
  [Schema Markup Validator](https://validator.schema.org/).

---

## 11. Checklist for every new page

1. Create `src/app/<route>/page.tsx` with
   `export const metadata = createMetadata({ title, description, path, keywords? })`.
2. Wrap unique content in `<main>`; include exactly one `<h1>` and a logical
   `h2`/`h3` hierarchy; label sections with `aria-labelledby`.
3. Use `next/image` with meaningful alt text and correct `sizes`.
4. Add the canonical URL to `src/app/sitemap.ts` and bump `LAST_MODIFIED`.
5. Add JSON-LD only for facts on the page (see §10).
6. Check title/description lengths, run `npm run build`, inspect the built HTML
   (`<title>`, canonical, OG, JSON-LD), and validate structured data.

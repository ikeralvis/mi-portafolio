# Documentation

Everything about this portfolio in one place: how it is built, how to change it, the design system, SEO and deployment.

- [1. Overview](#1-overview)
- [2. Project structure](#2-project-structure)
- [3. Content: how to update it](#3-content-how-to-update-it)
- [4. Design system](#4-design-system)
- [5. Motion](#5-motion)
- [6. Accessibility](#6-accessibility)
- [7. SEO and AI discoverability](#7-seo-and-ai-discoverability)
- [8. Dependencies and tooling](#8-dependencies-and-tooling)
- [9. Deployment](#9-deployment)
- [10. Maintenance checklist](#10-maintenance-checklist)

---

## 1. Overview

| | |
| --- | --- |
| URL | https://ikeralvis.vercel.app (`/en` for English). The old `ikeralvis-dev.vercel.app` redirects here. |
| Purpose | Show who Iker is, his work at Ayesa, his projects (TFG first), awards, education, stack and certificates, and make it easy to get in touch. |
| Languages | Spanish (default, at `/`) and English (`/en`), via next-intl. |
| Hosting | Vercel, with Analytics and Speed Insights. |

Page order: Hero → About (Sobre mí) → Projects → Awards (OA6) → Experience → Education → Stack → Certificates → Contact → Footer.

## 2. Project structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx            # <html>, fonts, metadata, theme, intro flag, nav
│   │   ├── page.tsx              # Section order
│   │   └── opengraph-image.tsx   # Dynamic social card per language
│   ├── globals.css               # Design tokens and components (see §4)
│   ├── sitemap.ts · robots.ts · manifest.ts
│   └── icon.png · apple-icon.png · favicon.ico
├── components/
│   ├── Nav.tsx                   # Floating pill navigation
│   ├── Preloader.tsx             # Word-cycle intro (CSS only)
│   ├── Reveal.tsx                # Shared scroll entrance
│   ├── Footer.tsx · ShareLinks.tsx · ThemeToggle.tsx · LanguageSwitch.tsx
│   ├── JsonLd.tsx                # Structured data (see §7)
│   └── sections/                 # Hero, Intro, Projects, Awards, Experience
│                                 # (exports Experience + Education), Stack,
│                                 # Certifications, Contact
├── data/portfolio.ts             # Language-neutral data
├── i18n/                         # Routing, request config, es.json, en.json
├── lib/
│   ├── seo.ts                    # SITE_URL, SITE_NAME, LAST_UPDATED
│   ├── techIcons.ts              # Technology name → icon + colour
│   ├── brandIcons.tsx            # Liferay mark + icons from simple-icons
│   └── motion.ts · useMounted.ts
└── proxy.ts                      # next-intl locale routing
public/
├── projects/ · logos/            # WebP images
├── CV_Iker_Es.pdf · CV_Iker_En.pdf
├── yo.webp                       # Portrait
├── llms.txt                      # Summary for AI assistants
└── icon-192.png · icon-512.png
```

## 3. Content: how to update it

Data and words are split on purpose: `src/data/portfolio.ts` holds what is the same in both languages (names, URLs, images, technologies, dates); `src/i18n/locales/*.json` holds every sentence. A new item needs an entry in **both**.

### Add a project

1. Add a WebP screenshot to `public/projects/` (16:10, about 1600 px wide).
2. Add an entry to `projects` in `portfolio.ts`:
   ```ts
   {
     id: "myapp",
     name: "MyApp",
     technologies: ["Next.js", "TypeScript"],
     repoUrl: "https://github.com/ikeralvis/myapp",
     demoUrl: "https://myapp.vercel.app",
     image: "/projects/myapp.webp",
     inDevelopment: true,        // optional
   }
   ```
   `highlight: true` makes it the large featured block (only the TFG has it).
3. Add `projects.items.myapp.description` to `es.json` and `en.json`.
4. If a technology has no icon yet, add it to `src/lib/techIcons.ts`.

### Add a certificate

1. Logo in `public/logos/` (WebP or SVG).
2. Entry in `certifications` in `portfolio.ts` (`id`, `issuer`, `date` as `YYYY-MM`, `logo`, `credentialId`, `url`). The first one is shown large.
3. `certifications.items.<id>.title` (and optional `description`) in both JSON files.

### Experience and education

Entries live in `experience` in `portfolio.ts` with `type: 'work' | 'education'`; each type renders in its own section. Roles with several stages (Ayesa) use `roleIds`, and their text lives under `experience.<id>.roles.<roleId>` in the JSON files. Bullets accept `<strong>`.

### Stack

`stack` in `portfolio.ts`: each category has an `id` (label in `about.stackLabels`) and a list of technologies. Icons come from `techIcons.ts`; use `color: 'currentColor'` for black logos so they work in dark mode.

### After any content change

- Bump `LAST_UPDATED` in `src/lib/seo.ts` (feeds the sitemap and JSON-LD).
- Update `public/llms.txt` if the change matters to someone asking an AI about Iker.
- Replace the CV PDFs if needed.

## 4. Design system

Direction: **"Editorial claro"**. Apple-like restraint with editorial scale: warm paper ground, one very large typeface, one accent, motion that reveals information rather than decorates. References: majd-portfolio.framer.website, aahil-khan.xyz, abrahambankole.dev.

All tokens live in `src/app/globals.css` and are exposed to Tailwind through `@theme inline` (`bg-paper`, `text-ink-2`, `text-accent`…).

### Colour

One ground, one ink, one accent. Surfaces are separated by a step in tone, never by lines or shadows.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#f2f0eb` | `#0f0f0e` | Page ground |
| `--paper-2` | `#e7e4dd` | `#1a1a18` | Panels, cards, image placeholders |
| `--paper-3` | `#dcd8cf` | `#262623` | Hover step on panels |
| `--ink` | `#121211` | `#f2f0eb` | Text, nav pill, contact block |
| `--ink-2` | `#55534e` | `#a8a59e` | Secondary text only |
| `--accent` | `#0957b8` | `#5b9bff` | Primary buttons, TFG grade, highlights, focus ring. Liferay-family blue. |
| `--accent-ink` | `#ffffff` | `#0f0f0e` | Text on accent |

The contact section and nav invert (`bg-ink text-paper`), so they flip automatically with the theme. Every text pair meets WCAG AA (checked in both themes, §6).

### Type

One family: **Inter Tight** (next/font, `--font-inter-tight`). Two sizes do the visible work, very large and body.

| Class / token | Size | Use |
| --- | --- | --- |
| `.display` / `--text-display` | `clamp(4.5rem, 17vw, 17rem)`, 25vw on phones | Hero name, footer name, TankGo, "Hablemos" |
| `.h2` / `--text-h2` | `clamp(2.75rem, 7vw, 6.5rem)` | Section titles |
| `.h3` / `--text-h3` | `clamp(1.75rem, 3.4vw, 3rem)` | Project and company names |
| `.statement` / `--text-statement` | `clamp(1.5rem, 2.6vw, 2.25rem)` | Hero lead, About sentence |
| body / `--text-body` | 16–18 px, line-height 1.55 | Running text |

Display tracking is tight (`-0.055em`, leading `0.84`); headings `-0.045em`. Body text is always in full ink; grey is for secondary notes.

### Layout

- `.frame`: max width 96rem with equal side margins `--gutter` (`clamp(1rem, 3vw, 2rem)`). Every section uses it.
- `.section`: vertical padding from `--section-gap` (`clamp(7.5rem, 14vw, 13rem)` total between sections).
- 12-column grid on desktop; the usual split is 7 / 5 (heading and text left, figure or facts right).
- Neighbouring sections use different compositions: split hero, statement + facts panel, featured block + alternating rows, photo mosaic, stacked panels, boxed stack, card list, inverted contact.

### Components

| Component | Rules |
| --- | --- |
| Buttons `.btn` | Fully round, flat. `.btn-primary` (accent fill; hover turns ink) for the one main action; `.btn-quiet` (paper-2) for secondary. Press scales to 0.97. |
| Nav | Ink pill, centred, fixed, always visible. Wordmark, four links (hidden on mobile except Contact), language, theme. |
| Panels | `bg-paper-2`, square corners, no border, no shadow. |
| Tech tiles | Round `bg-paper` chips with the brand icon inside a stack panel. |
| Links | `.link-grow`: underline fades and settles on hover. |
| Images | Square corners, `object-cover`, placeholder `bg-paper-2`, slow zoom on hover. |
| Icons | lucide-react for UI; react-icons / simple-icons for brands; `brandIcons.tsx` for Liferay and logos newer than react-icons (Docker, Claude Code). |

### Do and don't

- Do: scale, flat fields of tone, real screenshots and photos, full content in every section.
- Don't: gradients, glass/backdrop blur, drop shadows at rest, hairline dividers, emoji, a second typeface, coloured words inside headings.
- Deliberate exceptions (owner's choice): the numbered project index (01, 02…) and the floating pill nav.

## 5. Motion

Library: Framer Motion, plus CSS for anything that must run before hydration. Easing `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

| Moment | How |
| --- | --- |
| Intro | `Preloader.tsx` + `.preloader` CSS: cycles Frontend → Liferay → React → Iker, lifts away at 1.25 s. Once per session (`html[data-intro-seen]`, set by an inline script in `layout.tsx`). `pointer-events: none`, never blocks content. |
| Hero name | `.mask-line`: each line rises from behind a mask, delayed until the intro has gone (`--intro-delay`). |
| About sentence | `Intro.tsx`: each word's opacity is tied to scroll (`useScroll` + `useTransform`), 0.18 → 1. |
| Section entrances | `Reveal.tsx`: rise 24 px + fade, once, staggered 70 ms by `order`. |
| Hero portrait, OA6 photos | Scroll-linked drift / scale. |
| Feedback | Button press, link underline, image zoom, tile lift, theme icon rotation. |

`prefers-reduced-motion`: `MotionConfig reducedMotion="user"` drops Framer travel; CSS disables the preloader, line reveals and transitions; the About sentence renders fully lit.

## 6. Accessibility

Last audit: 2026-11-29, both themes, automated checks in the browser plus manual review.

- One `h1` (the name); every section has an `h2` with `aria-labelledby`; no skipped heading levels.
- Landmarks: `header > nav`, `main`, `footer` (with its own labelled `nav`). Skip link to `#main`.
- Every link and button has an accessible name (icon-only ones use `aria-label`); decorative icons and the nav dot are `aria-hidden`.
- All images have `alt` (decorative logos use `alt=""` next to visible text).
- Contrast: all text meets AA in light and dark (the light accent was darkened to `#0957b8` for this).
- Visible focus ring (2 px accent, offset 3 px) on everything focusable.
- Reduced motion respected (§5). Language set on `<html lang>`; the language switch announces the target language.
- Copy-email button announces the result (`aria-live="polite"`).

## 7. SEO and AI discoverability

| Piece | Where | Notes |
| --- | --- | --- |
| Site URL | `src/lib/seo.ts` → `SITE_URL` | Single source for metadata, sitemap, robots, JSON-LD. |
| Metadata | `generateMetadata` in `[locale]/layout.tsx` | Title, description, keywords per locale; canonical; `hreflang` (es, en, x-default); Open Graph and Twitter; Google verification. Copy in `metadata.*` of the JSON files. |
| Social image | `[locale]/opengraph-image.tsx` | Generated per language at build (1200×630) in the site's style. Test with the LinkedIn Post Inspector after deploying. |
| Sitemap | `src/app/sitemap.ts` → `/sitemap.xml` | Both locales with alternates and image entries; `lastmod` from `LAST_UPDATED`. |
| Robots | `src/app/robots.ts` → `/robots.txt` | Everything allowed (AI crawlers included), points to the sitemap. |
| Structured data | `src/components/JsonLd.tsx` | `ProfilePage` → `Person` (job, employer, alumni, occupation and skills, awards, credentials, languages) + `ItemList` of projects + `WebSite`. |
| AI summary | `public/llms.txt` | Plain-language profile, projects, awards, stack, certificates and contact. |
| Manifest | `src/app/manifest.ts` | Name, colours, icons. |

### After each deploy

1. [Google Search Console](https://search.google.com/search-console): property `https://ikeralvis.vercel.app` (the verification tag is already in the page). Submit `https://ikeralvis.vercel.app/sitemap.xml` and request indexing of `/` and `/en`.
2. [Rich Results Test](https://search.google.com/test/rich-results): paste the URL; the ProfilePage should be detected.
3. [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/): refresh the preview cache.
4. Put the new URL on LinkedIn, GitHub profile and CV: links from your own profiles are the strongest signal for a name search.

## 8. Dependencies and tooling

- **pnpm 12.23** (`packageManager` field). Install it with `npm i -g pnpm@12.23.0`; the standalone Windows binary for 12.x is not published.
- `pnpm-workspace.yaml`:
  - `minimumReleaseAgeExclude`: pnpm 12 refuses packages published less than 24 h ago. Packages listed here were installed on purpose on release day; the list can be emptied once they are a day old.
  - `allowBuilds: false` for `@parcel/watcher` and `@swc/core` (their install scripts are not needed).
- **TypeScript 7 side by side with 6.** `tsc` is TypeScript 7 (`@typescript/native`). The `typescript` name is aliased to `@typescript/typescript6` because typescript-eslint still needs the TS 6 API (this is Microsoft's recommended setup). Remove the alias once TypeScript 7.1 ships its API and typescript-eslint supports it.
- Icons: lucide-react 1.x has no brand logos; brands come from react-icons and `simple-icons`.
- Keep everything current with `pnpm outdated` and `pnpm up --latest`, then `pnpm lint && pnpm build`.

## 9. Deployment

Vercel builds every push to `master` (`pnpm build`). Domains:

- `ikeralvis.vercel.app`: production.
- `ikeralvis-dev.vercel.app`: old domain, redirects to production. The redirect must be **301 (permanent)** (Vercel → Project → Settings → Domains), which is what Search Console's Change of address tool asks for.

### Moving Search Console to the new URL

1. Vercel: set the old domain's redirect to 301.
2. Search Console → Add property → **URL prefix** `https://ikeralvis.vercel.app/` (a Domain property is not possible: `vercel.app` DNS is not ours) → verify with the HTML tag. The tag lives in `verification.google` in `[locale]/layout.tsx`; if Google shows a different token, add it there (it accepts an array) and deploy.
3. Old property `https://ikeralvis-dev.vercel.app/` → Settings → **Change of address** → pick the new property → validate → confirm. Do it soon: the old property's HTML-tag verification can lapse now that the old domain only redirects.
4. New property → Sitemaps → submit `sitemap.xml`.

## 10. Maintenance checklist

- [ ] Content changed → bump `LAST_UPDATED`, update `llms.txt`, CVs if needed.
- [ ] New project or certificate → `portfolio.ts` + both JSON files + image.
- [ ] Before pushing → `pnpm lint && pnpm build`.
- [ ] After deploying → Search Console sitemap, Rich Results Test, LinkedIn Post Inspector.
- [ ] Every few months → `pnpm outdated`, review TypeScript 7 / typescript-eslint status (§8).

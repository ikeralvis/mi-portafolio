# Iker Alvis Veloso · Portfolio

Personal portfolio of **Iker Alvis Veloso**, Computer Engineer (Universidad de Deusto) and Liferay Frontend Developer at Ayesa Digital.

**Live:** [ikeralvis.vercel.app](https://ikeralvis.vercel.app) · [English version](https://ikeralvis.vercel.app/en)

Bilingual (ES/EN), editorial design with scroll-driven animation, light and dark mode, structured data for Google and an `llms.txt` for AI assistants.

## Stack

Next.js 16 (App Router, React Compiler) · React 19 · TypeScript 7 · Tailwind CSS 4 · Framer Motion · next-intl · next-themes · Vercel Analytics and Speed Insights · pnpm 12.

## Getting started

Requires Node 22+ and pnpm 12.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm build && pnpm start
```

## Editing content

| What | Where |
| --- | --- |
| Projects, experience, stack, certificates, links | `src/data/portfolio.ts` |
| All copy (ES / EN) | `src/i18n/locales/es.json`, `en.json` |
| Images | `public/projects`, `public/logos` (WebP) |
| CVs | `public/CV_Iker_Es.pdf`, `public/CV_Iker_En.pdf` |
| Site URL and last-updated date | `src/lib/seo.ts` |
| AI summary | `public/llms.txt` |

Full documentation, including the design system, SEO checklist and deployment notes: **[docs.md](docs.md)**.

# Wendy Alfando — Portfolio

Personal portfolio of **Wendy Alfando**, Business Analyst (RPA & internal tools) at PT Uniair Indotama Cargo.

**Live:** https://wendyalfando-portfolio.vercel.app

![Preview of the portfolio home page](docs/preview.webp)

## Highlights

- Bilingual: Indonesian (`/id`) and English (`/en`), both rendered on the server with `hreflang` alternates
- Fully static: every page and social sharing image is generated at build time
- A case-study page for every project (`/[lang]/projects/[slug]`): the problem, my role, how it works, key decisions and results, with real app screenshots made with demo data or screens rebuilt in code with dummy data
- A Markdown blog
- A printable CV page (`/id/cv`, `/en/cv`) generated from the same content and exported to PDF, so the CV never drifts from the site
- SEO: canonical URLs, sitemap, robots.txt, JSON-LD (`Person`, `BlogPosting`) and generated Open Graph images
- Motion: splash screen, staggered hero load-in, particle background, typing effect, scroll-linked progress and reveals, count-up metrics, filling skill bars, 3D tilt cards, custom cursor and a circular theme switch; all of it turns off with `prefers-reduced-motion`
- Accessible: skip link, labelled controls, visible focus, content never hidden behind JavaScript
- Dark and light themes
- End-to-end tests with Playwright on desktop and mobile viewports

## Tech stack

Next.js 16 (App Router, React Server Components) · React 19 · TypeScript · Tailwind CSS 4 · next-themes · react-markdown · Playwright · Vercel

## Project structure

The app lives in [`next-portfolio/`](next-portfolio):

| Path | Contents |
| --- | --- |
| `src/content/dictionaries/id.ts`, `en.ts` | All page copy, one file per language |
| `src/content/profile.ts` | Contact links, CV and certifications (same in every language) |
| `src/content/projects/*.ts` | One case-study page per project, in both languages |
| `src/content/projects/rpa-modules.ts` | Selected RPA modules, by department: names on the home page, one-line explanations on the platform page |
| `src/content/sections.ts` | Home page sections that are switched off for now |
| `src/components/mockups/` | Project screens rebuilt in code with dummy data; they scale like screenshots |
| `src/content/blog/*.md` | Blog posts; frontmatter needs `title`, `date`, `lang`, and optionally `excerpt` and `tags` |
| `src/app/[lang]/` | Pages, the root layout and Open Graph images |
| `src/components/` | Layout and section components |
| `tests/` | Playwright smoke tests |

## Run locally

```bash
cd next-portfolio
npm install
npm run dev
```

Then open http://localhost:3000, which redirects to `/id` or `/en` based on the browser language.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

`test:e2e` runs against the production build and uses the Microsoft Edge already installed on the machine. Set `PW_CHANNEL=chrome` to use Chrome, or `BASE_URL=https://...` to test a deployed site.

## Hiding a section or a project

To take a home page section off the site for a while, add its id to `hiddenSections` in `src/content/sections.ts`. The section, its menu link and its number disappear, and the other sections renumber themselves. Remove the id to bring it back; the content is untouched. The skills section is hidden this way at the moment, but the CV still lists skills.

Projects work the same way through `hiddenProjects` in `src/content/projects/index.ts`: the card, the project page and the CV entry disappear together. The list keeps weaker projects off the site; take a slug off it to bring that project back.

## Updating the CV

The downloadable CVs in `public/cv/` are printed from the `/[lang]/cv` pages. After changing any content, rebuild and re-export them:

```bash
npm run build
npm run cv:export
```

## Deployment

Deployed on Vercel with the project's root directory set to `next-portfolio`. Canonical URLs follow Vercel's production domain automatically; set `NEXT_PUBLIC_SITE_URL` to override it.

# Akanksha Koshti — Portfolio

A modern, animated, and accessible personal portfolio for **Akanksha Koshti** —
data science, machine learning, computer vision, and NLP. Built as a single
content source with a personalized entry experience that re-orders and
highlights work for different visitors (recruiters by role, technical
collaborators, or everyone).

**Live site:** https://koshtiakanksha.github.io

## Tech stack

- **[Vite](https://vite.dev/)** + **[React 18](https://react.dev/)** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com/)** (via `@tailwindcss/vite`) + custom design tokens
- **[Framer Motion](https://www.framer.com/motion/)** for entrance/scroll animation (respects `prefers-reduced-motion`)
- **[lucide-react](https://lucide.dev/)** for iconography
- Deployed to **GitHub Pages** via GitHub Actions

## Architecture

Content is **not** hardcoded into one HTML file — it lives in typed data modules
under `src/data/` so it's easy to maintain and extend:

```
src/
├── data/                 Structured, typed content (the single source of truth)
│   ├── types.ts          Shared TypeScript interfaces
│   ├── profile.ts        Name, tagline, summary, social links, résumé
│   ├── experiences.ts    Research, open-source & teaching roles + consulting
│   ├── projects.ts       Selected projects (grounded in real repos)
│   ├── skills.ts         Skill groups
│   ├── education.ts      Degrees + certifications
│   ├── achievements.ts   Awards & recognition
│   ├── writing.ts        Verified Medium articles + curated LinkedIn posts
│   └── roleViews.ts      Recruiter role personalization config
├── context/
│   └── PersonalizationContext.tsx   Visitor mode, role, theme, persistence
├── lib/
│   ├── relevance.ts      Re-orders content by active role (never duplicates it)
│   └── icons.tsx         Brand/social SVG icons
├── components/           One component per section + shared UI
└── index.css            Design system (tokens, light/dark, component styles)
```

### Personalized visitor experience

On first visit, an optional overlay lets the visitor choose:

- **Recruiter / Hiring Manager** → pick a role (Data Scientist, ML/Applied AI,
  NLP/LLM, AI Product/SWE, Data/Business Analytics, Technology Consulting).
  Relevant projects, experience, skills, and achievements float to the top and
  are flagged.
- **Technical Collaborator** → leads with projects, skills, and architecture.
- **Explore Everything** → the full portfolio in its natural order.

The choice is **always skippable and changeable** (via the floating bar or the
nav controls) and is persisted in `localStorage`. There is a **single content
source** — views only re-order and re-emphasize, never duplicate.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build & preview

```bash
npm run build      # type-checks then builds to dist/
npm run preview    # serve the production build locally
```

## Deploying to GitHub Pages

Deployment is automated by `.github/workflows/deploy.yml`:

1. In the repo, go to **Settings → Pages → Build and deployment** and set
   **Source = "GitHub Actions"**.
2. Merge to `main`. The workflow builds the app and publishes `dist/` to Pages.

> The previous static site remains the source of truth on `main` until this
> redesign is merged, so the live site is preserved during review.

## Content & verification notes

Descriptions are written from the **actual** repositories, READMEs, merged pull
requests, official releases (e.g. `{torchvision}` on CRAN), and verified
Medium/LinkedIn links — not from the previous portfolio text. Items that need
the owner's confirmation are marked inline with a `⚑ Needs your confirmation`
note in the UI (see `verification: "needs-review"` in the data files).

To add a résumé PDF, drop it at `public/Akanksha_Koshti_Resume.pdf` and set
`resume.available = true` in `src/data/profile.ts`.

## Personalize it: images & content to add

Everything below is **optional and safe** — until you add a file, the site
falls back to a tasteful generated visual (project cards), a monogram (hero),
or simply hides the image (experience/awards/testimonials). Nothing ever looks
broken. Drop images into `public/…` using the exact filenames and they appear
automatically.

| What | Where to drop it | Recommended size | Then do this |
| --- | --- | --- | --- |
| **Your portrait** (hero) | `public/me/portrait.jpg` | **800 × 1000 px** (4:5 portrait) | set `portrait.available = true` in `src/data/profile.ts` |
| **Project images** | `public/projects/<id>.jpg` | **1200 × 600 px** (2:1) | nothing — the id already points here |
| **Experience logos/photos** | `public/experience/<id>.jpg` | **400 × 400 px** (square) | nothing |
| **Award proof** (badges/photos) | `public/awards/<id>.jpg` | **800 × 420 px** (~2:1) | nothing |
| **Testimonial avatars** (optional) | `public/testimonials/<id>.jpg` | **200 × 200 px** (square) | nothing |

**Project ids** (for `public/projects/<id>.jpg`): `nudge`, `clickpath-ai`,
`fire-gap-tracker`, `emergency-app`, `portfolio-roast`, `anime-dcgan`,
`facial-recognition`. (`accessible-ai` and `qtl-nlp` already have real
screenshots.)

**Experience ids** (for `public/experience/<id>.jpg`): `isu-vetmed`,
`gsoc-2025`, `isu-ta`, `fluxient`, `actors`.

**Award ids** (for `public/awards/<id>.jpg`): `gsoc-selected`, `cran-release`,
`supply-chain-1st`, `actors-2nd`, `case-competitions`.

**Testimonial ids** (for optional `public/testimonials/<id>.jpg`):
`mentor-gsoc`, `professor-research`, `mba-teammate`.

### Text to make real

- **Personality traits** — `traits` in `src/data/profile.ts` are placeholders.
  Replace the five `label` + `detail` lines with your real personality-test
  results and set `traitsVerified = true`.
- **Testimonials** — `src/data/testimonials.ts` holds three placeholder quotes.
  Paste in real lines from letters of recommendation / LinkedIn recommendations,
  add `author`, `role`, `org`, an optional `link`, and set
  `verification: "verified"`.

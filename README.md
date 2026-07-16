# koshtiakanksha.github.io

Personal portfolio of **Akanksha Koshti** — data scientist, ML / AI engineer, and
open-source contributor. Rebuilt as a modern, animated, accessible single-page
application with a personalized entry experience.

**Live site:** [koshtiakanksha.github.io](https://koshtiakanksha.github.io)

---

## Highlights

- **Personalized entry experience** — visitors can explore as a Recruiter (with a
  specific role lens), a Technical Collaborator, or just see everything. The
  choice re-orders and highlights the most relevant projects and skills; nothing
  is ever hidden, and the choice can be changed or skipped at any time.
- **Structured content** — all copy lives in typed data modules under
  `src/content/`, kept separate from presentation.
- **Accessible & performant** — keyboard navigable, `prefers-reduced-motion`
  aware, semantic landmarks, focus styles, and a skip link.
- **Live Medium feed** — writing section pulls the latest Medium posts at runtime
  with a curated local fallback.

## Tech stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for animation
- [lucide-react](https://lucide.dev/) icons

## Project structure

```
src/
├── content/        # Structured, typed content (single source of truth)
│   ├── profile.ts        experiences.ts   consulting.ts
│   ├── projects.ts       skills.ts        education.ts
│   ├── achievements.ts   writing.ts       social.ts
│   ├── roles.ts          # recruiter role lenses
│   └── types.ts
├── components/     # Presentational + interactive components
├── context/        # ViewContext — persona/role/theme state (localStorage)
├── hooks/          # reduced-motion + Medium feed hooks
└── lib/            # role-based ordering helpers
public/
└── assets/img/     # project screenshots & profile image
```

To change any content — a project, a skill, an experience — edit the relevant
file in `src/content/`. No component changes needed.

## Run locally

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Deployment (GitHub Pages)

Deployment is automated with GitHub Actions (`.github/workflows/deploy.yml`).
On every push to `main`, the site is built and published to GitHub Pages.

**One-time setup:** in the repository settings, set
**Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
(The previous site was served directly from the branch; this build-based flow
serves the compiled `dist/` output instead.)

## Notes for the owner

A few items are intentionally flagged in the UI and content as
**"Needs your review"** rather than guessed:

- **Consulting — Fluxient** and **Ames Community Theater (ACTORS)**: role, dates,
  responsibilities, and links to confirm.
- **Graduate Research Assistant**: specific funding source and named cloud/AI
  services to confirm.
- **Résumé**: currently links to LinkedIn — drop a PDF in `public/` and update
  `resume.href` in `src/content/profile.ts`.
- **Coursera certificate**: the previous link was a placeholder; add the real
  verification URL in `src/content/achievements.ts`.
- **Email**: add one to `src/content/social.ts` to enable a direct mail button.

# akankshakoshti.com

Personal site of Akanksha Koshti. Minimal, one page, with a small playable demo for each project.

## Edit the content

Almost everything lives in **`src/data/content.ts`**: intro line, hats, projects, timeline, about text, links.

### Add your photos
1. Drop images into `public/photos/` (e.g. `me.jpg`, `gsoc.jpg`). Portrait (4:5) crops look best.
2. In `content.ts`, set `src: "photos/me.jpg"` on the matching item in `photos`.
   The first photo is the big one in the hero; the rest go on the draggable board in About.

### Add your resume
Put the PDF in `public/` and set `me.resume` to its file name.

### Project demos
Each project has a demo component in `src/components/demos/`. The FIRE one uses a real screenshot
(`public/shots/fire.jpg`); the others are small interactive toys that show what the project does.

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # outputs dist/
```

Deploys to GitHub Pages automatically on push to `main` (see `.github/workflows/deploy.yml`).

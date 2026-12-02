# Nagarjun Gowda K N — Portfolio 2026

Personal portfolio for SDE, ML, AI and Quantum roles. Static site built with Vite and vanilla JS.

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5173
```

## Update content

- `src/data.js` holds all content: profile, experience, projects, publications, chapters, skills.
- `src/style.css` holds the styling (colors are the CSS variables at the top).
- `public/` holds the photo, resume and paper PDFs.

## Build

```bash
npm run build    # outputs to dist/
```

Deploys as a static site: on Vercel, import the repo with framework preset "Vite".

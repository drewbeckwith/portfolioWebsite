# Portfolio Website

A techy, responsive portfolio to showcase custom software and websites built for customers.

## Stack

- **React 18** + **Vite 5**
- CSS (no framework) — dark theme, JetBrains Mono + Outfit, teal accent

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # preview the built site
```

Output is in `dist/`.

## Pages

Multi-page Vite build — each page is its own HTML file with its own `<title>`, description, and canonical tag:

| URL         | HTML                 | Entry                   |
| ----------- | -------------------- | ----------------------- |
| `/`         | `index.html`         | `src/main.jsx`          |
| `/work/`    | `work/index.html`    | `src/pages/work.jsx`    |
| `/work/<id>/` | `work/<id>/index.html` | `src/pages/project.jsx` |
| `/about/`   | `about/index.html`   | `src/pages/about.jsx`   |
| `/contact/` | `contact/index.html` | `src/pages/contact.jsx` |

The home page shows a short preview of Work, About, and Contact (`src/components/`); the full pages live in `src/pages/*Page.jsx`.

**Adding a project case study:** add the project (with `overview`, `challenge`, `built`, `results`, and `screenshots`) to `src/data/projects.js`, put screenshots in `public/projects/<id>/`, then copy an existing `work/<id>/index.html` to `work/<new-id>/index.html` and update its `data-project`, title, description, and canonical URL. Vite picks up new `work/*` folders automatically; add the URL to `public/sitemap.xml`.

To add a page, create the HTML file and entry, then add it to `build.rollupOptions.input` in `vite.config.js` and to `public/sitemap.xml`.

## Customize

1. **Projects** — Edit `src/data/projects.js`. Add your real project titles, descriptions, `link` URLs, and optional `image` paths (put images in `public/`, e.g. `public/projects/screenshot.png` → `image: '/projects/screenshot.png'`). Use `type: 'software'` or `type: 'website'` to keep the two groups.

2. **Contact** — In `src/components/Contact.jsx`, replace `you@example.com`, LinkedIn, and GitHub URLs with your real links.

3. **Copy** — Update hero text and About section in `src/components/Hero.jsx` and `src/components/About.jsx` to match your voice and services.

4. **Meta** — Change the `<title>` and `meta name="description"` in `index.html` for SEO.

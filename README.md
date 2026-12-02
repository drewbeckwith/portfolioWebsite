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

**Adding a case study:** add an entry to `src/data/projects.js` with `result`, `summary`, `problem`, `discovery` (`intro`, `asked`, `needed`), `built`, `tradeoffs`, `results` (`{ value, label }`), `next`, and optionally `testimonial`, `video` (embed URL), `repo`, and `link`. Put a screenshot in `public/projects/<id>/`, then copy an existing `work/<id>/index.html` to `work/<new-id>/index.html` and update its `data-project`, title, description, Open Graph tags, and canonical URL. Vite picks up new `work/*` folders automatically; add the URL to `public/sitemap.xml`.

**Placeholders:** any text written as `[TODO: ...]` renders highlighted in orange on the site, so nothing unfinished goes live unnoticed. Run `grep -rn "TODO" src index.html work about contact` to list them.

To add a page, create the HTML file and entry, then add it to `build.rollupOptions.input` in `vite.config.js` and to `public/sitemap.xml`.

## Customize

- **Links** (email, LinkedIn, GitHub, resume): `src/data/profile.js`
- **Case studies**: `src/data/projects.js`
- **Home page copy**: `src/components/Hero.jsx` and `src/components/About.jsx` (freelance section)
- **Meta / Open Graph**: the `<head>` of each `index.html`

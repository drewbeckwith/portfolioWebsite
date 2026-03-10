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

## Customize

1. **Projects** — Edit `src/data/projects.js`. Add your real project titles, descriptions, `link` URLs, and optional `image` paths (put images in `public/`, e.g. `public/projects/screenshot.png` → `image: '/projects/screenshot.png'`). Use `type: 'software'` or `type: 'website'` to keep the two groups.

2. **Contact** — In `src/components/Contact.jsx`, replace `you@example.com`, LinkedIn, and GitHub URLs with your real links.

3. **Copy** — Update hero text and About section in `src/components/Hero.jsx` and `src/components/About.jsx` to match your voice and services.

4. **Meta** — Change the `<title>` and `meta name="description"` in `index.html` for SEO.

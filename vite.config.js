import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// One case study page per folder in work/ (work/<id>/index.html)
const caseStudies = Object.fromEntries(
  readdirSync(resolve(__dirname, 'work'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => [`work-${entry.name}`, resolve(__dirname, 'work', entry.name, 'index.html')]),
)

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        work: resolve(__dirname, 'work/index.html'),
        about: resolve(__dirname, 'about/index.html'),
        contact: resolve(__dirname, 'contact/index.html'),
        ...caseStudies,
      },
    },
  },
})

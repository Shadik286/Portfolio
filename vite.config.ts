import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Fills {{site.title}}-style placeholders in index.html from src/data/content.json */
function contentMeta(): Plugin {
  return {
    name: 'content-meta',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const content = JSON.parse(readFileSync(new URL('./src/data/content.json', import.meta.url), 'utf8'))
        return html.replace(/\{\{([\w.]+)\}\}/g, (m, path: string) => {
          const v = path.split('.').reduce((o, k) => o?.[k], content)
          if (typeof v !== 'string') throw new Error(`index.html: ${m} is not a string in content.json`)
          return esc(v)
        })
      },
    },
  }
}

/** Copies the current résumé to /resume.pdf, a link that stays the same when a new CV is uploaded */
function stableResume(): Plugin {
  return {
    name: 'stable-resume',
    apply: 'build',
    generateBundle() {
      const content = JSON.parse(readFileSync(new URL('./src/data/content.json', import.meta.url), 'utf8'))
      const path: string = content.links.resume
      if (!/^\/media\/.+\.pdf$/i.test(path)) return
      this.emitFile({ type: 'asset', fileName: 'resume.pdf', source: readFileSync(new URL(`./public${decodeURI(path)}`, import.meta.url)) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), contentMeta(), stableResume()],
})

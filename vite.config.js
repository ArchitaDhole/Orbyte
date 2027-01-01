import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { SITE_URL, getSeo, pages } from './src/seo.js'

const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/

const escape = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function headFor(path) {
  const { title, tags, jsonLd } = getSeo(path)
  const lines = tags.map(([tag, attributes]) => {
    const text = Object.entries(attributes)
      .map(([key, value]) => `${key}="${escape(value)}"`)
      .join(' ')
    return `<${tag} data-seo ${text} />`
  })
  const data = JSON.stringify(jsonLd).replace(/</g, '\\u003c')

  return [
    '<!--seo-->',
    `<title>${escape(title)}</title>`,
    ...lines,
    `<script data-seo type="application/ld+json">${data}</script>`,
    '<!--/seo-->',
  ].join('\n    ')
}

// Writes an HTML file with the right <head> for every public page, plus the
// sitemap, so crawlers and link previews do not depend on JavaScript.
function seoPages() {
  let outDir

  return {
    name: 'orbyte-seo-pages',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replace(SEO_BLOCK, () => headFor('/'))
    },
    writeBundle() {
      const home = readFileSync(join(outDir, 'index.html'), 'utf8')

      for (const path of Object.keys(pages)) {
        if (path === '/') continue
        const folder = join(outDir, path)
        mkdirSync(folder, { recursive: true })
        writeFileSync(join(folder, 'index.html'), home.replace(SEO_BLOCK, () => headFor(path)))
      }

      const urls = Object.keys(pages)
        .map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
        .join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPages()],
})

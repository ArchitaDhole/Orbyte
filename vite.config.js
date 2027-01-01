import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build, defineConfig } from 'vite'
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

// Source file of each lazily loaded page, to preload its script from the HTML
const pageSources = {
  '/services': 'src/pages/Services.jsx',
  '/portfolio': 'src/pages/Portfolio.jsx',
  '/pricing': 'src/pages/Pricing.jsx',
  '/about': 'src/pages/About.jsx',
  '/contact': 'src/pages/Contact.jsx',
}

function preloadTags(manifest, path, home) {
  const files = new Set()
  const visit = (key) => {
    const chunk = manifest[key]
    if (!chunk || files.has(chunk.file)) return
    files.add(chunk.file)
    chunk.imports?.forEach(visit)
  }
  if (pageSources[path]) visit(pageSources[path])

  return [...files]
    .filter((file) => !home.includes(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
}

// Writes the finished HTML of every public page (head tags and content), plus the
// sitemap, so crawlers and link previews do not depend on JavaScript.
function seoPages() {
  let config
  let outDir

  return {
    name: 'orbyte-seo-pages',
    apply: (_, env) => !env.isSsrBuild,
    configResolved(resolved) {
      config = resolved
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replace(SEO_BLOCK, () => headFor('/'))
    },
    async closeBundle() {
      if (config.command !== 'build') return

      // Compile the app for Node, render each page, then discard the temporary build
      const serverDir = resolve(config.root, 'dist-ssr')
      await build({
        configFile: false,
        root: config.root,
        mode: config.mode,
        plugins: [react()],
        logLevel: 'warn',
        build: { ssr: 'src/entry-server.jsx', outDir: serverDir, emptyOutDir: true },
      })
      const { render } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href)

      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      const manifest = JSON.parse(readFileSync(join(outDir, '.vite/manifest.json'), 'utf8'))

      for (const path of Object.keys(pages)) {
        // React puts image preload links first; they belong in <head>
        const [, links, content] = (await render(path)).match(/^((?:<link [^>]*>)*)([\s\S]*)$/)
        const head = [...preloadTags(manifest, path, template), links].filter(Boolean)
        const html = template
          .replace(SEO_BLOCK, () => headFor(path))
          .replace('</head>', () => `  ${head.join('\n    ')}\n  </head>`)
          .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${content}</div>`)

        const folder = join(outDir, path)
        mkdirSync(folder, { recursive: true })
        writeFileSync(join(folder, 'index.html'), html)
      }

      rmSync(serverDir, { recursive: true, force: true })
      rmSync(join(outDir, '.vite'), { recursive: true, force: true })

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
  build: { manifest: true },
})

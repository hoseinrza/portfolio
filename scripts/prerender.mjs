// Static prerender for GitHub Pages.
// Runs after the client build and the SSR build. For every route it writes
// dist/<route>/index.html with the real page HTML and route-specific meta tags,
// then writes a noindex 404.html and dist/sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const entry = pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href
const { render, indexableRoutes, metaForPath, SITE_URL } = await import(entry)

const template = readFileSync(join(root, 'dist', 'index.html'), 'utf8')
const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function seoTags(meta) {
  const canonical = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
  const title = escapeAttr(meta.title)
  const description = escapeAttr(meta.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : '',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Amirhossein Rezazadeh" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    '<meta name="twitter:card" content="summary" />',
  ].filter(Boolean)
  return `<!--seo-->\n    ${tags.join('\n    ')}\n    <!--/seo-->`
}

function buildPage(meta) {
  if (!SEO_BLOCK.test(template)) {
    throw new Error('index.html is missing the <!--seo--> ... <!--/seo--> markers')
  }
  const html = render(meta.path)
  return template
    .replace(SEO_BLOCK, seoTags(meta))
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

function writePage(filePath, contents) {
  const full = join(root, 'dist', filePath)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, contents)
  console.log(`prerendered ${filePath}`)
}

const routes = indexableRoutes()

for (const meta of routes) {
  const file = meta.path === '/' ? 'index.html' : join(meta.path.slice(1), 'index.html')
  writePage(file, buildPage(meta))
}

// Any unknown path is served 404.html by GitHub Pages; mark it noindex.
writePage('404.html', buildPage(metaForPath('/__not-found__')))

const urls = routes
  .map((m) => `  <url><loc>${SITE_URL}${m.path === '/' ? '/' : m.path}</loc></url>`)
  .join('\n')
writePage('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

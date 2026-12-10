import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync, existsSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const base = process.env.VITE_BASE || '/batalha-no-rancho-site/'
const site = (process.env.VITE_SITE_URL || 'https://haowgutooliveira.github.io').replace(/\/$/, '')
const slugs = readdirSync(resolve('src/content/blog')).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''))
// páginas que ficam fora do Google (noindex) e do sitemap
const fora = ['/obrigado', '/guia-de-componentes', '/404']

export default defineConfig(({ command }) => ({
  // no dev local o site abre na raiz (localhost:4200/); o prefixo do GitHub Pages vale só no build
  base: command === 'serve' ? '/' : base,
  plugins: [vue()],
  ssgOptions: {
    // /reservar/index.html: o GitHub Pages abre tanto /reservar quanto /reservar/
    dirStyle: 'nested',
    script: 'async',
    formatting: 'minify',
    includedRoutes(paths) {
      const fixas = paths.filter((p) => !p.includes(':') && !p.includes('*'))
      return [...new Set([...fixas, '/404', ...slugs.map((s) => `/blog/${s}`)])]
    },
    onFinished() {
      // GitHub Pages serve /404.html para qualquer rota desconhecida
      const from = resolve('dist/404/index.html')
      if (existsSync(from)) copyFileSync(from, resolve('dist/404.html'))
      const rotas = ['/', '/reservar', '/incluso-e-regras', '/como-chegar', '/sobre', '/blog', '/privacidade', ...slugs.map((s) => `/blog/${s}`)]
      const b = base.replace(/\/$/, '')
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rotas
        .filter((r) => !fora.includes(r))
        .map((r) => `  <url><loc>${site}${b}${r === '/' ? '/' : `${r}/`}</loc></url>`)
        .join('\n')}\n</urlset>\n`
      writeFileSync(resolve('dist/sitemap.xml'), xml)
      writeFileSync(resolve('dist/robots.txt'), `User-agent: *\nAllow: /\nDisallow: ${b}/obrigado\nDisallow: ${b}/guia-de-componentes\n\nSitemap: ${site}${b}/sitemap.xml\n`)
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.js', 'src/**/*.spec.js'],
    setupFiles: ['./tests/setup.js'],
    coverage: { provider: 'v8', include: ['src/lib/**', 'src/composables/**', 'src/components/**'] },
  },
}))

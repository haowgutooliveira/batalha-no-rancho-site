import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: true, linkify: true })
const BASE = (import.meta.env?.BASE_URL || '/').replace(/\/$/, '')

// Links internos ganham a base do GitHub Pages; externos abrem com rel="noopener".
const linkPadrao = md.renderer.rules.link_open || ((t, i, o, e, s) => s.renderToken(t, i, o))
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const t = tokens[idx]
  const href = t.attrGet('href') || ''
  if (href.startsWith('/')) {
    t.attrSet('href', BASE + href)
    t.attrSet('data-interno', '')
  } else if (/^https?:/.test(href)) {
    t.attrSet('rel', 'noopener')
  }
  return linkPadrao(tokens, idx, options, env, self)
}

// Imagens internas do artigo (ex.: /img/blog/x.svg) também ganham a base do site e carregam sob demanda.
const imagemPadrao = md.renderer.rules.image || ((t, i, o, e, s) => s.renderToken(t, i, o))
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const t = tokens[idx]
  const src = t.attrGet('src') || ''
  if (src.startsWith('/')) t.attrSet('src', BASE + src)
  t.attrSet('loading', 'lazy')
  return imagemPadrao(tokens, idx, options, env, self)
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const facade = (_, id, titulo) =>
  `<div class="video"><button type="button" class="video__play" data-yt="${id}" data-titulo="${esc(titulo)}" aria-label="Reproduzir vídeo: ${esc(titulo)}"><span aria-hidden="true">▶</span><span class="video__titulo">${esc(titulo)}</span></button></div>`

// Parágrafo só com "[Assista: título (canal)](link do YouTube)" vira o player do YouTube direto no artigo.
// href e título já saem escapados do markdown-it.
const VIDEO_YT = /<p><a href="(https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?(?:[^"]*?&amp;)?v=|youtu\.be\/)([\w-]+)[^"]*)"[^>]*>Assista:\s*([^<]+?)<\/a><\/p>/g
const player = (_, href, id, titulo) =>
  `<figure class="video-bloco"><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${titulo}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption><a href="${href}" rel="noopener">Abrir no YouTube</a></figcaption></figure>`

export const slugify = (t) =>
  t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function parseFrontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw || '')
  if (!m) return { meta: null, corpo: raw || '' }
  const meta = {}
  for (const linha of m[1].split(/\r?\n/)) {
    const i = linha.indexOf(':')
    if (i > 0) meta[linha.slice(0, i).trim()] = linha.slice(i + 1).trim().replace(/^["']|["']$/g, '')
  }
  return { meta, corpo: m[2] }
}

export function renderMarkdown(corpo) {
  const tokens = md.parse(corpo, {})
  const secoes = []
  tokens.forEach((t, i) => {
    if (t.type === 'heading_open' && (t.tag === 'h2' || t.tag === 'h3')) {
      const titulo = tokens[i + 1].content
      const id = slugify(titulo)
      t.attrSet('id', id)
      secoes.push({ id, titulo, nivel: Number(t.tag[1]) })
    }
  })
  const html = md.renderer
    .render(tokens, md.options, {})
    .replace(VIDEO_YT, player)
    .replace(/<div class="video-embed" data-yt="([\w-]+)" data-titulo="([^"]*)"><\/div>/g, facade)
  return { html, secoes }
}

export const tempoLeitura = (texto) =>
  Math.max(1, Math.ceil((texto.trim().split(/\s+/).filter(Boolean).length || 0) / 200))

export function extrairFaq(corpo) {
  const m = /^## Perguntas Frequentes[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(corpo)
  if (!m) return []
  return m[1]
    .split(/^### /m)
    .slice(1)
    .map((bloco) => {
      const [pergunta, ...resto] = bloco.split('\n')
      return { pergunta: pergunta.trim(), resposta: resto.join(' ').replace(/\s+/g, ' ').trim() }
    })
    .filter((f) => f.pergunta && f.resposta)
}

export function montarPosts(arquivos) {
  const posts = []
  for (const raw of Object.values(arquivos)) {
    const { meta, corpo } = parseFrontmatter(raw)
    if (!meta || !meta.slug || !meta.titulo) continue
    const { html, secoes } = renderMarkdown(corpo)
    posts.push({ ...meta, html, secoes, faq: extrairFaq(corpo), leitura: tempoLeitura(corpo) })
  }
  return posts.sort((a, b) => String(b.data).localeCompare(String(a.data)))
}

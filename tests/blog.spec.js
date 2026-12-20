import { parseFrontmatter, renderMarkdown, tempoLeitura, montarPosts, extrairFaq } from '../src/lib/blog.js'

const raw = `---
titulo: Roteiro de teste
resumo: Resumo curto
pilar: descoberta
data: 2026-12-01
slug: roteiro-teste
---
## Primeira seção

Texto **forte** aqui.

| A | B |
|---|---|
| 1 | 2 |
`

describe('blog', () => {
  it('CF-06 lê o frontmatter e separa o corpo', () => {
    const { meta, corpo } = parseFrontmatter(raw)
    expect(meta).toMatchObject({ titulo: 'Roteiro de teste', pilar: 'descoberta', slug: 'roteiro-teste' })
    expect(corpo.startsWith('## Primeira seção')).toBe(true)
  })
  it('CF-06 converte markdown com tabela e dá id às seções', () => {
    const { html, secoes } = renderMarkdown(parseFrontmatter(raw).corpo)
    expect(html).toContain('<table>')
    expect(html).toContain('<h2 id="primeira-secao">')
    expect(secoes).toEqual([{ id: 'primeira-secao', titulo: 'Primeira seção', nivel: 2 }])
  })
  it('CF-06 calcula o tempo de leitura em minutos (mín. 1)', () => {
    expect(tempoLeitura('palavra '.repeat(400))).toBe(2)
    expect(tempoLeitura('curto')).toBe(1)
  })
  it('CF-13 monta a lista ordenada pela data mais recente', () => {
    const posts = montarPosts({
      '/a.md': raw,
      '/b.md': raw.replace('2026-12-01', '2026-12-05').replace('roteiro-teste', 'outro'),
    })
    expect(posts.map((p) => p.slug)).toEqual(['outro', 'roteiro-teste'])
  })
  it('CI-08 sem frontmatter válido o post é ignorado, sem quebrar', () => {
    expect(montarPosts({ '/x.md': 'sem frontmatter' })).toEqual([])
  })

  it('CF-13 vídeo embutido vira botão (facade), sem iframe no HTML inicial', () => {
    const { html } = renderMarkdown('<div class="video-embed" data-yt="abc123" data-titulo="Veja o jogo"></div>')
    expect(html).not.toContain('<iframe')
    expect(html).toContain('data-yt="abc123"')
    expect(html).toContain('aria-label="Reproduzir vídeo: Veja o jogo"')
  })
  it('CF-01 parágrafo só com link "Assista:" do YouTube vira o player do YouTube com o id e o título do vídeo', () => {
    const { html } = renderMarkdown('[Assista: 6 lugares imperdíveis (Vamos Fugir Blog)](https://www.youtube.com/watch?v=LRbQ5T61uec)')
    expect(html).toContain('<iframe src="https://www.youtube-nocookie.com/embed/LRbQ5T61uec')
    expect(html).toContain('title="6 lugares imperdíveis (Vamos Fugir Blog)"')
    expect(html).toContain('loading="lazy"')
    expect(html).not.toContain('Assista:')
  })
  it('CF-02 mantém o link para abrir no YouTube numa legenda', () => {
    const { html } = renderMarkdown('[Assista: Tarundu (Viajar em Família)](https://www.youtube.com/watch?v=eHjmluAQVno)')
    expect(html).toMatch(/<a [^>]*href="https:\/\/www\.youtube\.com\/watch\?v=eHjmluAQVno"[^>]*rel="noopener"[^>]*>Abrir no YouTube<\/a>/)
  })
  it('CF-03 aceita youtu.be e parâmetros extras na URL', () => {
    expect(renderMarkdown('[Assista: A](https://youtu.be/abc_DEF-123)').html).toContain('/embed/abc_DEF-123')
    expect(renderMarkdown('[Assista: B](https://www.youtube.com/watch?v=xyz987&t=30s)').html).toContain('/embed/xyz987')
  })
  it('CF-04 os artigos do blog trocam todos os links "Assista:" pelo player direto', () => {
    const arquivos = import.meta.glob('../src/content/blog/*.md', { query: '?raw', import: 'default', eager: true })
    const posts = montarPosts(arquivos)
    const players = posts.reduce((n, p) => n + (p.html.match(/<iframe /g) || []).length, 0)
    expect(players).toBe(23)
    for (const p of posts) {
      expect(p.html).not.toContain('Assista:')
    }
  })
  it('CI-01 link do YouTube no meio de um texto continua sendo link', () => {
    const { html } = renderMarkdown('Veja [este vídeo](https://www.youtube.com/watch?v=abc123) depois.')
    expect(html).not.toContain('<iframe')
    expect(html).toContain('<a href="https://www.youtube.com/watch?v=abc123"')
  })
  it('CI-02 "Assista:" de outro domínio continua sendo link', () => {
    const { html } = renderMarkdown('[Assista: Algo](https://exemplo.com/watch?v=abc123)')
    expect(html).not.toContain('<iframe')
    expect(html).toContain('href="https://exemplo.com/watch?v=abc123"')
  })

  it('CF-19 imagem interna do artigo recebe a base do site e carrega sob demanda', () => {
    const { html } = renderMarkdown('![texto alternativo](/img/blog/x.svg)')
    expect(html).toMatch(/<img src="[^"]*\/img\/blog\/x\.svg"/)
    expect(html).toContain('alt="texto alternativo"')
    expect(html).toContain('loading="lazy"')
  })

  it('CF-13 links internos recebem a base do site e abertura no mesmo site', () => {
    const { html } = renderMarkdown('[Reservar](/reservar) e [fora](https://exemplo.com)')
    expect(html).toContain('href="/reservar"')
    expect(html).toContain('data-interno')
    expect(html).toContain('rel="noopener"')
  })
  it('CF-14 extrai as perguntas do FAQ para o schema', () => {
    const corpo = '## Outra\n\nx\n\n## Perguntas Frequentes\n\n### Quanto custa?\n\nR$ 90.\n\n### Tem idade mínima?\n\nSim, 8 anos.\n\n## Conclusão\n\nfim'
    expect(extrairFaq(corpo)).toEqual([
      { pergunta: 'Quanto custa?', resposta: 'R$ 90.' },
      { pergunta: 'Tem idade mínima?', resposta: 'Sim, 8 anos.' },
    ])
  })
  it('CF-14 sem seção de FAQ devolve lista vazia', () => {
    expect(extrairFaq('## Só isso\n\ntexto')).toEqual([])
  })
})

describe('Artigos: sem valores do Batalha nem tempo livre', () => {
  it('CI-01 nenhum artigo cita R$ 90, recarga com valor ou tempo livre/aberto', async () => {
    const { posts } = await import('../src/content/index.js')
    for (const p of posts) {
      const t = `${p.titulo} ${p.resumo} ${p.html}`.replace(/<[^>]+>/g, ' ')
      expect(t, p.slug).not.toMatch(/R\$ ?90|90 reais|R\$ ?30|valor do jogo/i)
      expect(t, p.slug).not.toMatch(/tempo (é )?livre|livre até|tempo aberto|sem outro jogo/i)
    }
  })
})

describe('Artigos: recarga de 50 tiros', () => {
  it('CF-03 o artigo da multidão cita a recarga de 50 tiros e nenhum cita recarga de bolinhas', async () => {
    const { posts } = await import('../src/content/index.js')
    const txt = (p) => `${p.titulo} ${p.resumo} ${p.html}`.replace(/<[^>]+>/g, ' ')
    const multidao = posts.find((p) => p.slug === 'como-fugir-da-multidao-em-campos-do-jordao')
    expect(txt(multidao)).toContain('recarga de 50 tiros')
    for (const p of posts) {
      expect(txt(p), p.slug).not.toMatch(/recarga de (100 )?bolinhas/i)
    }
  })
})

describe('Artigos: pescoceira nos trechos do Batalha', () => {
  it('CF-04 os artigos que listam o equipamento do Batalha citam a pescoceira', async () => {
    const { posts } = await import('../src/content/index.js')
    const txt = (p) => `${p.titulo} ${p.resumo} ${p.html}`.replace(/<[^>]+>/g, ' ')
    const slugs = [
      'o-que-fazer-em-campos-do-jordao-alem-de-tirar-foto',
      'paintball-em-campos-do-jordao',
      'como-fugir-da-multidao-em-campos-do-jordao',
      'floresta-de-araucarias-em-campos-do-jordao',
      'passeios-de-aventura-campos-do-jordao',
      'o-que-fazer-no-horto-florestal-campos-do-jordao',
      'roteiro-campos-do-jordao',
    ]
    for (const s of slugs) expect(txt(posts.find((p) => p.slug === s)), s).toMatch(/pescoceira/i)
  })
  it('CI-01 nenhum artigo escreve percoceira nem lista o equipamento do Batalha sem a pescoceira', async () => {
    const { posts } = await import('../src/content/index.js')
    for (const p of posts) {
      const t = `${p.titulo} ${p.resumo} ${p.html}`.replace(/<[^>]+>/g, ' ')
      expect(t, p.slug).not.toMatch(/percoceira/i)
      expect(t, p.slug).not.toMatch(/Batalha[^.]*?m[áa]scara, colete/i)
      expect(t, p.slug).not.toMatch(/m[áa]scara, colete, marcador/i)
    }
  })
})

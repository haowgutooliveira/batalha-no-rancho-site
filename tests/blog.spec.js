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

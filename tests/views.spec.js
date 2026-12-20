import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import { vi, beforeEach } from 'vitest'
import { routes } from '../src/router/routes.js'

async function ir(path) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push(path)
  await router.isReady()
  const App = { template: '<RouterView />' }
  const w = mount(App, { global: { plugins: [router, createHead()] } })
  await flushPromises()
  return { w, router }
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-10T21:00:00'))
  window.dataLayer = []
  sessionStorage.clear()
})

describe('Landing /reservar', () => {
  it('CF-10 tem um único H1 e a versão base', async () => {
    const { w } = await ir('/reservar')
    expect(w.findAll('h1').length).toBe(1)
    expect(w.find('h1').text()).toMatch(/Em Campos do Jordão todo mundo olha a paisagem/)
  })
  it('CF-10 ?p=casal, turma e familia trocam o H1 e o botão do topo', async () => {
    const casal = await ir('/reservar?p=casal')
    expect(casal.w.find('h1').text()).toMatch(/Duelo de casais/)
    const turma = await ir('/reservar?p=turma')
    expect(turma.w.find('h1').text()).toMatch(/turma nunca concorda/)
    const fam = await ir('/reservar?p=familia')
    expect(fam.w.find('h1').text()).toMatch(/Pais x Filhos/)
    expect(fam.w.text()).toMatch(/Idade mínima de 8 anos/)
  })
  it('CI-06 ?p= inválido usa a versão base sem erro', async () => {
    const { w } = await ir('/reservar?p=xpto')
    expect(w.find('h1').text()).toMatch(/todo mundo olha a paisagem/)
  })
  it('CF-05 "tudo incluso" está no topo, antes do vídeo e do FAQ', async () => {
    const { w } = await ir('/reservar')
    const topo = w.find('[data-bloco="topo"]').text()
    expect(topo).not.toContain('R$')
    expect(topo).toMatch(/tudo incluso/i)
    expect(topo).toMatch(/sexta a domingo, feriados e férias/i)
    expect(topo).toMatch(/10h às 16h/)
  })
  it('CF-10 mostra o próximo dia de jogo calculado (quinta → sexta)', async () => {
    const { w } = await ir('/reservar')
    expect(w.find('[data-testid="proximo-jogo"]').text()).toContain('sex, 11/12')
  })
  it('CF-10 não tem menu de navegação (um objetivo só)', async () => {
    const { w } = await ir('/reservar')
    expect(w.find('nav').exists()).toBe(false)
  })
  it('CF-10 tem botão Voltar e o logo também volta; sem histórico, leva à home', async () => {
    const { w, router } = await ir('/reservar')
    const voltar = w.findAll('button').find((b) => /Voltar/.test(b.text()))
    expect(voltar).toBeTruthy()
    const logo = w.find('a.marca')
    expect(logo.exists()).toBe(true)
    await logo.trigger('click')
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/'))
  })
  it('CF-10 FAQ com pelo menos 8 perguntas em <details>', async () => {
    const { w } = await ir('/reservar')
    expect(w.findAll('details').length).toBeGreaterThanOrEqual(8)
  })
  it('CF-10 tem o botão de reserva no topo e no final', async () => {
    const { w } = await ir('/reservar')
    const botoes = w.findAll('button').filter((b) => /Reservar/.test(b.text()))
    expect(botoes.length).toBeGreaterThanOrEqual(3)
  })
  it('CI-10 sem depoimentos cadastrados, o bloco de depoimentos não aparece (o vídeo agora é real)', async () => {
    const { w } = await ir('/reservar')
    expect(w.find('[data-bloco="video"]').exists()).toBe(true)
    expect(w.find('[data-bloco="depoimentos"]').exists()).toBe(false)
  })
  it('CF-10 não publica marcadores internos nem promessas indevidas', async () => {
    const { w } = await ir('/reservar')
    expect(w.text()).not.toMatch(/CONFIRMAR|\[X\]|sem risco|totalmente seguro/i)
  })
  it('CF-10 não tem links mortos (#)', async () => {
    const { w } = await ir('/reservar')
    expect(w.findAll('a').filter((a) => a.attributes('href') === '#').length).toBe(0)
  })
})

describe('Obrigado', () => {
  it('CF-11 explica que falta só enviar e oferece copiar a mensagem', async () => {
    sessionStorage.setItem('bnr_ultima_msg', 'Boa tarde! Quero reservar.\n\nDia: dom, 03/01.')
    const { w } = await ir('/obrigado')
    expect(w.find('h1').text()).toMatch(/falta só enviar/i)
    expect(w.text()).toContain('Boa tarde! Quero reservar.')
    expect(w.find('.msg-linhas').exists()).toBe(true)
    expect(w.findAll('button').some((b) => /Copiar mensagem/.test(b.text()))).toBe(true)
    expect(w.text()).toContain('+55 12 99636-7882')
  })
  it('CF-11 sem mensagem guardada, ainda mostra o número e o caminho', async () => {
    const { w } = await ir('/obrigado')
    expect(w.text()).toContain('+55 12 99636-7882')
  })
})

describe('Blog', () => {
  it('CF-13 o hub lista os 8 artigos', async () => {
    const { w } = await ir('/blog')
    expect(w.findAll('[data-testid="post-card"]').length).toBe(8)
  })
  it('CF-13 o filtro por pilar reduz a lista e pode ser limpo', async () => {
    const { w } = await ir('/blog')
    const chip = w.findAll('.pilar-chip').find((c) => /O Rancho/i.test(c.text()))
    await chip.trigger('click')
    expect(w.findAll('[data-testid="post-card"]').length).toBe(1)
    expect(chip.attributes('aria-pressed')).toBe('true')
    await w.findAll('.pilar-chip').find((c) => /Todos/.test(c.text())).trigger('click')
    expect(w.findAll('[data-testid="post-card"]').length).toBe(8)
  })
  it('CF-15 o artigo mostra o player do YouTube direto, sem botão intermediário', async () => {
    const { w } = await ir('/blog/roteiro-campos-do-jordao')
    expect(w.findAll('.video__play').length).toBe(0)
    const fs = w.findAll('iframe[src*="youtube-nocookie.com/embed/"]')
    expect(fs.length).toBe(2)
    expect(fs[0].attributes('title')).toBeTruthy()
  })
  it('CF-16 só o cartão do meio do artigo tem a foto do garoto; o do fim fica compacto', async () => {
    const { w } = await ir('/blog/roteiro-campos-do-jordao')
    const cartoes = w.findAll('.bcard')
    expect(cartoes.length).toBe(2)
    expect(cartoes[0].find('img[data-foto="pais-filhos"]').exists()).toBe(true)
    expect(cartoes[1].find('img').exists()).toBe(false)
  })
  it('CF-17 "Leia também" mostra 3 artigos com a capa em miniatura, link e título', async () => {
    const { w } = await ir('/blog/roteiro-campos-do-jordao')
    const itens = w.findAll('.leia-tambem a')
    expect(itens.length).toBe(3)
    for (const a of itens) {
      expect(a.attributes('href')).toMatch(/\/blog\//)
      expect(a.find('img[data-foto^="capa-"]').exists()).toBe(true)
      expect(a.find('img').attributes('alt')).toBe('')
      expect(a.text().length).toBeGreaterThan(10)
    }
  })
  it('CF-13 o artigo tem H1, sumário, CTA no meio e no fim, e cartão do Batalha', async () => {
    const { w } = await ir('/blog/roteiro-campos-do-jordao')
    expect(w.findAll('h1').length).toBe(1)
    expect(w.find('.sumario').exists()).toBe(true)
    expect(w.findAll('.bcard').length).toBeGreaterThanOrEqual(2)
  })
  it('CF-13 nenhum link do artigo aponta para #', async () => {
    for (const slug of ['roteiro-campos-do-jordao', 'passeios-em-campos-do-jordao', 'o-que-fazer-no-horto-florestal-campos-do-jordao', 'passeios-de-aventura-campos-do-jordao']) {
      const { w } = await ir(`/blog/${slug}`)
      expect(w.findAll('a').filter((a) => a.attributes('href') === '#').length).toBe(0)
    }
  })
  it('CF-13 links externos do artigo usam rel=noopener', async () => {
    const { w } = await ir('/blog/roteiro-campos-do-jordao')
    const externos = w.findAll('a').filter((a) => /^https?:/.test(a.attributes('href') || ''))
    expect(externos.length).toBeGreaterThan(0)
    expect(externos.every((a) => a.attributes('rel') === 'noopener')).toBe(true)
  })
  it('CI-08 slug inexistente mostra a página 404 com links úteis', async () => {
    const { w } = await ir('/blog/nao-existe')
    expect(w.find('h1').text()).toMatch(/não encontramos/i)
    expect(w.findAll('a').length).toBeGreaterThan(1)
  })
})

describe('Páginas institucionais', () => {
  it.each(['/', '/incluso-e-regras', '/como-chegar', '/sobre', '/privacidade', '/blog', '/guia-de-componentes'])(
    'CF-12 %s tem um único H1',
    async (rota) => {
      const { w } = await ir(rota)
      expect(w.findAll('h1').length).toBe(1)
    },
  )
  it('CF-07 a política de privacidade cita nome e telefone, a finalidade da reserva e o Supabase', async () => {
    const { w } = await ir('/privacidade')
    expect(w.text()).toMatch(/nome/i)
    expect(w.text()).toMatch(/telefone|WhatsApp/i)
    expect(w.text()).toMatch(/reserva/i)
    expect(w.text()).toMatch(/Supabase/)
    expect(w.text()).not.toMatch(/não tem cadastro nem formulário|Nada do que você escolhe é guardado/)
  })
  it('CF-04 /incluso-e-regras mostra o que está incluso, a idade mínima e nenhum valor', async () => {
    const { w } = await ir('/incluso-e-regras')
    expect(w.find('h1').text()).toMatch(/incluso e regras/i)
    expect(w.text()).toMatch(/8 anos/)
    expect(w.text()).toMatch(/cobrada à parte/i)
    expect(w.text()).not.toContain('R$')
  })
  it('CF-04 a rota antiga /preco-e-regras redireciona para /incluso-e-regras', async () => {
    const { router } = await ir('/preco-e-regras')
    expect(router.currentRoute.value.path).toBe('/incluso-e-regras')
  })
  it('CF-04 menu e rodapé apontam para a página nova', async () => {
    const { default: SiteFooter } = await import('../src/components/SiteFooter.vue')
    const w = mount(SiteFooter, { global: { stubs: { RouterLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } } })
    const hrefs = w.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('/incluso-e-regras')
    expect(hrefs).not.toContain('/preco-e-regras')
  })
  it('CI-01 nenhuma página pública cita valor em reais nem tempo livre', async () => {
    for (const rota of ['/', '/incluso-e-regras', '/como-chegar', '/sobre', '/privacidade', '/reservar', '/reservar?p=casal', '/reservar?p=turma', '/reservar?p=familia', '/blog', '/obrigado']) {
      const { w } = await ir(rota)
      expect(w.text(), rota).not.toMatch(/R\$ ?\d/)
      expect(w.text(), rota).not.toMatch(/tempo (é )?livre|livre até|tempo aberto|sem outro jogo/i)
    }
  })
  it('CF-05 o FAQ responde "quanto custa" mandando falar com a equipe pelo WhatsApp', async () => {
    const { w } = await ir('/reservar')
    const faq = w.find('[data-bloco="faq"]').text()
    expect(faq).toMatch(/Quanto custa/i)
    expect(faq).toMatch(/passado pela equipe no WhatsApp/i)
  })
  it('CF-12 /como-chegar tem botões de Google Maps e Waze', async () => {
    const { w } = await ir('/como-chegar')
    const hrefs = w.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs.some((h) => /google\.com\/maps/.test(h))).toBe(true)
    expect(hrefs.some((h) => /waze\.com/.test(h))).toBe(true)
  })
  it('CF-12 a Home leva às 3 versões da landing', async () => {
    const { w } = await ir('/')
    const hrefs = w.findAll('a').map((a) => a.attributes('href') || '')
    for (const p of ['casal', 'turma', 'familia']) expect(hrefs.some((h) => h.includes(`reservar?p=${p}`))).toBe(true)
  })
  it('CF-12 todas as páginas públicas evitam marcadores internos', async () => {
    for (const rota of ['/', '/incluso-e-regras', '/como-chegar', '/sobre', '/privacidade']) {
      const { w } = await ir(rota)
      expect(w.text()).not.toMatch(/CONFIRMAR|\[X\]/)
    }
  })
})

describe('Instagram', () => {
  const href = 'https://www.instagram.com/batalha_no_rancho/'
  it('a landing tem link para o Instagram com rel=noopener', async () => {
    const { w } = await ir('/reservar')
    const a = w.findAll('a').find((x) => x.attributes('href') === href)
    expect(a?.attributes('rel')).toBe('noopener')
  })
  it('o rodapé do site (todas as outras páginas) tem link para o Instagram com rel=noopener', async () => {
    const { default: SiteFooter } = await import('../src/components/SiteFooter.vue')
    const w = mount(SiteFooter, { global: { stubs: { RouterLink: { template: '<a><slot /></a>' } } } })
    const a = w.findAll('a').find((x) => x.attributes('href') === href)
    expect(a?.attributes('rel')).toBe('noopener')
  })
})

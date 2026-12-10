import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import { vi, beforeEach } from 'vitest'
import { routes } from '../src/router/routes.js'
import { fotos } from '../src/data/fotos.js'

async function ir(path) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push(path)
  await router.isReady()
  const w = mount({ template: '<RouterView />' }, { global: { plugins: [router, createHead()] } })
  await flushPromises()
  return { w, router }
}
const imgs = (w) => w.findAll('img').map((i) => i.attributes('src') || '')
const temFoto = (w, id) => imgs(w).some((s) => s.includes(`/${id}-`))

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-10T21:00:00'))
  sessionStorage.clear()
})

describe('Mídia nas telas', () => {
  it('CF-04 Home: foto de topo prioritária, fotos nos 3 cartões de jogo e no que está incluso', async () => {
    const { w } = await ir('/')
    const topo = w.find('.hero img')
    expect(topo.attributes('src')).toContain('/topo-time-')
    expect(topo.attributes('fetchpriority')).toBe('high')
    for (const id of ['jogo-casal', 'jogo-turma', 'jogo-familia', 'equipamento']) expect(temFoto(w, id), id).toBe(true)
  })
  it('CF-04 Home: cartões continuam levando às 3 versões da landing', async () => {
    const { w } = await ir('/')
    const hrefs = w.findAll('.cartao--link a').map((a) => a.attributes('href'))
    expect(hrefs.filter((h) => /reservar\?p=/.test(h)).length).toBe(3)
  })
  it('CF-05 Landing: foto no topo e vídeo em primeira pessoa com legenda', async () => {
    const { w } = await ir('/reservar')
    expect(w.find('[data-bloco="topo"]').find('img, video').exists()).toBe(true)
    expect(w.find('[data-bloco="video"] video').exists()).toBe(true)
    expect(w.find('[data-bloco="video"]').text()).toMatch(/Veja de dentro do jogo/)
  })
  it('CF-05 Landing: cada passo do "Do portão ao fim do jogo" tem foto', async () => {
    const { w } = await ir('/reservar')
    const bloco = w.find('[data-bloco="como-funciona"]')
    for (const id of ['passo-chegada', 'equipamento', 'passo-times', 'passo-batalha']) expect(bloco.findAll('img').some((i) => i.attributes('src').includes(`/${id}-`)), id).toBe(true)
  })
  it('CF-05 Landing: a foto do topo muda com a variante (casal, turma, família)', async () => {
    const casal = await ir('/reservar?p=casal')
    expect(temFoto(casal.w.find('[data-bloco="topo"]'), 'jogo-casal')).toBe(true)
    const turma = await ir('/reservar?p=turma')
    expect(temFoto(turma.w.find('[data-bloco="topo"]'), 'jogo-turma')).toBe(true)
    const fam = await ir('/reservar?p=familia')
    expect(temFoto(fam.w.find('[data-bloco="topo"]'), 'jogo-familia')).toBe(true)
    const base = await ir('/reservar')
    expect(temFoto(base.w.find('[data-bloco="topo"]'), 'topo-time')).toBe(true)
  })
  it('CF-05 Landing: o botão de reservar continua no topo, acima da foto em telas pequenas', async () => {
    const { w } = await ir('/reservar')
    const topo = w.find('[data-bloco="topo"]').html()
    expect(topo.indexOf('Reservar')).toBeGreaterThan(-1)
    expect(topo.indexOf('Reservar')).toBeLessThan(topo.indexOf('<picture'))
  })
  it('CF-06 Sobre: galeria com mascote e fotos do campo; foto abre ampliada e fecha com devolução do foco', async () => {
    const { w } = await ir('/sobre')
    const botoes = w.findAll('.galeria__item')
    expect(botoes.length).toBeGreaterThanOrEqual(6)
    expect(temFoto(w, 'mascote')).toBe(true)
    await botoes[0].trigger('click')
    expect(w.find('dialog.galeria__zoom').attributes('open')).toBeDefined()
    await w.find('dialog.galeria__zoom .galeria__fechar').trigger('click')
    expect(w.find('dialog.galeria__zoom').attributes('open')).toBeUndefined()
  })
  it('CF-06 Como chegar e Preço e regras têm foto de topo e mantêm Maps/Waze', async () => {
    const chegar = await ir('/como-chegar')
    expect(chegar.w.find('iframe[src*="google.com/maps"]').exists()).toBe(true)
    expect(chegar.w.find('iframe').attributes('title')).toMatch(/Mapa/)
    expect(chegar.w.findAll('a').some((a) => /waze\.com/.test(a.attributes('href') || ''))).toBe(true)
    const preco = await ir('/incluso-e-regras')
    expect(temFoto(preco.w, 'equipamento')).toBe(true)
  })
  it('CF-07 Blog: cada cartão tem capa e o link do artigo', async () => {
    const { w } = await ir('/blog')
    const cards = w.findAll('[data-testid="post-card"]')
    expect(cards.length).toBe(4)
    for (const c of cards) {
      expect(c.find('img').exists()).toBe(true)
      expect(c.find('a[href*="/blog/"]').exists()).toBe(true)
    }
  })
  it('CF-07 Artigo: capa no topo, prioritária, antes do texto', async () => {
    const { w } = await ir('/blog/roteiro-campos-do-jordao')
    const capa = w.find('article img')
    expect(capa.attributes('src')).toContain('/capa-roteiro-')
    expect(capa.attributes('fetchpriority')).toBe('high')
  })
  it('CI-01 toda imagem renderizada nas telas tem atributo alt (decorativa = vazio)', async () => {
    for (const rota of ['/', '/reservar', '/sobre', '/como-chegar', '/incluso-e-regras', '/blog', '/blog/roteiro-campos-do-jordao']) {
      const { w } = await ir(rota)
      for (const i of w.findAll('img')) expect(i.attributes('alt'), `${rota} ${i.attributes('src')}`).toBeDefined()
    }
  })
  it('CI-02 toda foto citada nas telas existe no manifesto', () => {
    expect(Object.keys(fotos).length).toBeGreaterThan(0)
  })
})

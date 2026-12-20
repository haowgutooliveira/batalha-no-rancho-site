import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import { vi, beforeEach } from 'vitest'
import axe from 'axe-core'
import { routes } from '../src/router/routes.js'
import { negocio } from '../src/data/negocio.js'

async function ir(path = '/obrigado') {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push(path)
  await router.isReady()
  const w = mount({ template: '<RouterView />' }, { global: { plugins: [router, createHead()] } })
  await flushPromises()
  return { w, router }
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-10T21:00:00'))
  window.dataLayer = []
  sessionStorage.clear()
})

describe('/obrigado: reforço emocional', () => {
  it('CF-01 confirma o pedido sem narrar o envio nem dar tarefa ao lead', async () => {
    sessionStorage.setItem('bnr_ultima_msg', 'Boa tarde! Quero reservar.')
    const { w } = await ir()
    expect(w.findAll('h1').length).toBe(1)
    expect(w.find('h1').text()).toMatch(/pedido de reserva (foi )?(recebido|registrado)|recebemos/i)
    expect(w.text()).not.toMatch(/falta só enviar|copiar mensagem|Envie a mensagem/i)
    expect(w.text()).not.toContain('Boa tarde! Quero reservar.')
    expect(w.find('textarea').exists()).toBe(false)
    expect(w.findAll('button').some((b) => /copiar/i.test(b.text()))).toBe(false)
    expect(w.find('[data-bloco="confirmacao"] [role="status"]').exists()).toBe(true)
  })

  it('CF-02 tem loop do campo no topo, vídeo POV sem pré-carregar e de 4 a 6 fotos com alt', async () => {
    const { w } = await ir()
    expect(w.find('[data-bloco="confirmacao"] .midia-video--loop').exists()).toBe(true)
    const player = w.find('[data-bloco="video"] video[controls]')
    expect(player.exists()).toBe(true)
    expect(player.attributes('preload')).toBe('none')
    const fotos = w.findAll('[data-bloco="fotos"] img')
    expect(fotos.length).toBeGreaterThanOrEqual(4)
    expect(fotos.length).toBeLessThanOrEqual(6)
    for (const f of fotos) expect(f.attributes('alt')).toBeTruthy()
  })

  it('CF-03 mostra a nota do Google e oculta depoimentos enquanto a lista está vazia', async () => {
    const { w } = await ir()
    expect(w.find('[data-bloco="prova"]').text()).toMatch(/4,8 no Google/)
    expect(w.find('[data-bloco="depoimentos"]').exists()).toBe(false)
  })

  it('CF-04 diz o que acontece depois e o que levar, sem repetir o passo de enviar', async () => {
    const { w } = await ir()
    const depois = w.find('[data-bloco="depois"]').text()
    expect(depois).toMatch(/horário comercial|responde/i)
    expect(depois).toMatch(/sem sinal|não cobramos sinal/i)
    expect(w.find('[data-bloco="prepare"]').text()).toMatch(/sapato fechado/i)
  })

  it('CF-05 mapa e rota usam exatamente o pino oficial de Como chegar', async () => {
    const { w } = await ir()
    const hrefs = w.findAll('[data-bloco="prepare"] a').map((a) => a.attributes('href'))
    expect(hrefs).toContain(negocio.mapas.google)
    expect(hrefs).toContain(negocio.mapas.waze)
    const todos = w.findAll('a').map((a) => a.attributes('href') || '')
    expect(todos.some((h) => /maps.*[?&]q=.*(Pedro|Paulo|7997)|destination=|geo:/i.test(h))).toBe(false)
    expect(todos.some((h) => /waze\.com/.test(h) && h !== negocio.mapas.waze)).toBe(false)
    expect(w.find('[data-bloco="prepare"]').text()).toContain('Av. Pedro Paulo, 7997')
  })

  it('CF-06 FAQ curto com 3 perguntas nativas (details)', async () => {
    const { w } = await ir()
    const itens = w.findAll('[data-bloco="faq"] details')
    expect(itens.length).toBe(3)
    const txt = w.find('[data-bloco="faq"]').text()
    expect(txt).toMatch(/chuva/i)
    expect(txt).toMatch(/idade/i)
    expect(txt).toMatch(/incluso/i)
  })

  it('CF-07 compartilhar com o grupo abre o WhatsApp sem dados do lead', async () => {
    sessionStorage.setItem('bnr_ultima_msg', 'Meu nome é Maria. Dia: dom, 03/01.')
    const { w } = await ir()
    const a = w.find('[data-bloco="compartilhar"] a')
    const href = a.attributes('href')
    expect(href).toMatch(/^https:\/\/wa\.me\/\?text=/)
    const texto = decodeURIComponent(href.split('text=')[1])
    expect(texto).not.toMatch(/Maria|03\/01/)
    expect(texto).toMatch(/Batalha no Rancho/)
    expect(a.attributes('rel')).toMatch(/noopener/)
  })

  it('CF-08 dispara o evento obrigado_visto sem dados pessoais', async () => {
    sessionStorage.setItem('bnr_ultima_msg', 'Meu nome é Maria')
    await ir()
    const ev = window.dataLayer.filter((e) => e.event === 'obrigado_visto')
    expect(ev.length).toBe(1)
    expect(JSON.stringify(ev[0])).not.toMatch(/Maria/)
  })

  it('CI-01 acesso direto ou storage bloqueado renderiza a mesma página sem erro', async () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqueado') })
    const { w } = await ir()
    spy.mockRestore()
    expect(w.find('h1').exists()).toBe(true)
    expect(w.find('[data-bloco="video"]').exists()).toBe(true)
  })

  it('CI-02 sem valor em reais e sem marcadores internos', async () => {
    const { w } = await ir()
    expect(w.text()).not.toMatch(/R\$ ?\d/)
    expect(w.text()).not.toMatch(/tempo (é )?livre|livre até|tempo aberto|sem outro jogo/i)
    expect(w.text()).not.toMatch(/\bCF-\d|\bCI-\d|\bTODO\b|lorem/)
  })

  it('CI-03 com movimento reduzido o loop vira imagem estática', async () => {
    const orig = window.matchMedia
    window.matchMedia = (q) => ({ matches: /reduce/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })
    const { w } = await ir()
    window.matchMedia = orig
    expect(w.find('[data-bloco="confirmacao"] video[autoplay]').exists()).toBe(false)
  })

  it('CI-04 hierarquia de títulos e sem violações no axe', async () => {
    const { w } = await ir()
    expect(w.findAll('h1').length).toBe(1)
    expect(w.findAll('h2').length).toBeGreaterThanOrEqual(3)
    expect(w.findAll('h3').length > 0 && w.findAll('h2').length === 0).toBe(false)
    document.body.appendChild(w.element)
    const r = await axe.run(w.element, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })
    w.element.remove()
    expect(r.violations.map((v) => v.id)).toEqual([])
  }, 30000)
})

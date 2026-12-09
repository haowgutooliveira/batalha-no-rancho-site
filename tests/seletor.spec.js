import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { vi, beforeEach, afterEach } from 'vitest'
import ReservaSeletor from '../src/components/ReservaSeletor.vue'
import { useReserva } from '../src/composables/useReserva.js'
import { feriados } from '../src/data/feriados.js'
import { montarMensagem, montarUrl } from '../src/lib/whatsapp.js'

async function montar() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: { template: '<div/>' } }, { path: '/obrigado', component: { template: '<div/>' } }],
  })
  router.push('/')
  await router.isReady()
  useReserva().abrir('topo')
  const w = mount(ReservaSeletor, { global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return { w, router }
}

const dias = (w) => w.findAll('input[name="dia"]')
const pessoas = (w) => w.findAll('input[name="pessoas"]')
const btnAbrir = (w) => w.findAll('button').find((b) => b.text() === 'Abrir WhatsApp')
const escolher = async (w, grupo, idx) => {
  const el = grupo(w)[idx]
  await el.setValue(true)
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-10T21:00:00'))
  window.dataLayer = []
  window.open = vi.fn()
  sessionStorage.clear()
  useReserva().fechar()
})
afterEach(() => {
  vi.useRealTimers()
  document.body.innerHTML = ''
})

describe('ReservaSeletor', () => {
  it('CF-09 só oferece dias de jogo: quinta à noite começa no sábado', async () => {
    const { w } = await montar()
    const v = dias(w).map((i) => i.element.value)
    expect(v[0]).toBe('2026-12-12')
    expect(v).not.toContain('2026-12-11')
    expect(v.length).toBe(6)
  })
  it('CI-01 nenhuma opção cai em dia de semana comum (só fim de semana ou feriado da lista)', async () => {
    const { w } = await montar()
    for (const i of dias(w)) {
      const dow = new Date(`${i.element.value}T12:00:00`).getDay()
      const ehFeriado = feriados.some((f) => f.data === i.element.value)
      expect(dow === 0 || dow === 6 || ehFeriado).toBe(true)
    }
  })
  it('CF-09 oferece 2 a 10 pessoas e "Mais de 10"', async () => {
    const { w } = await montar()
    expect(pessoas(w).map((i) => i.element.value)).toEqual(['2', '3', '4', '5', '6', '7', '8', '9', '10', 'mais'])
  })
  it('CF-09 começa com "Abrir WhatsApp" desabilitado até escolher dia e pessoas', async () => {
    const { w } = await montar()
    expect(btnAbrir(w).attributes('disabled')).toBeDefined()
  })
  it('CF-09 fluxo completo: abre o WhatsApp com a mensagem esperada e vai para /obrigado', async () => {
    const { w, router } = await montar()
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 2) // 4 pessoas
    expect(w.text()).toContain('Dia: sáb, 12/12')
    expect(btnAbrir(w).attributes('disabled')).toBeUndefined()
    await btnAbrir(w).trigger('click')
    await flushPromises()
    const msg = montarMensagem({ origem: null, dia: 'sáb, 12/12', pessoas: 4, temMenor: false, idades: '' })
    expect(window.open).toHaveBeenCalledWith(montarUrl(msg), '_blank', 'noopener')
    expect(router.currentRoute.value.path).toBe('/obrigado')
    expect(window.dataLayer).toContainEqual(expect.objectContaining({ event: 'seletor_concluido', pessoas: 4, tem_menor: false }))
  })
  it('CF-09 a prévia mostra a mensagem que será enviada', async () => {
    const { w } = await montar()
    await escolher(w, dias, 1)
    await escolher(w, pessoas, 0)
    expect(w.find('[data-testid="previa"]').text()).toContain('dom, 13/12')
    expect(w.find('[data-testid="previa"]').text()).toContain('2 pessoas')
  })
  it('CF-09 "Prefiro só abrir o WhatsApp" abre direto com a mensagem padrão', async () => {
    const { w } = await montar()
    const link = w.findAll('button').find((b) => /Prefiro só abrir o WhatsApp/.test(b.text()))
    await link.trigger('click')
    expect(window.open).toHaveBeenCalledWith(
      montarUrl(montarMensagem({ origem: null })),
      '_blank',
      'noopener',
    )
  })
  it('CF-09 a origem do anúncio (?p=) vai na mensagem', async () => {
    sessionStorage.setItem('bnr_origem', 'casal')
    const { w } = await montar()
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 0)
    expect(w.find('[data-testid="previa"]').text()).toContain('Duelo de Casais')
  })
  it('CF-09 Esc/fechar atualiza o estado e devolve o foco ao botão que abriu', async () => {
    const gatilho = document.createElement('button')
    document.body.appendChild(gatilho)
    gatilho.focus()
    const { w } = await montar()
    w.find('dialog').element.dispatchEvent(new Event('close'))
    await flushPromises()
    expect(useReserva().aberto.value).toBe(false)
    expect(document.activeElement).toBe(gatilho)
  })
  it('CI-02 "Mais de 10" explica a divisão em dois jogos e bloqueia o envio', async () => {
    const { w } = await montar()
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 9)
    expect(w.find('[role="alert"]').text()).toMatch(/dois jogos/i)
    expect(btnAbrir(w).attributes('disabled')).toBeDefined()
  })
  it('CI-03 menor sem idade bloqueia e explica; com idade libera', async () => {
    const { w } = await montar()
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 2)
    await w.find('input[name="menor"][value="sim"]').setValue(true)
    expect(w.find('[role="alert"]').text()).toMatch(/idade/i)
    expect(btnAbrir(w).attributes('disabled')).toBeDefined()
    await w.find('input[name="idades"]').setValue('9 e 12')
    expect(btnAbrir(w).attributes('disabled')).toBeUndefined()
    await btnAbrir(w).trigger('click')
    expect(window.open.mock.calls[0][0]).toContain(encodeURIComponent('9 e 12'))
  })
  it('CI-04 após abrir, oferece copiar a mensagem e mostra o número em texto', async () => {
    const { w } = await montar()
    expect(w.text()).toContain('+55 12 99636-7882')
    expect(w.findAll('button').some((b) => /Copiar mensagem/.test(b.text()))).toBe(true)
  })
  it('CI-05 sem clipboard, mostra o texto selecionável com aviso', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true })
    const { w } = await montar()
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 0)
    await w.findAll('button').find((b) => /Copiar mensagem/.test(b.text())).trigger('click')
    await flushPromises()
    expect(w.find('[role="status"]').text()).toMatch(/selecione o texto/i)
    expect(w.find('textarea[readonly]').exists()).toBe(true)
  })
  it('CF-09 com clipboard disponível confirma que copiou', async () => {
    const writeText = vi.fn().mockResolvedValue()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const { w } = await montar()
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 0)
    await w.findAll('button').find((b) => /Copiar mensagem/.test(b.text())).trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalled()
    expect(w.find('[role="status"]').text()).toMatch(/copiada/i)
  })
})

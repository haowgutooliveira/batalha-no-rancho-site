import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { vi, beforeEach, afterEach } from 'vitest'
import ReservaSeletor from '../src/components/ReservaSeletor.vue'
import { useReserva } from '../src/composables/useReserva.js'
import { feriados } from '../src/data/feriados.js'
import { montarMensagem, montarUrl } from '../src/lib/whatsapp.js'
import axe from 'axe-core'

async function montar() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: { template: '<div/>' } }, { path: '/obrigado', component: { template: '<div/>' } }, { path: '/privacidade', component: { template: '<div/>' } }],
  })
  router.push('/')
  await router.isReady()
  useReserva().abrir('topo')
  const w = mount(ReservaSeletor, { global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return { w, router }
}

const dias = (w) => w.findAll('input[name="dia"]:not([value="outra"])')
const chipOutra = (w) => w.find('input[name="dia"][value="outra"]')
const campoData = (w) => w.find('input[name="outra-data"]')
const escolherData = async (w, iso) => {
  await chipOutra(w).setValue(true)
  await campoData(w).setValue(iso)
}
const pessoas = (w) => w.findAll('input[name="pessoas"]')
const btnAbrir = (w) => w.findAll('button').find((b) => b.text() === 'Abrir WhatsApp')
const campo = (w, nome) => w.find(`input[name="${nome}"]`)
const preencherContato = async (w, { nome = 'Maria Silva', whatsapp = '(12) 99636-7882', aceite = true } = {}) => {
  await campo(w, 'nome').setValue(nome)
  await campo(w, 'whatsapp').setValue(whatsapp)
  if (aceite) await campo(w, 'aceite').setValue(true)
}
const preencherTudo = async (w, idxPessoas = 2) => {
  await escolher(w, dias, 0)
  await escolher(w, pessoas, idxPessoas)
  await preencherContato(w)
}
const abaFalsa = () => ({ location: { href: '' }, close: vi.fn(), opener: {} })
const supabaseOk = () => vi.fn().mockResolvedValue({ ok: true, status: 201 })
const escolher = async (w, grupo, idx) => {
  const el = grupo(w)[idx]
  await el.setValue(true)
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-10T21:00:00'))
  window.dataLayer = []
  window.open = vi.fn(() => abaFalsa())
  vi.stubEnv('VITE_SUPABASE_URL', 'https://abc.supabase.co')
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'anon-teste')
  vi.stubGlobal('fetch', supabaseOk())
  sessionStorage.clear()
  useReserva().fechar()
})
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.useRealTimers()
  document.body.innerHTML = ''
})

describe('ReservaSeletor', () => {
  it('CF-07 só oferece dias de jogo: quinta à noite começa na sexta', async () => {
    const { w } = await montar()
    const v = dias(w).map((i) => i.element.value)
    expect(v.slice(0, 3)).toEqual(['2026-12-11', '2026-12-12', '2026-12-13'])
    expect(v).not.toContain('2026-12-10')
    expect(v.length).toBe(6)
  })
  it('CI-01 nenhuma opção cai em dia de semana comum (só sexta a domingo ou feriado da lista)', async () => {
    const { w } = await montar()
    for (const i of dias(w)) {
      const dow = new Date(`${i.element.value}T12:00:00`).getDay()
      const ehFeriado = feriados.some((f) => f.data === i.element.value)
      expect(dow === 0 || dow === 5 || dow === 6 || ehFeriado).toBe(true)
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
  it('CF-06 fluxo completo: abre a aba no clique, salva o lead e só então manda para o WhatsApp e /obrigado', async () => {
    const { w, router } = await montar()
    const aba = abaFalsa()
    window.open = vi.fn(() => aba)
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 2) // 4 pessoas
    expect(w.text()).toContain('Dia: sex, 11/12')
    expect(btnAbrir(w).attributes('disabled')).toBeDefined() // falta contato
    await preencherContato(w)
    expect(btnAbrir(w).attributes('disabled')).toBeUndefined()
    await btnAbrir(w).trigger('click')
    await flushPromises()
    const msg = montarMensagem({ origem: null, dia: 'sex, 11/12', pessoas: 4, temMenor: false, idades: '' })
    expect(window.open).toHaveBeenCalledWith('about:blank', '_blank')
    expect(aba.opener).toBeNull()
    expect(aba.location.href).toBe(montarUrl(msg))
    expect(router.currentRoute.value.path).toBe('/obrigado')
    expect(window.dataLayer).toContainEqual(expect.objectContaining({ event: 'seletor_concluido', pessoas: 4, tem_menor: false }))
  })
  it('CF-06 grava o lead no Supabase com contato, reserva, mensagem e consentimento antes do redirecionamento', async () => {
    const f = supabaseOk()
    vi.stubGlobal('fetch', f)
    const aba = abaFalsa()
    window.open = vi.fn(() => aba)
    sessionStorage.setItem('bnr_origem', 'turma')
    const { w } = await montar()
    await preencherTudo(w)
    f.mockImplementationOnce(async () => {
      expect(aba.location.href).toBe('') // ainda não redirecionou
      return { ok: true, status: 201 }
    })
    await btnAbrir(w).trigger('click')
    await flushPromises()
    expect(f).toHaveBeenCalledTimes(1)
    const [url, init] = f.mock.calls[0]
    expect(url).toBe('https://abc.supabase.co/rest/v1/leads')
    const lead = JSON.parse(init.body)
    expect(lead).toMatchObject({ nome: 'Maria Silva', whatsapp: '12996367882', dia: '2026-12-11', pessoas: 4, tem_menor: false, origem: 'turma', pagina: '/' })
    expect(lead.mensagem).toContain('anúncio da turma')
    expect(new Date(lead.consentimento_em).getTime()).not.toBeNaN()
  })
  it('CF-05 mostra Nome, WhatsApp e o aceite obrigatório', async () => {
    const { w } = await montar()
    expect(campo(w, 'nome').exists()).toBe(true)
    expect(campo(w, 'whatsapp').attributes('type')).toBe('tel')
    expect(campo(w, 'aceite').attributes('type')).toBe('checkbox')
    expect(w.text()).toMatch(/privacidade/i)
  })
  it('CF-09 a prévia mostra a mensagem que será enviada', async () => {
    const { w } = await montar()
    await escolher(w, dias, 1)
    await escolher(w, pessoas, 0)
    expect(w.find('[data-testid="previa"]').text()).toContain('sáb, 12/12')
    expect(w.find('[data-testid="previa"]').text()).toContain('2 pessoas')
  })
  it('CI-07 o atalho "Prefiro só abrir o WhatsApp" não existe mais', async () => {
    const { w } = await montar()
    expect(w.findAll('button').some((b) => /Prefiro só abrir/.test(b.text()))).toBe(false)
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
    await preencherContato(w)
    expect(btnAbrir(w).attributes('disabled')).toBeUndefined()
    const aba = abaFalsa()
    window.open = vi.fn(() => aba)
    await btnAbrir(w).trigger('click')
    await flushPromises()
    expect(aba.location.href).toContain(encodeURIComponent('9 e 12'))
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
  it('CI-04 contato inválido mostra erro inline por campo e mantém o botão desabilitado', async () => {
    const { w } = await montar()
    await escolher(w, dias, 0)
    await escolher(w, pessoas, 2)
    await preencherContato(w, { nome: 'A', whatsapp: '99636-7882', aceite: false })
    expect(w.find('[data-erro="nome"]').exists()).toBe(true)
    expect(w.find('[data-erro="whatsapp"]').text()).toMatch(/DDD/)
    expect(btnAbrir(w).attributes('disabled')).toBeDefined()
    await campo(w, 'nome').setValue('Maria')
    await campo(w, 'whatsapp').setValue('12996367882')
    expect(btnAbrir(w).attributes('disabled')).toBeDefined() // falta o aceite
    await campo(w, 'aceite').setValue(true)
    expect(btnAbrir(w).attributes('disabled')).toBeUndefined()
  })
  it('CF-06 enquanto salva o botão mostra "Salvando…" e fica desabilitado', async () => {
    let liberar
    vi.stubGlobal('fetch', vi.fn(() => new Promise((res) => { liberar = res })))
    const { w } = await montar()
    await preencherTudo(w)
    await btnAbrir(w).trigger('click')
    const salvando = w.findAll('button').find((b) => /Salvando/.test(b.text()))
    expect(salvando.attributes('disabled')).toBeDefined()
    liberar({ ok: true, status: 201 })
    await flushPromises()
  })
  it('CI-03 clique duplo ou simultâneo grava um único lead e abre uma única aba', async () => {
    let liberar
    const f = vi.fn(() => new Promise((res) => { liberar = res }))
    vi.stubGlobal('fetch', f)
    const { w } = await montar()
    await preencherTudo(w)
    const b = btnAbrir(w)
    await b.trigger('click')
    await b.trigger('click')
    liberar({ ok: true, status: 201 })
    await flushPromises()
    expect(f).toHaveBeenCalledTimes(1)
    expect(window.open).toHaveBeenCalledTimes(1)
  })
  it('CI-01 falha no Supabase: não abre o WhatsApp, fecha a aba, mostra erro com o telefone e preserva os campos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    const aba = abaFalsa()
    window.open = vi.fn(() => aba)
    const { w, router } = await montar()
    await preencherTudo(w)
    await btnAbrir(w).trigger('click')
    await flushPromises()
    expect(aba.location.href).toBe('')
    expect(aba.close).toHaveBeenCalled()
    expect(router.currentRoute.value.path).toBe('/')
    expect(window.dataLayer.some((e) => e.event === 'seletor_concluido')).toBe(false)
    expect(w.find('[role="alert"]').text()).toMatch(/não conseguimos salvar/i)
    expect(w.find('[role="alert"]').text()).toContain('+55 12 99636-7882')
    expect(campo(w, 'nome').element.value).toBe('Maria Silva')
    expect(w.findAll('button').some((b) => /Tentar de novo/.test(b.text()))).toBe(true)
  })
  it('CI-01 "Tentar de novo" salva de novo e, dando certo, segue para o WhatsApp', async () => {
    const f = vi.fn().mockRejectedValueOnce(new TypeError('Failed to fetch')).mockResolvedValue({ ok: true, status: 201 })
    vi.stubGlobal('fetch', f)
    const { w, router } = await montar()
    await preencherTudo(w)
    await btnAbrir(w).trigger('click')
    await flushPromises()
    await w.findAll('button').find((b) => /Tentar de novo/.test(b.text())).trigger('click')
    await flushPromises()
    expect(f).toHaveBeenCalledTimes(2)
    expect(router.currentRoute.value.path).toBe('/obrigado')
  })
  it('CI-05 popup bloqueado: salva, não navega e oferece o link do WhatsApp', async () => {
    window.open = vi.fn(() => null)
    const f = supabaseOk()
    vi.stubGlobal('fetch', f)
    const { w, router } = await montar()
    await preencherTudo(w)
    await btnAbrir(w).trigger('click')
    await flushPromises()
    expect(f).toHaveBeenCalledTimes(1)
    expect(router.currentRoute.value.path).toBe('/')
    const link = w.find('a[data-testid="link-whatsapp"]')
    expect(link.attributes('href')).toMatch(/^https:\/\/wa\.me\/5512996367882\?text=/)
  })
  it('CI-06 sem as variáveis do Supabase mostra erro e não abre o WhatsApp', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '')
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', '')
    const f = vi.fn()
    vi.stubGlobal('fetch', f)
    const aba = abaFalsa()
    window.open = vi.fn(() => aba)
    const { w, router } = await montar()
    await preencherTudo(w)
    await btnAbrir(w).trigger('click')
    await flushPromises()
    expect(f).not.toHaveBeenCalled()
    expect(aba.location.href).toBe('')
    expect(router.currentRoute.value.path).toBe('/')
    expect(w.find('[role="alert"]').text()).toMatch(/não conseguimos salvar/i)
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


describe('ReservaSeletor: Outra data (hoje simulado: qui 10/12/2026, 21h)', () => {
  it('CF-01 mostra o chip "Outra data" e só revela o campo de data ao marcá-lo', async () => {
    const { w } = await montar()
    expect(chipOutra(w).exists()).toBe(true)
    expect(w.text()).toContain('Outra data')
    expect(campoData(w).exists()).toBe(false)
    await chipOutra(w).setValue(true)
    expect(campoData(w).exists()).toBe(true)
  })
  it('CF-07 o campo tem rótulo, min = hoje e max = hoje + 12 meses', async () => {
    const { w } = await montar()
    await chipOutra(w).setValue(true)
    const el = campoData(w)
    expect(el.attributes('type')).toBe('date')
    expect(el.attributes('min')).toBe('2026-12-11') // 21h: hoje já passou do fechamento
    expect(el.attributes('max')).toBe('2027-12-10')
    expect(w.find(`label[for="${el.attributes('id')}"]`).exists()).toBe(true)
  })
  it('CF-02 data livre em dia aberto: sem aviso, mensagem sem "a confirmar" e botão habilitado', async () => {
    const { w } = await montar()
    await escolherData(w, '2027-01-08') // sexta
    await escolher(w, pessoas, 2)
    await preencherContato(w)
    const previa = w.find('[data-testid="previa"]').text()
    expect(previa).toContain('Dia: sex, 08/01.')
    expect(previa).not.toContain('a confirmar')
    expect(w.find('[data-testid="aviso-data"]').exists()).toBe(false)
    expect(btnAbrir(w).attributes('disabled')).toBeUndefined()
  })
  it('CF-03 data livre de segunda a quinta: aviso, "(a confirmar)" na mensagem e reserva permitida', async () => {
    const { w } = await montar()
    await escolherData(w, '2027-01-12') // terça
    await escolher(w, pessoas, 2)
    await preencherContato(w)
    expect(w.find('[data-testid="aviso-data"]').text()).toMatch(/confirma pelo WhatsApp/)
    expect(w.find('[data-testid="previa"]').text()).toContain('Dia: ter, 12/01 (a confirmar).')
    expect(btnAbrir(w).attributes('disabled')).toBeUndefined()
  })
  it('CF-04 o lead salvo leva a data livre em `dia` e o "(a confirmar)" na mensagem', async () => {
    const f = supabaseOk()
    vi.stubGlobal('fetch', f)
    const { w } = await montar()
    await escolherData(w, '2027-01-12')
    await escolher(w, pessoas, 2)
    await preencherContato(w)
    await btnAbrir(w).trigger('click')
    await flushPromises()
    const lead = JSON.parse(f.mock.calls[0][1].body)
    expect(lead.dia).toBe('2027-01-12')
    expect(lead.mensagem).toContain('Dia: ter, 12/01 (a confirmar).')
  })
  it('CF-05 os 6 botões continuam: escolher um esconde o campo de data', async () => {
    const { w } = await montar()
    expect(dias(w).length).toBe(6)
    await chipOutra(w).setValue(true)
    await dias(w)[1].setValue(true)
    expect(campoData(w).exists()).toBe(false)
    expect(w.find('[data-testid="previa"]').text()).toContain('sáb, 12/12')
  })
  it('CF-06 alternância: botão, outra data, botão; a data livre é limpa e vale a última escolha', async () => {
    const { w } = await montar()
    await escolherData(w, '2027-01-12')
    expect(w.find('[data-testid="previa"]').text()).toContain('12/01')
    await dias(w)[0].setValue(true)
    expect(w.find('[data-testid="previa"]').text()).toContain('sex, 11/12')
    expect(w.find('[data-testid="previa"]').text()).not.toContain('12/01')
    await chipOutra(w).setValue(true)
    expect(campoData(w).element.value).toBe('')
    expect(w.find('[data-testid="previa"]').text()).not.toContain('Dia:')
  })
  it('CI-01 marcou "Outra data" sem escolher: sem erro, botão desabilitado', async () => {
    const { w } = await montar()
    await chipOutra(w).setValue(true)
    await escolher(w, pessoas, 2)
    await preencherContato(w)
    expect(w.find('[data-testid="erro-data"]').exists()).toBe(false)
    expect(btnAbrir(w).attributes('disabled')).toBeDefined()
  })
  it.each([
    ['CI-02 data passada', '2026-12-01', /a partir de hoje/],
    ['CI-03 hoje depois das 16h', '2026-12-10', /a partir de hoje/],
    ['CI-04 além de 12 meses', '2027-12-11', /12 meses/],
    ['CI-05 dia fechado (01/01)', '2027-01-01', /não abrimos/],
  ])('%s: mostra erro e mantém o botão desabilitado', async (_n, iso, msg) => {
    const { w } = await montar()
    await escolherData(w, iso)
    await escolher(w, pessoas, 2)
    await preencherContato(w)
    expect(w.find('[data-testid="erro-data"]').text()).toMatch(msg)
    expect(btnAbrir(w).attributes('disabled')).toBeDefined()
  })
  it('CI-06 data incompleta ou inválida: botão desabilitado', async () => {
    const { w } = await montar()
    await escolherData(w, '2027-02-30')
    await escolher(w, pessoas, 2)
    await preencherContato(w)
    expect(btnAbrir(w).attributes('disabled')).toBeDefined()
  })
  it('CF-07 o modal com o campo aberto não tem violações de acessibilidade (axe)', async () => {
    const { w } = await montar()
    await chipOutra(w).setValue(true)
    await campoData(w).setValue('2027-01-12')
    const r = await axe.run(w.element, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })
    expect(r.violations.map((v) => v.id)).toEqual([])
  })
})

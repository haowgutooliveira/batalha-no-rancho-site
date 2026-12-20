import { vi, afterEach } from 'vitest'
import { montarLead, salvarLead, validarContato, normalizarWhatsapp, mascararWhatsapp } from '../src/lib/leads.js'

const form = {
  nome: '  Maria Silva ',
  whatsapp: '(12) 99636-7882',
  dia: '2026-12-12',
  pessoas: 4,
  temMenor: true,
  idades: '9 e 12',
  origem: 'casal',
  mensagem: 'Oi! Quero reservar.',
  search: '?p=casal&utm_source=meta&utm_medium=cpc&utm_campaign=duelo&utm_content=v1&utm_term=jordao&fbclid=ABC123',
  pagina: '/reservar',
  agora: new Date('2026-12-12T15:00:00Z'),
}
const cfg = { url: 'https://abc.supabase.co', chave: 'anon-teste' }

afterEach(() => vi.useRealTimers())

describe('leads: montarLead', () => {
  it('CF-28 "mais de 10" grava pessoas = 10 (limite do banco) e a mensagem guarda o texto real', () => {
    const l = montarLead({ ...form, pessoas: 'mais', mensagem: 'Somos mais de 10 pessoas.' })
    expect(l.pessoas).toBe(10)
    expect(l.mensagem).toContain('mais de 10')
  })
  it('CF-02 junta formulário, origem, UTMs, página, mensagem e consentimento', () => {
    expect(montarLead(form)).toEqual({
      nome: 'Maria Silva',
      whatsapp: '12996367882',
      dia: '2026-12-12',
      pessoas: 4,
      tem_menor: true,
      idades: '9 e 12',
      origem: 'casal',
      mensagem: 'Oi! Quero reservar.',
      utm_source: 'meta',
      utm_medium: 'cpc',
      utm_campaign: 'duelo',
      utm_content: 'v1',
      utm_term: 'jordao',
      fbclid: 'ABC123',
      pagina: '/reservar',
      consentimento_em: '2026-12-12T15:00:00.000Z',
    })
  })
  it('CF-02 sem menores, idades vai nulo; sem UTMs e sem origem, os campos vão nulos', () => {
    const l = montarLead({ ...form, temMenor: false, origem: null, search: '' })
    expect(l.idades).toBeNull()
    expect(l.tem_menor).toBe(false)
    expect(l.origem).toBeNull()
    expect(l.utm_source).toBeNull()
    expect(l.fbclid).toBeNull()
  })
  it('CF-02 normalizarWhatsapp guarda só dígitos e tira o 55 do país', () => {
    expect(normalizarWhatsapp('+55 (12) 99636-7882')).toBe('12996367882')
    expect(normalizarWhatsapp('12 3333-4444')).toBe('1233334444')
  })
})

describe('leads: validarContato', () => {
  const ok = { nome: 'Maria Silva', whatsapp: '(12) 99636-7882', aceite: true }
  it('CF-04 aceita contato válido (celular com 9 dígitos ou fixo com 8)', () => {
    expect(validarContato(ok)).toEqual({ ok: true, erros: {} })
    expect(validarContato({ ...ok, whatsapp: '12 3333-4444' }).ok).toBe(true)
  })
  it('CI-04 nome vazio ou de uma letra é rejeitado', () => {
    expect(validarContato({ ...ok, nome: '  ' }).erros.nome).toBeTruthy()
    expect(validarContato({ ...ok, nome: 'A' }).erros.nome).toBeTruthy()
  })
  it('CI-04 WhatsApp sem DDD ou curto demais é rejeitado com orientação', () => {
    expect(validarContato({ ...ok, whatsapp: '99636-7882' }).erros.whatsapp).toMatch(/DDD/)
    expect(validarContato({ ...ok, whatsapp: '' }).erros.whatsapp).toBeTruthy()
  })
  it('CI-04 sem aceite bloqueia', () => {
    const r = validarContato({ ...ok, aceite: false })
    expect(r.ok).toBe(false)
    expect(r.erros.aceite).toBeTruthy()
  })
})

describe('leads: salvarLead', () => {
  const lead = montarLead(form)

  it('CF-03 faz POST no PostgREST com apikey, Bearer e Prefer return=minimal', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, status: 201 })
    const r = await salvarLead(lead, { ...cfg, fetchImpl })
    expect(r).toEqual({ ok: true })
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe('https://abc.supabase.co/rest/v1/leads')
    expect(init.method).toBe('POST')
    expect(init.headers).toMatchObject({
      apikey: 'anon-teste',
      Authorization: 'Bearer anon-teste',
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    })
    expect(JSON.parse(init.body)).toEqual(lead)
  })
  it('CF-03 aceita URL com barra no fim sem duplicar', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, status: 201 })
    await salvarLead(lead, { ...cfg, url: 'https://abc.supabase.co/', fetchImpl })
    expect(fetchImpl.mock.calls[0][0]).toBe('https://abc.supabase.co/rest/v1/leads')
  })
  it('CI-01 resposta de erro do servidor (500/400) vira {ok:false} sem lançar', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 500 })
    expect(await salvarLead(lead, { ...cfg, fetchImpl })).toEqual({ ok: false, motivo: 'http' })
  })
  it('CI-01 falha de rede vira {ok:false} sem lançar', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    expect(await salvarLead(lead, { ...cfg, fetchImpl })).toEqual({ ok: false, motivo: 'rede' })
  })
  it('CI-02 sem resposta em 8 s aborta e conta como falha por tempo', async () => {
    vi.useFakeTimers()
    const fetchImpl = vi.fn((_u, { signal }) => new Promise((_res, rej) => signal.addEventListener('abort', () => rej(new DOMException('abort', 'AbortError')))))
    const p = salvarLead(lead, { ...cfg, fetchImpl })
    await vi.advanceTimersByTimeAsync(8000)
    expect(await p).toEqual({ ok: false, motivo: 'timeout' })
  })
  it('CI-06 sem URL ou chave configuradas não chama o fetch', async () => {
    const fetchImpl = vi.fn()
    expect(await salvarLead(lead, { url: '', chave: '', fetchImpl })).toEqual({ ok: false, motivo: 'config' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })
})

describe('mascararWhatsapp: máscara de telefone (DD) 9XXXX-XXXX', () => {
  it.each([
    ['', ''],
    ['1', '(1'],
    ['12', '(12'],
    ['129', '(12) 9'],
    ['1299636', '(12) 9963-6'],
    ['1299636788', '(12) 9963-6788'],
    ['12996367882', '(12) 99636-7882'],
  ])('CF-18 formata %s como %s', (entrada, saida) => {
    expect(mascararWhatsapp(entrada)).toBe(saida)
  })
  it('CF-18 descarta letras e símbolos e limita a 11 dígitos', () => {
    expect(mascararWhatsapp('abc')).toBe('')
    expect(mascararWhatsapp('(12) 99636-7882')).toBe('(12) 99636-7882')
    expect(mascararWhatsapp('12a99636x7882999')).toBe('(12) 99636-7882')
  })
  it('CF-18 colar com +55 tira o código do país', () => {
    expect(mascararWhatsapp('+55 12 99636-7882')).toBe('(12) 99636-7882')
    expect(mascararWhatsapp('5512996367882')).toBe('(12) 99636-7882')
  })
  it('CF-18 o valor mascarado continua passando pela validação e vira só dígitos no lead', () => {
    expect(validarContato({ nome: 'Maria', whatsapp: mascararWhatsapp('12996367882'), aceite: true }).ok).toBe(true)
    expect(normalizarWhatsapp(mascararWhatsapp('12996367882'))).toBe('12996367882')
  })
})

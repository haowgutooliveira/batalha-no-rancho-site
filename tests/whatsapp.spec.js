import { montarMensagem, montarUrl, validarReserva } from '../src/lib/whatsapp.js'

describe('whatsapp: mensagem', () => {
  const base = { dia: 'sáb, 12/12', pessoas: 4, temMenor: false, idades: '' }

  it('CF-03 sem origem usa a abertura padrão e leva dia e pessoas', () => {
    const m = montarMensagem({ ...base })
    expect(m).toContain('Quero reservar um horário no Batalha no Rancho')
    expect(m).toContain('sáb, 12/12')
    expect(m).toContain('4 pessoas')
    expect(m).toContain('Quais horários estão livres?')
  })
  it('CF-03 cada origem muda só a abertura', () => {
    expect(montarMensagem({ ...base, origem: 'casal' })).toContain('Duelo de Casais')
    expect(montarMensagem({ ...base, origem: 'turma' })).toContain('anúncio da turma')
    expect(montarMensagem({ ...base, origem: 'familia' })).toContain('anúncio da família')
  })
  it('CF-03 informa a idade do mais novo quando há menores', () => {
    const m = montarMensagem({ ...base, temMenor: true, idades: '9' })
    expect(m).toContain('menores de 14 anos')
    expect(m).toContain('o mais novo tem 9 anos')
  })
  it('CF-03 se vierem várias idades, usa a menor como a do mais novo', () => {
    expect(montarMensagem({ ...base, temMenor: true, idades: '12 e 9' })).toContain('o mais novo tem 9 anos')
  })
  it('CF-03 URL usa o número e codifica acentos e pontuação', () => {
    const url = montarUrl('Oi! Quero reservar. Quais horários?', '5512996367882')
    expect(url.startsWith('https://wa.me/5512996367882?text=')).toBe(true)
    expect(url).toContain('Oi!%20Quero')
    expect(url).toContain('hor%C3%A1rios%3F')
  })
  it('CF-03 uma pessoa a mais usa singular/plural corretos', () => {
    expect(montarMensagem({ ...base, pessoas: 2 })).toContain('2 pessoas')
  })
})

describe('whatsapp: validação', () => {
  const ok = { dia: '2026-12-12', pessoas: 4, temMenor: false, idades: '' }

  it('aceita reserva válida', () => {
    expect(validarReserva(ok)).toEqual({ ok: true, erros: {} })
  })
  it('CI-01 exige dia', () => {
    expect(validarReserva({ ...ok, dia: '' }).erros.dia).toBeTruthy()
  })
  it('CI-02 pessoas fora de 2–10 são rejeitadas', () => {
    expect(validarReserva({ ...ok, pessoas: 1 }).erros.pessoas).toBeTruthy()
    expect(validarReserva({ ...ok, pessoas: 11 }).erros.pessoas).toBeTruthy()
  })
  it('CI-02 "mais de 10" devolve orientação para dividir em dois jogos', () => {
    const r = validarReserva({ ...ok, pessoas: 'mais' })
    expect(r.ok).toBe(false)
    expect(r.erros.pessoas).toMatch(/dois jogos/i)
  })
  it('CF-16 menor sem idade informada NÃO bloqueia: a equipe qualifica pelo WhatsApp', () => {
    const r = validarReserva({ ...ok, temMenor: true, idades: '  ' })
    expect(r.ok).toBe(true)
    expect(r.erros.idades).toBeUndefined()
  })
  it('CF-16 idade fora da faixa (abaixo de 8, 14 ou mais, ou texto) também não bloqueia o contato', () => {
    for (const idades of ['6', '14', '20', 'abc', '6 e 10']) {
      const r = validarReserva({ ...ok, temMenor: true, idades })
      expect(r.ok, idades).toBe(true)
      expect(r.erros.idades, idades).toBeUndefined()
    }
  })
  it('CF-16 sem idade, a mensagem avisa que há menores e não cita idade', () => {
    const m = montarMensagem({ ...ok, temMenor: true, idades: '' })
    expect(m).toContain('Temos menores de 14 anos.')
    expect(m).not.toContain('mais novo')
  })
  it('CF-16 idade abaixo do mínimo segue na mensagem para a equipe qualificar', () => {
    expect(montarMensagem({ ...ok, temMenor: true, idades: '6' })).toContain('o mais novo tem 6 anos')
  })
})

describe('montarMensagem: dia a confirmar', () => {
  it('acrescenta "(a confirmar)" ao dia quando aConfirmar é verdadeiro', () => {
    const m = montarMensagem({ origem: null, dia: 'ter, 12/01', pessoas: 4, temMenor: false, idades: '', aConfirmar: true })
    expect(m).toContain('Dia: ter, 12/01 (a confirmar).')
  })
  it('sem aConfirmar a mensagem não muda', () => {
    const m = montarMensagem({ origem: null, dia: 'sex, 08/01', pessoas: 4, temMenor: false, idades: '' })
    expect(m).toContain('Dia: sex, 08/01.')
    expect(m).not.toContain('confirmar)')
  })
})

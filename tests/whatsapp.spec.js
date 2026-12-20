import { montarMensagem, montarUrl, validarReserva, saudacao } from '../src/lib/whatsapp.js'

describe('whatsapp: mensagem', () => {
  const base = { dia: 'sáb, 12/12', pessoas: 4, temMenor: false, idades: '' }

  const tarde = new Date('2026-12-20T15:00:00')
  it('CF-01 modelo completo: saudação, nome, pedido, linha em branco, dia, pessoas + pergunta e menores', () => {
    const m = montarMensagem({ nome: 'Maria Silva', dia: 'dom, 03/01', pessoas: 8, temMenor: true, idades: '13', agora: tarde })
    expect(m).toBe(
      [
        'Boa tarde! Meu nome é Maria. Quero reservar um horário no Batalha no Rancho',
        '',
        'Dia: dom, 03/01.',
        'Somos 8 pessoas. Quais horários estão livres?',
        'Temos menores de 14 anos: o mais novo tem 13 anos.',
      ].join('\n'),
    )
  })
  it.each([
    ['04:59', 'Boa noite'],
    ['05:00', 'Bom dia'],
    ['11:59', 'Bom dia'],
    ['12:00', 'Boa tarde'],
    ['17:59', 'Boa tarde'],
    ['18:00', 'Boa noite'],
    ['00:00', 'Boa noite'],
  ])('CF-02 às %s a saudação é "%s"', (hora, texto) => {
    expect(saudacao(new Date(`2026-12-20T${hora}:00`))).toBe(texto)
  })
  it('CF-08 só o primeiro nome entra na mensagem (sobrenome e espaços extras ficam de fora)', () => {
    for (const nome of ['Maria Silva', '  Maria   da Silva Souza ', 'Maria']) {
      expect(montarMensagem({ ...base, nome, agora: tarde }).split('\n')[0]).toBe('Boa tarde! Meu nome é Maria. Quero reservar um horário no Batalha no Rancho')
    }
  })
  it('CF-03 sem nome (ou só espaços) omite "Meu nome é"', () => {
    for (const nome of [undefined, '', '   ']) {
      const m = montarMensagem({ ...base, nome, agora: tarde })
      expect(m.split('\n')[0]).toBe('Boa tarde! Quero reservar um horário no Batalha no Rancho')
    }
  })
  it('CF-04 sem menores não há linha de menores; com menores sem idade só avisa', () => {
    expect(montarMensagem({ ...base, agora: tarde })).not.toContain('menores')
    const m = montarMensagem({ ...base, temMenor: true, idades: '', agora: tarde })
    expect(m.split('\n').pop()).toBe('Temos menores de 14 anos.')
  })
  it('CF-05 a origem do anúncio não aparece na mensagem', () => {
    const m = montarMensagem({ ...base, origem: 'casal', agora: tarde })
    expect(m).not.toMatch(/Duelo de Casais|anúncio|Oi!/)
  })
  it('CF-07 dia a confirmar fica na linha do dia', () => {
    expect(montarMensagem({ ...base, dia: 'ter, 12/01', aConfirmar: true, agora: tarde })).toContain('\nDia: ter, 12/01 (a confirmar).\n')
  })
  it('CI-02 sem dia a linha "Dia" some; sem pessoas fica só a pergunta', () => {
    expect(montarMensagem({ nome: 'Ana', dia: '', pessoas: 4, agora: tarde })).not.toContain('Dia:')
    const so = montarMensagem({ nome: 'Ana', agora: tarde })
    expect(so.split('\n')).toEqual(['Boa tarde! Meu nome é Ana. Quero reservar um horário no Batalha no Rancho', '', 'Quais horários estão livres?'])
  })
  it('CF-03 informa a idade do mais novo quando há menores', () => {
    const m = montarMensagem({ ...base, temMenor: true, idades: '9', agora: tarde })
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
  it('CF-06 a URL do WhatsApp leva as quebras de linha (%0A)', () => {
    const url = montarUrl(montarMensagem({ ...base, agora: tarde }), '5512996367882')
    expect(url).toContain('%0A%0ADia')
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
  it('CF-28 "mais de 10" não bloqueia nem gera erro', () => {
    const r = validarReserva({ ...ok, pessoas: 'mais' })
    expect(r.ok).toBe(true)
    expect(r.erros.pessoas).toBeUndefined()
    expect(r.erros).toEqual({})
  })
  it('CF-28 a mensagem diz "mais de 10 pessoas" quando o grupo passa do máximo', () => {
    const m = montarMensagem({ nome: 'Ana', dia: 'sex, 25/12', pessoas: 'mais', agora: new Date('2026-12-20T15:00:00') })
    expect(m).toContain('Somos mais de 10 pessoas. Quais horários estão livres?')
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

describe('montarMensagem: feriado', () => {
  const b = { nome: 'Ana', dia: 'sex, 25/12', pessoas: 4, temMenor: false, idades: '', agora: new Date('2026-12-20T15:00:00') }
  it('CF-26 feriado aparece na linha do dia, como no botão "Qual dia?"', () => {
    expect(montarMensagem({ ...b, feriado: 'Natal' })).toContain('\nDia: sex, 25/12 (Natal).\n')
  })
  it('CF-27 feriado e dia a confirmar convivem na mesma linha', () => {
    expect(montarMensagem({ ...b, feriado: 'Natal', aConfirmar: true })).toContain('Dia: sex, 25/12 (Natal) (a confirmar).')
  })
  it('CI-11 sem feriado a linha do dia não muda', () => {
    expect(montarMensagem(b)).toContain('\nDia: sex, 25/12.\n')
  })
})

describe('varredura: frases antigas da mensagem', () => {
  it('CI-04 nenhum texto antigo da mensagem sobra no src/', async () => {
    const { readdirSync, readFileSync, statSync } = await import('node:fs')
    const { join } = await import('node:path')
    const arquivos = (dir) =>
      readdirSync(dir).flatMap((n) => {
        const p = join(dir, n)
        return statSync(p).isDirectory() ? arquivos(p) : /\.(vue|js)$/.test(p) ? [p] : []
      })
    for (const f of arquivos('src')) {
      const t = readFileSync(f, 'utf8')
      expect(t, f).not.toMatch(/Oi! (Vi|Quero)/)
      expect(t, f).not.toMatch(/Duelo de Casais e quero reservar/)
    }
  })
})

import { proximosDiasAbertos, proximoJogo, formatarRotulo, validarOutraData } from '../src/lib/datas.js'

const d = (s) => new Date(s) // horário local: 'YYYY-MM-DDTHH:mm:00'

import { feriados, diasFechados } from '../src/data/feriados.js'

describe('datas: dias de jogo', () => {
  it('CF-02 hoje é quinta: aparecem sexta, sábado e domingo, nunca segunda a quinta', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-10T21:00:00'), quantidade: 4 })
    expect(dias.map((x) => x.iso)).toEqual(['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-18'])
  })
  it('CF-02 próximo jogo de quinta à noite é a sexta', () => {
    const p = proximoJogo({ hoje: d('2026-12-10T21:00:00') })
    expect(p.iso).toBe('2026-12-11')
    expect(p.rotulo).toBe('sex, 11/12')
    expect(p.motivo).toBe('sexta')
  })
  it('CF-03 sexta às 15h59 ainda inclui hoje; às 16h01 não', () => {
    expect(proximoJogo({ hoje: d('2026-12-11T15:59:00') }).iso).toBe('2026-12-11')
    expect(proximoJogo({ hoje: d('2026-12-11T16:01:00') }).iso).toBe('2026-12-12')
  })
  it('CF-03 domingo às 16h01 já passou para a próxima sexta', () => {
    expect(proximoJogo({ hoje: d('2026-12-13T16:01:00') }).iso).toBe('2026-12-18')
  })
  it('CF-04 feriado que cai na sexta continua rotulado como feriado', () => {
    const p = proximoJogo({
      hoje: d('2027-03-22T10:00:00'),
      feriados: [{ data: '2027-03-26', nome: 'Sexta-feira Santa' }],
    })
    expect(p).toMatchObject({ iso: '2027-03-26', motivo: 'feriado', nomeFeriado: 'Sexta-feira Santa' })
  })
  it('CI-02 segunda a quinta sem feriado nunca aparecem', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-14T10:00:00'), quantidade: 12 })
    for (const x of dias) {
      const dow = new Date(`${x.iso}T12:00:00`).getDay()
      expect([0, 5, 6]).toContain(dow)
    }
  })
  it('CF-02 feriado em dia de semana entra com o nome', () => {
    const dias = proximosDiasAbertos({
      hoje: d('2026-12-21T10:00:00'),
      quantidade: 3,
      feriados: [{ data: '2026-12-23', nome: 'Feriado de teste' }],
    })
    expect(dias[0]).toMatchObject({ iso: '2026-12-23', motivo: 'feriado', nomeFeriado: 'Feriado de teste' })
    expect(dias[1].iso).toBe('2026-12-25')
  })
  it('CI-01 dia fechado (extra) é removido, mesmo sendo sábado', () => {
    const dias = proximosDiasAbertos({
      hoje: d('2026-12-10T10:00:00'),
      quantidade: 2,
      fechados: ['2026-12-12'],
    })
    expect(dias.map((x) => x.iso)).toEqual(['2026-12-11', '2026-12-13'])
  })
  it('CI-01 sexta em dias fechados também é removida', () => {
    const dias = proximosDiasAbertos({
      hoje: d('2026-12-10T10:00:00'),
      quantidade: 2,
      fechados: ['2026-12-11'],
    })
    expect(dias.map((x) => x.iso)).toEqual(['2026-12-12', '2026-12-13'])
  })
  it('CI-01 dia passado nunca é oferecido', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-13T09:00:00'), quantidade: 1 })
    expect(dias[0].iso).toBe('2026-12-13')
    expect(proximosDiasAbertos({ hoje: d('2026-12-13T18:00:00'), quantidade: 1 })[0].iso).toBe('2026-12-18')
  })
  it('CI-09 sem lista de feriados funciona só com sexta, sábado e domingo', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-14T10:00:00'), quantidade: 3, feriados: undefined })
    expect(dias.map((x) => x.iso)).toEqual(['2026-12-18', '2026-12-19', '2026-12-20'])
  })
  it('formata rótulo curto em português', () => {
    expect(formatarRotulo('2026-12-13')).toBe('dom, 13/12')
  })
  it('CF-02 a lista oficial de feriados cobre 2027 e 2028 e entra no cálculo', () => {
    const dias = proximosDiasAbertos({ hoje: d('2028-04-10T10:00:00'), quantidade: 3, feriados })
    expect(dias[0]).toMatchObject({ iso: '2028-04-14', motivo: 'feriado', nomeFeriado: 'Sexta-feira Santa' })
  })
  it('CI-01 1º de janeiro nunca é oferecido', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-28T10:00:00'), quantidade: 3, feriados, fechados: diasFechados })
    expect(dias.map((x) => x.iso)).toEqual(['2027-01-02', '2027-01-03', '2027-01-08'])
    const outro = proximosDiasAbertos({ hoje: d('2027-12-27T10:00:00'), quantidade: 4, feriados, fechados: diasFechados })
    expect(outro.map((x) => x.iso)).not.toContain('2028-01-01')
  })
})

describe('datas: Natal fechado', () => {
  const anos = [2026, 2027, 2028]
  it('CF-01 25/12 não é oferecido nem como próximo jogo, em nenhum ano da lista', () => {
    for (const a of anos) {
      const opts = { hoje: d(`${a}-12-24T21:00:00`), feriados, fechados: diasFechados }
      expect(proximosDiasAbertos({ ...opts, quantidade: 6 }).map((x) => x.iso)).not.toContain(`${a}-12-25`)
      expect(proximoJogo(opts).iso).not.toBe(`${a}-12-25`)
    }
  })
  it('CI-01 25/12 como data livre é recusado', () => {
    for (const a of anos) {
      const r = validarOutraData({ iso: `${a}-12-25`, hoje: d(`${a}-12-10T10:00:00`), feriados, fechados: diasFechados })
      expect(r).toMatchObject({ ok: false, erro: expect.stringMatching(/não abrimos/) })
    }
  })
})

describe('datas: validarOutraData (hoje = qui 10/12/2026 às 10h)', () => {
  const hoje = new Date('2026-12-10T10:00:00')
  const v = (iso, h = hoje) => validarOutraData({ iso, hoje: h, feriados, fechados: diasFechados })
  it('sexta futura é válida e não precisa confirmar', () => {
    expect(v('2026-12-11')).toEqual({ ok: true, erro: '', aConfirmar: false })
  })
  it('terça sem feriado é válida, mas a confirmar', () => {
    expect(v('2027-01-12')).toMatchObject({ ok: true, aConfirmar: true })
  })
  it('feriado em dia de semana não precisa confirmar', () => {
    expect(v('2027-04-21')).toMatchObject({ ok: true, aConfirmar: false }) // Tiradentes, quarta
  })
  it('hoje antes das 16h vale; depois das 16h é passado', () => {
    expect(v('2026-12-10')).toMatchObject({ ok: true, aConfirmar: true })
    expect(v('2026-12-10', new Date('2026-12-10T16:30:00')).ok).toBe(false)
  })
  it('data passada, vazia, inválida, fechada e além de 12 meses são recusadas', () => {
    expect(v('2026-12-09')).toMatchObject({ ok: false, erro: expect.stringMatching(/a partir de hoje/) })
    expect(v('')).toEqual({ ok: false, erro: '', aConfirmar: false })
    expect(v('2027-02-30').ok).toBe(false)
    expect(v('abc').ok).toBe(false)
    expect(v('2027-01-01')).toMatchObject({ ok: false, erro: expect.stringMatching(/não abrimos/) })
    expect(v('2027-12-10').ok).toBe(true)
    expect(v('2027-12-11')).toMatchObject({ ok: false, erro: expect.stringMatching(/12 meses/) })
  })
})

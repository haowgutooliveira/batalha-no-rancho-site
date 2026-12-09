import { proximosDiasAbertos, proximoJogo, formatarRotulo } from '../src/lib/datas.js'

const d = (s) => new Date(s) // horário local: 'YYYY-MM-DDTHH:mm:00'

import { feriados } from '../src/data/feriados.js'

describe('datas: dias de jogo', () => {
  it('CF-02 hoje é quinta: só aparecem sábado e domingo, nunca sexta', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-10T21:00:00'), quantidade: 4 })
    expect(dias.map((x) => x.iso)).toEqual(['2026-12-12', '2026-12-13', '2026-12-19', '2026-12-20'])
  })
  it('CF-02 próximo jogo de quinta à noite é o sábado', () => {
    const p = proximoJogo({ hoje: d('2026-12-10T21:00:00') })
    expect(p.iso).toBe('2026-12-12')
    expect(p.rotulo).toBe('sáb, 12/12')
  })
  it('CF-02 sábado às 16h59 ainda inclui hoje; às 17h01 não', () => {
    expect(proximoJogo({ hoje: d('2026-12-12T16:59:00') }).iso).toBe('2026-12-12')
    expect(proximoJogo({ hoje: d('2026-12-12T17:01:00') }).iso).toBe('2026-12-13')
  })
  it('CF-02 feriado em dia de semana entra com o nome', () => {
    const dias = proximosDiasAbertos({
      hoje: d('2026-12-21T10:00:00'),
      quantidade: 3,
      feriados: [{ data: '2026-12-25', nome: 'Natal' }],
    })
    expect(dias[0]).toMatchObject({ iso: '2026-12-25', motivo: 'feriado', nomeFeriado: 'Natal' })
    expect(dias[1].iso).toBe('2026-12-26')
  })
  it('CI-01 dia fechado (extra) é removido, mesmo sendo sábado', () => {
    const dias = proximosDiasAbertos({
      hoje: d('2026-12-10T10:00:00'),
      quantidade: 2,
      fechados: ['2026-12-12'],
    })
    expect(dias.map((x) => x.iso)).toEqual(['2026-12-13', '2026-12-19'])
  })
  it('CI-01 dia passado nunca é oferecido', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-13T09:00:00'), quantidade: 1 })
    expect(dias[0].iso).toBe('2026-12-13')
    expect(proximosDiasAbertos({ hoje: d('2026-12-13T18:00:00'), quantidade: 1 })[0].iso).toBe('2026-12-19')
  })
  it('CI-09 sem lista de feriados funciona só com sábado e domingo', () => {
    const dias = proximosDiasAbertos({ hoje: d('2026-12-14T10:00:00'), quantidade: 2, feriados: undefined })
    expect(dias.map((x) => x.iso)).toEqual(['2026-12-19', '2026-12-20'])
  })
  it('formata rótulo curto em português', () => {
    expect(formatarRotulo('2026-12-13')).toBe('dom, 13/12')
  })
  it('CF-02 a lista oficial de feriados cobre 2027 e 2028 e entra no cálculo', () => {
    const dias = proximosDiasAbertos({ hoje: d('2028-04-10T10:00:00'), quantidade: 3, feriados })
    expect(dias[0]).toMatchObject({ iso: '2028-04-14', nomeFeriado: 'Sexta-feira Santa' })
  })
})

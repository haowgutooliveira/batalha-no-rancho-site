import { negocio, valorGrupo } from '../src/data/negocio.js'

describe('negocio (fonte única de dados)', () => {
  it('CF-01 traz os valores oficiais da operação', () => {
    expect(negocio.preco).toBe(90)
    expect(negocio.recarga).toEqual({ valor: 30, bolinhas: 100 })
    expect(negocio.bolinhasInclusas).toBe(100)
    expect(negocio.pessoas).toEqual({ min: 2, max: 10 })
    expect(negocio.jogosPorDia).toBe(8)
    expect(negocio.idadeMinima).toBe(8)
    expect(negocio.horario).toEqual({ abre: '09:00', fecha: '17:00' })
    expect(negocio.inclui).toEqual(
      expect.arrayContaining(['100 bolinhas', 'máscara', 'colete', 'marcador', 'macacão']),
    )
  })
  it('CF-01 calcula o valor do grupo: 2, 4 e 8 pessoas', () => {
    expect(valorGrupo(2)).toBe(180)
    expect(valorGrupo(4)).toBe(360)
    expect(valorGrupo(8)).toBe(720)
  })
  it('CF-01 o WhatsApp está só em um lugar e sem formatação', () => {
    expect(negocio.whatsapp).toBe('5512996367882')
  })
})

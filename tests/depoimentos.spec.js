import { depoimentos } from '../src/data/depoimentos.js'

describe('Depoimentos reais do Google', () => {
  it('CF-01 são 9, todos com texto, autor e origem Google, nota 5', () => {
    expect(depoimentos.length).toBe(9)
    for (const d of depoimentos) {
      expect(d.texto.trim(), d.autor).toBeTruthy()
      expect(d.autor.trim()).toBeTruthy()
      expect(d.origem).toBe('Avaliação no Google')
      expect(d.nota).toBe(5)
    }
  })
  it('CF-01 o destaque é "O melhor paintball de Campos do Jordão." e vem primeiro', () => {
    expect(depoimentos[0].texto).toBe('O melhor paintball de Campos do Jordão.')
    expect(depoimentos.filter((d) => d.destaque).length).toBe(1)
    expect(depoimentos[0].destaque).toBe(true)
  })
  it('CI-01 nenhum fala de preço, valor em reais ou tem emoji, e os erros claros foram corrigidos', () => {
    const tudo = depoimentos.map((d) => d.texto).join(' ')
    expect(tudo).not.toMatch(/R\$|preço|valor/i)
    expect(tudo).not.toMatch(/\p{Extended_Pictographic}/u)
    expect(tudo).not.toMatch(/dimplismente|campos de Jordão|\.\./)
  })
})

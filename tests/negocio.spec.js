import { negocio } from '../src/data/negocio.js'
import * as dados from '../src/data/negocio.js'

describe('negocio (fonte única de dados)', () => {
  it('CF-01 traz os dados oficiais da operação, sem nenhum valor em reais', () => {
    expect(negocio.preco).toBeUndefined()
    expect(negocio.recarga?.valor).toBeUndefined()
    expect(dados.valorGrupo).toBeUndefined()
    expect(negocio.recarga).toEqual({ tiros: 50 })
    expect(negocio.bolinhasInclusas).toBe(100)
    expect(negocio.pessoas).toEqual({ min: 2, max: 10 })
    expect(negocio.jogosPorDia).toBe(8)
    expect(negocio.idadeMinima).toBe(8)
    expect(negocio.horario).toEqual({ abre: '10:00', fecha: '16:00' })
    expect(negocio.diasTexto).toBe('sexta a domingo, feriados e férias')
    expect(negocio.inclui).toEqual(
      expect.arrayContaining(['100 bolinhas', 'máscara', 'pescoceira', 'colete', 'marcador', 'macacão']),
    )
  })
  it('CF-01 cada item incluso tem um benefício ou cuidado de segurança descrito', () => {
    expect(negocio.beneficios.length).toBe(negocio.inclui.length)
    for (const b of negocio.beneficios) {
      expect(b.item.length).toBeGreaterThan(2)
      expect(b.texto.length).toBeGreaterThan(15)
    }
    expect(negocio.beneficios.map((b) => b.item)).toEqual(negocio.inclui)
  })
  it('CI-01 nenhum texto de dados sugere valor ou tempo livre', () => {
    expect(JSON.stringify(negocio)).not.toMatch(/R\$|livre|aberto até/i)
  })
  it('CF-01 o WhatsApp está só em um lugar e sem formatação', () => {
    expect(negocio.whatsapp).toBe('5512988102319')
  })
})

describe('recarga de 50 tiros em todo o código do site', () => {
  it('CI-01 nenhuma view nem componente diz recarga de bolinhas ou de 100', () => {
    const fontes = import.meta.glob(['../src/views/*.vue', '../src/components/**/*.vue'], {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    expect(Object.keys(fontes).length).toBeGreaterThan(5)
    for (const [arq, txt] of Object.entries(fontes)) {
      expect(txt, arq).not.toMatch(/recarga de (100 )?bolinhas|recarga de 100/i)
    }
  })
})


describe('pescoceira no equipamento incluso', () => {
  it('CF-01 a pescoceira vem logo após a máscara, com a explicação do Iago', () => {
    expect(negocio.inclui).toEqual(['100 bolinhas', 'máscara', 'pescoceira', 'colete', 'marcador', 'macacão'])
    const b = negocio.beneficios.find((x) => x.item === 'pescoceira')
    expect(b?.texto).toBe('Protetor de pescoço para não machucar.')
    expect(negocio.beneficios.map((x) => x.item)).toEqual(negocio.inclui)
  })
  it('CF-03 nenhuma lista de equipamento de view, componente ou dado deixa a pescoceira de fora', () => {
    const fontes = import.meta.glob(['../src/views/*.vue', '../src/components/**/*.vue', '../src/data/negocio.js'], {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    expect(Object.keys(fontes).length).toBeGreaterThan(5)
    for (const [arq, txt] of Object.entries(fontes)) {
      // legendas de foto descrevem o que se vê na imagem e não mudam
      const limpo = txt.replace(/legenda="[^"]*"/g, '')
      expect(limpo, arq).not.toMatch(/m[áa]scara['"]?,?\s+(['"]?colete|e colete)/i)
    }
  })
  it('CI-01 ninguém escreve percoceira', () => {
    const fontes = import.meta.glob(['../src/**/*.{vue,js,md}'], { query: '?raw', import: 'default', eager: true })
    for (const [arq, txt] of Object.entries(fontes)) expect(txt, arq).not.toMatch(/percoceira/i)
  })
})

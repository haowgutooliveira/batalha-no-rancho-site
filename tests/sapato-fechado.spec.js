import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

const REGRAS = 'src/views/IncluidoRegrasView.vue'
const RESERVAR = 'src/views/ReservarView.vue'
const TEXTO_NOVO = 'Venha como estiver. O macacão é a roupa certa para jogar com conforto, e o Batalha o fornece sem custo adicional. Só pedimos sapato fechado.'
// Orientação antiga sobre roupa do cliente (o macacão cobre tudo; pouca roupa por baixo).
const ANTIGO = /roupa confortável|possa sujar|camadas/i
const BLOG = 'src/content/blog/paintball-em-campos-do-jordao.md'

describe('Ajuste 6: sapato fechado (preparo)', () => {
  it('CF-01 card "O que vestir" diz só sapato fechado e macacão fornecido', () => {
    expect(readFileSync(REGRAS, 'utf8')).toContain(`<p>${TEXTO_NOVO}</p>`)
  })
  it('CF-02 FAQ "Que roupa devo usar?" usa o mesmo texto', () => {
    expect(readFileSync(RESERVAR, 'utf8')).toContain(`['Que roupa devo usar?', '${TEXTO_NOVO}']`)
  })
  it('CI-01 nenhuma orientação antiga de roupa confortável/camadas nas páginas do Batalha', () => {
    for (const p of [REGRAS, RESERVAR]) {
      expect(ANTIGO.test(readFileSync(p, 'utf8')), p).toBe(false)
    }
  })
  it('CF-03 artigo de paintball não pede roupa em camadas nem agasalho por baixo do macacão', () => {
    const s = readFileSync(BLOG, 'utf8')
    expect(ANTIGO.test(s)).toBe(false)
    expect(s).toContain('o macacão é a roupa de jogo, fornecido sem custo adicional')
  })
  it('CI-03 texto sem valor em R$', () => {
    for (const p of [REGRAS, RESERVAR, BLOG]) expect(/R\$/.test(readFileSync(p, 'utf8')), p).toBe(false)
  })
  it('CI-02 não inventa orientação de "pouca roupa" (fora de escopo sem confirmação do Iago)', () => {
    for (const p of [REGRAS, RESERVAR]) {
      expect(/pouca roupa/i.test(readFileSync(p, 'utf8')), p).toBe(false)
    }
  })
})

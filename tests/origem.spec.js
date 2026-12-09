import { normalizarOrigem, lerOrigem } from '../src/lib/origem.js'

function storageFalso() {
  const m = new Map()
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }
}

describe('origem (?p=)', () => {
  it('CF-04 aceita casal, turma e familia', () => {
    expect(normalizarOrigem('casal')).toBe('casal')
    expect(normalizarOrigem('TURMA')).toBe('turma')
    expect(normalizarOrigem('familia')).toBe('familia')
  })
  it('CF-04 persiste na sessão e volta quando o parâmetro some', () => {
    const s = storageFalso()
    expect(lerOrigem('?p=casal', s)).toBe('casal')
    expect(lerOrigem('', s)).toBe('casal')
  })
  it('CI-06 valor inválido cai na versão base sem erro', () => {
    const s = storageFalso()
    expect(lerOrigem('?p=xpto', s)).toBeNull()
    expect(normalizarOrigem(undefined)).toBeNull()
  })
  it('CI-06 sem storage disponível não quebra', () => {
    expect(lerOrigem('?p=turma', null)).toBe('turma')
  })
})

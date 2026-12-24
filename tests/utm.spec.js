import { lerUtms } from '../src/lib/utm.js'

const q = (s) => Object.fromEntries(new URLSearchParams(s))

describe('utm: origem do anúncio durante a visita', () => {
  beforeEach(() => sessionStorage.clear())

  it('CF-01 guarda as UTMs da chegada e devolve quando o endereço já não as tem', () => {
    lerUtms('?utm_source=meta&utm_content=AD01&p=turma', sessionStorage)
    expect(q(lerUtms('', sessionStorage))).toEqual({ utm_source: 'meta', utm_content: 'AD01' })
  })
  it('CF-02 um novo clique com UTMs substitui o conjunto anterior inteiro', () => {
    lerUtms('?utm_source=meta&utm_content=AD01', sessionStorage)
    expect(q(lerUtms('?utm_source=blog', sessionStorage))).toEqual({ utm_source: 'blog' })
  })
  it('CI-01 sem UTMs e sem nada guardado devolve vazio', () => {
    expect(lerUtms('?p=casal', sessionStorage)).toBe('')
  })
  it('CI-02 armazenamento bloqueado: usa o que está no endereço, sem quebrar', () => {
    const bloqueado = { getItem: () => { throw new Error('x') }, setItem: () => { throw new Error('x') } }
    expect(q(lerUtms('?utm_source=meta', bloqueado))).toEqual({ utm_source: 'meta' })
    expect(lerUtms('', bloqueado)).toBe('')
  })
})

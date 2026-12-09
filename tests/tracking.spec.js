import { track, definirConsentimento, lerConsentimento, carregarTerceiros } from '../src/lib/tracking.js'

function storageFalso() {
  const m = new Map()
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }
}

describe('tracking', () => {
  beforeEach(() => {
    window.dataLayer = undefined
    document.head.innerHTML = ''
  })

  it('CF-05 o evento entra no dataLayer com parâmetros', () => {
    track('reserva_iniciada', { origem: 'casal', local_do_botao: 'topo' })
    expect(window.dataLayer).toContainEqual({ event: 'reserva_iniciada', origem: 'casal', local_do_botao: 'topo' })
  })
  it('CF-05 guarda e lê o consentimento', () => {
    const s = storageFalso()
    expect(lerConsentimento(s)).toBeNull()
    definirConsentimento('aceito', s)
    expect(lerConsentimento(s)).toBe('aceito')
  })
  it('CF-05 com consentimento e IDs, carrega Pixel e GA4', () => {
    const r = carregarTerceiros({ pixelId: '123', ga4Id: 'G-ABC', consentimento: 'aceito', doc: document })
    expect(r).toEqual(['meta-pixel', 'ga4'])
    expect(document.head.querySelectorAll('script').length).toBeGreaterThanOrEqual(2)
  })
  it('CI-07 consentimento recusado ou ausente não carrega nada', () => {
    expect(carregarTerceiros({ pixelId: '123', ga4Id: 'G-ABC', consentimento: 'recusado', doc: document })).toEqual([])
    expect(carregarTerceiros({ pixelId: '123', ga4Id: 'G-ABC', consentimento: null, doc: document })).toEqual([])
    expect(document.head.querySelectorAll('script').length).toBe(0)
  })
  it('CI-11 sem IDs, nada externo carrega, mas o evento continua no dataLayer', () => {
    expect(carregarTerceiros({ pixelId: '', ga4Id: undefined, consentimento: 'aceito', doc: document })).toEqual([])
    track('page_view', { pagina: '/' })
    expect(window.dataLayer.length).toBe(1)
  })
  it('CF-05 não carrega o mesmo script duas vezes', () => {
    carregarTerceiros({ pixelId: '123', consentimento: 'aceito', doc: document })
    const antes = document.head.querySelectorAll('script').length
    carregarTerceiros({ pixelId: '123', consentimento: 'aceito', doc: document })
    expect(document.head.querySelectorAll('script').length).toBe(antes)
  })
})

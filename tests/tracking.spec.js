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

describe('Meta Pixel: eventos', () => {
  beforeEach(() => {
    window.dataLayer = undefined
    window.fbq = undefined
  })
  afterEach(() => {
    window.fbq = undefined
  })

  it('CF-01 reserva_iniciada dispara Lead no Pixel', () => {
    window.fbq = vi.fn()
    track('reserva_iniciada', { origem: 'casal', local_do_botao: 'topo' })
    expect(window.fbq).toHaveBeenCalledWith('track', 'Lead', expect.objectContaining({ content_name: 'reserva' }))
  })
  it('CF-01 seletor_concluido dispara Lead com content_name seletor', () => {
    window.fbq = vi.fn()
    track('seletor_concluido', { pessoas: 6 })
    expect(window.fbq).toHaveBeenCalledWith('track', 'Lead', expect.objectContaining({ content_name: 'seletor' }))
  })
  it('CF-02 page_view de navegação dispara PageView no Pixel', () => {
    window.fbq = vi.fn()
    track('page_view', { pagina: '/blog' })
    expect(window.fbq).toHaveBeenCalledWith('track', 'PageView')
  })
  it('CI-01 sem fbq (sem consentimento ou sem ID) track não quebra e usa só o dataLayer', () => {
    expect(() => track('reserva_iniciada', { origem: 'x' })).not.toThrow()
    expect(window.dataLayer).toContainEqual({ event: 'reserva_iniciada', origem: 'x' })
  })
  it('CI-01 evento sem mapeamento não chama o Pixel', () => {
    window.fbq = vi.fn()
    track('evento_qualquer', {})
    expect(window.fbq).not.toHaveBeenCalled()
  })
  it('CI-02 ID de Pixel inválido não injeta script', () => {
    document.head.innerHTML = ''
    const r = carregarTerceiros({ pixelId: `1');alert('x`, consentimento: 'aceito', doc: document })
    expect(r).toEqual([])
    expect(document.head.querySelectorAll('script').length).toBe(0)
  })
  it('CF-01 o ID numérico do Pixel é aceito e vai no init', () => {
    document.head.innerHTML = ''
    const r = carregarTerceiros({ pixelId: '1195574716351683', consentimento: 'aceito', doc: document })
    expect(r).toEqual(['meta-pixel'])
    const inline = document.getElementById('bnr-meta-pixel')
    expect(inline.textContent).toContain("'init','1195574716351683'")
    expect(inline.getAttribute('src')).toBeNull() // script com src ignora o código inline
  })
  it('CF-01 o fbevents.js vem em um script separado, depois do init', () => {
    document.head.innerHTML = ''
    carregarTerceiros({ pixelId: '1195574716351683', consentimento: 'aceito', doc: document })
    const scripts = [...document.head.querySelectorAll('script')]
    const lib = scripts.find((x) => (x.getAttribute('src') || '').includes('connect.facebook.net/en_US/fbevents.js'))
    expect(lib).toBeTruthy()
    expect(lib.textContent).toBe('')
    expect(scripts.indexOf(document.getElementById('bnr-meta-pixel'))).toBeLessThan(scripts.indexOf(lib))
  })
  it('CF-01 executar o script inline cria window.fbq e enfileira init e PageView', () => {
    document.head.innerHTML = ''
    window.fbq = undefined
    carregarTerceiros({ pixelId: '1195574716351683', consentimento: 'aceito', doc: document })
    new Function(document.getElementById('bnr-meta-pixel').textContent)()
    expect(typeof window.fbq).toBe('function')
    expect([...window.fbq.queue].map((a) => [...a])).toEqual([['init', '1195574716351683'], ['track', 'PageView']])
  })
})

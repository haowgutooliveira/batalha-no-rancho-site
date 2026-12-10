const CHAVE = 'bnr_consent'

export function track(evento, params = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: evento, ...params })
  pixel(evento)
}

// eventos do site -> Pixel da Meta (só dispara se o Pixel já carregou, ou seja, com consentimento)
function pixel(evento) {
  if (typeof window.fbq !== 'function') return
  if (evento === 'page_view') window.fbq('track', 'PageView')
  else if (evento === 'reserva_iniciada') window.fbq('track', 'Lead', { content_name: 'reserva' })
  else if (evento === 'seletor_concluido') window.fbq('track', 'Lead', { content_name: 'seletor' })
}

const ID_PIXEL = /^\d{1,20}$/

export function lerConsentimento(storage) {
  try {
    return storage?.getItem(CHAVE) || null
  } catch {
    return null
  }
}

export function definirConsentimento(valor, storage) {
  try {
    storage?.setItem(CHAVE, valor)
  } catch {
    /* sem storage: vale só nesta visita */
  }
}

function injetar(doc, id, src, inline) {
  if (doc.getElementById(id)) return
  const s = doc.createElement('script')
  s.id = id
  s.async = true
  if (src) s.src = src
  if (inline) s.textContent = inline
  doc.head.appendChild(s)
}

export function carregarTerceiros({ pixelId, ga4Id, consentimento, doc }) {
  const carregados = []
  if (consentimento !== 'aceito' || !doc) return carregados
  if (pixelId && ID_PIXEL.test(String(pixelId))) {
    injetar(
      doc,
      'bnr-meta-pixel',
      'https://connect.facebook.net/en_US/fbevents.js',
      `window.fbq=window.fbq||function(){(window.fbq.q=window.fbq.q||[]).push(arguments)};window.fbq('init','${pixelId}');window.fbq('track','PageView');`,
    )
    carregados.push('meta-pixel')
  }
  if (ga4Id) {
    injetar(doc, 'bnr-ga4-lib', `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`)
    injetar(
      doc,
      'bnr-ga4',
      null,
      `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4Id}');`,
    )
    carregados.push('ga4')
  }
  return carregados
}

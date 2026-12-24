// Origem do anúncio (utm_* e fbclid): guardada durante a visita, para o lead não perder a
// origem quando a pessoa navega antes de reservar. Um novo link com UTMs substitui o anterior.
const CAMPOS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid']
const CHAVE = 'bnr_utm'

export function lerUtms(search = '', storage = null) {
  const url = new URLSearchParams(search)
  const daUrl = new URLSearchParams(CAMPOS.filter((k) => url.get(k)).map((k) => [k, url.get(k)])).toString()
  try {
    if (daUrl) {
      storage?.setItem(CHAVE, daUrl)
      return daUrl
    }
    return storage?.getItem(CHAVE) || ''
  } catch {
    return daUrl
  }
}

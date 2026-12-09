const VALIDAS = ['casal', 'turma', 'familia']
const CHAVE = 'bnr_origem'

export function normalizarOrigem(valor) {
  const v = String(valor || '').toLowerCase().trim()
  return VALIDAS.includes(v) ? v : null
}

export function lerOrigem(search = '', storage = null) {
  const doUrl = normalizarOrigem(new URLSearchParams(search).get('p'))
  try {
    if (doUrl) {
      storage?.setItem(CHAVE, doUrl)
      return doUrl
    }
    return normalizarOrigem(storage?.getItem(CHAVE))
  } catch {
    return doUrl
  }
}

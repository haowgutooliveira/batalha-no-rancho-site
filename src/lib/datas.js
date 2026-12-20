import { negocio } from '../data/negocio.js'

const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
const pad = (n) => String(n).padStart(2, '0')

export const toIso = (dt) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`

export function formatarRotulo(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  const dt = new Date(a, m - 1, d)
  return `${DIAS[dt.getDay()]}, ${pad(d)}/${pad(m)}`
}

// rótulo com ano, no formato dia/mês/ano: 'ter, 12/01/2027'
export const formatarRotuloCompleto = (iso) => `${formatarRotulo(iso)}/${iso.split('-')[0]}`

function horaFechada(hoje) {
  const [h, min] = negocio.horario.fecha.split(':').map(Number)
  return hoje.getHours() * 60 + hoje.getMinutes() > h * 60 + min
}

export function proximosDiasAbertos({ hoje = new Date(), quantidade = 6, feriados = [], fechados = [] } = {}) {
  const lista = feriados || []
  const mapaFeriados = new Map(lista.map((f) => [f.data, f.nome]))
  const fecha = new Set(fechados || [])
  const resultado = []
  const cursor = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())
  let guarda = 0
  while (resultado.length < quantidade && guarda++ < 800) {
    const iso = toIso(cursor)
    const dow = cursor.getDay()
    const ehHoje = iso === toIso(hoje)
    const passou = ehHoje && horaFechada(hoje)
    const nomeFeriado = mapaFeriados.get(iso)
    const aberto = dow === 0 || dow === 5 || dow === 6 || nomeFeriado
    if (aberto && !passou && !fecha.has(iso)) {
      const motivo = nomeFeriado && dow !== 0 && dow !== 6 ? 'feriado' : dow === 5 ? 'sexta' : dow === 6 ? 'sabado' : 'domingo'
      resultado.push({ iso, rotulo: formatarRotulo(iso), motivo, nomeFeriado: nomeFeriado || null })
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return resultado
}

export const proximoJogo = (opts = {}) => proximosDiasAbertos({ ...opts, quantidade: 1 })[0]

const PRAZO_MESES = 12

function isoValido(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '')
  if (!m) return false
  const [a, mes, d] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const dt = new Date(a, mes - 1, d)
  return dt.getFullYear() === a && dt.getMonth() === mes - 1 && dt.getDate() === d
}

// primeiro dia que a data livre aceita: hoje, ou amanhã se o Batalha já fechou
export function minOutraData(hoje = new Date()) {
  const dt = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())
  if (horaFechada(hoje)) dt.setDate(dt.getDate() + 1)
  return toIso(dt)
}

// último dia aceito: hoje + 12 meses
export function maxOutraData(hoje = new Date()) {
  return toIso(new Date(hoje.getFullYear(), hoje.getMonth() + PRAZO_MESES, hoje.getDate()))
}

// valida a data livre do modal; seg a qui sem feriado é aceita, mas a confirmar pelo WhatsApp
export function validarOutraData({ iso, hoje = new Date(), feriados = [], fechados = [] } = {}) {
  if (!iso) return { ok: false, erro: '', aConfirmar: false }
  const falha = (erro) => ({ ok: false, erro, aConfirmar: false })
  if (!isoValido(iso)) return falha('Informe uma data válida.')
  if (iso < minOutraData(hoje)) return falha('Escolha uma data a partir de hoje.')
  if (iso > maxOutraData(hoje)) return falha('Escolha uma data em até 12 meses.')
  if ((fechados || []).includes(iso)) return falha('Nesse dia não abrimos. Escolha outra data.')
  const [a, m, d] = iso.split('-').map(Number)
  const dow = new Date(a, m - 1, d).getDay()
  const feriado = (feriados || []).some((f) => f.data === iso)
  const aberto = dow === 0 || dow === 5 || dow === 6 || feriado
  return { ok: true, erro: '', aConfirmar: !aberto }
}

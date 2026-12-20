import { negocio } from '../data/negocio.js'

const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
const pad = (n) => String(n).padStart(2, '0')

export const toIso = (dt) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`

export function formatarRotulo(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  const dt = new Date(a, m - 1, d)
  return `${DIAS[dt.getDay()]}, ${pad(d)}/${pad(m)}`
}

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

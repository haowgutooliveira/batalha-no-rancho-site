// Leads do seletor de reserva: montagem do registro, validação do contato e gravação no Supabase.
// A gravação usa o PostgREST direto (fetch) com a chave pública (anon); o banco só aceita INSERT.
import { negocio } from '../data/negocio.js'

const TIMEOUT_MS = 8000
const UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

// só dígitos, com DDD; tira o 55 do país quando vier junto
export function normalizarWhatsapp(valor) {
  const d = String(valor || '').replace(/\D/g, '')
  return d.length > 11 && d.startsWith('55') ? d.slice(2) : d
}

// máscara de telefone enquanto digita: só dígitos, no máximo 11, no formato (DD) 9XXXX-XXXX
// (fixo com 10 dígitos: (DD) XXXX-XXXX). Colar com +55 tira o código do país.
export function mascararWhatsapp(valor) {
  const d = normalizarWhatsapp(valor).slice(0, 11)
  if (!d) return ''
  if (d.length <= 2) return `(${d}`
  const corte = d.length > 10 ? 7 : 6
  const resto = d.slice(2)
  const cabeca = resto.slice(0, corte - 2)
  const cauda = resto.slice(corte - 2)
  return `(${d.slice(0, 2)}) ${cabeca}${cauda ? `-${cauda}` : ''}`
}

export function validarContato({ nome, whatsapp, aceite }) {
  const erros = {}
  const n = String(nome || '').trim()
  if (n.length < 2) erros.nome = 'Informe seu nome.'
  else if (n.length > 80) erros.nome = 'Use no máximo 80 letras no nome.'
  const d = normalizarWhatsapp(whatsapp)
  if (!d) erros.whatsapp = 'Informe seu WhatsApp com DDD.'
  else if (d.length < 10 || d.length > 11) erros.whatsapp = 'Informe o WhatsApp com DDD, por exemplo (12) 99999-9999.'
  if (!aceite) erros.aceite = 'Precisamos do seu aceite para guardar seu contato.'
  return { ok: Object.keys(erros).length === 0, erros }
}

export function montarLead({ nome, whatsapp, dia, pessoas, temMenor, idades, origem, mensagem, search = '', pagina = '', agora = new Date() }) {
  const q = new URLSearchParams(search)
  const pega = (k) => q.get(k)?.trim().slice(0, 200) || null
  const lead = {
    nome: String(nome || '').trim(),
    whatsapp: normalizarWhatsapp(whatsapp),
    dia,
    // "mais de 10" grava o teto do banco (2–10); o texto real fica em `mensagem`
    pessoas: pessoas === 'mais' ? negocio.pessoas.max : pessoas,
    tem_menor: !!temMenor,
    idades: temMenor && idades ? String(idades).trim() : null,
    origem: origem || null,
    mensagem,
  }
  for (const k of UTMS) lead[k] = pega(k)
  lead.fbclid = pega('fbclid')
  lead.pagina = pagina || null
  lead.consentimento_em = agora.toISOString()
  return lead
}

function configuracao() {
  const env = import.meta.env || {}
  return { url: env.VITE_SUPABASE_URL, chave: env.VITE_SUPABASE_ANON_KEY }
}

// nunca lança: devolve { ok: true } ou { ok: false, motivo: 'config' | 'http' | 'rede' | 'timeout' }
export async function salvarLead(lead, opcoes = {}) {
  const padrao = configuracao()
  const url = ('url' in opcoes ? opcoes.url : padrao.url) || ''
  const chave = ('chave' in opcoes ? opcoes.chave : padrao.chave) || ''
  const doFetch = opcoes.fetchImpl || ((...a) => fetch(...a))
  if (!url || !chave) return { ok: false, motivo: 'config' }

  const ctrl = new AbortController()
  let estourou = false
  const timer = setTimeout(() => {
    estourou = true
    ctrl.abort()
  }, opcoes.timeoutMs ?? TIMEOUT_MS)
  try {
    const r = await doFetch(`${url.replace(/\/+$/, '')}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        apikey: chave,
        Authorization: `Bearer ${chave}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(lead),
      signal: ctrl.signal,
    })
    return r.ok ? { ok: true } : { ok: false, motivo: 'http' }
  } catch {
    return { ok: false, motivo: estourou ? 'timeout' : 'rede' }
  } finally {
    clearTimeout(timer)
  }
}

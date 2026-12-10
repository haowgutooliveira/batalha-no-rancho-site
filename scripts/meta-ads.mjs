#!/usr/bin/env node
// Marketing API do Meta, SOMENTE LEITURA: lista pixels e gera relatórios de insights.
// Uso:  node scripts/meta-ads.mjs pixels
//       node scripts/meta-ads.mjs relatorio [last_7d|last_30d|...] [campaign|adset|ad]
// Credenciais em .env.meta (ignorado pelo git): META_ACCESS_TOKEN e META_AD_ACCOUNT_ID.
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const API = 'https://graph.facebook.com/v21.0'

export function lerConfig(env) {
  if (!env.META_ACCESS_TOKEN) throw new Error('Falta META_ACCESS_TOKEN no .env.meta (token do usuário do sistema).')
  if (!env.META_AD_ACCOUNT_ID) throw new Error('Falta META_AD_ACCOUNT_ID no .env.meta (ex.: act_123456789).')
  return { token: env.META_ACCESS_TOKEN, conta: env.META_AD_ACCOUNT_ID }
}

const act = (conta) => (String(conta).startsWith('act_') ? String(conta) : `act_${conta}`)

async function chamar({ caminho, params, token, fetchFn = fetch }) {
  const url = new URL(`${API}/${caminho}`)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)
  url.searchParams.set('access_token', token)
  const res = await fetchFn(url.toString())
  const corpo = await res.json()
  if (!res.ok || corpo.error) {
    const msg = String(corpo.error?.message || `HTTP ${res.status}`).split(token).join('***')
    throw new Error(`A Meta recusou o pedido: ${msg}`)
  }
  return corpo
}

export async function listarPixels({ token, conta, fetchFn }) {
  const r = await chamar({ caminho: `${act(conta)}/adspixels`, params: { fields: 'id,name' }, token, fetchFn })
  return r.data.map(({ id, name }) => ({ id, name }))
}

export async function relatorio({ token, conta, periodo = 'last_7d', nivel = 'campaign', fetchFn }) {
  const r = await chamar({
    caminho: `${act(conta)}/insights`,
    params: { level: nivel, date_preset: periodo, fields: `${nivel}_name,spend,impressions,clicks,cpc,actions`, limit: '200' },
    token,
    fetchFn,
  })
  return r.data.map((l) => ({
    nome: l[`${nivel}_name`] || '(sem nome)',
    gasto: Number(l.spend || 0),
    impressoes: Number(l.impressions || 0),
    cliques: Number(l.clicks || 0),
    cpc: Number(l.cpc || 0),
    leads: Number((l.actions || []).find((a) => a.action_type === 'lead')?.value || 0),
  }))
}

export function formatarTabela(linhas) {
  const brl = (n) => `R$ ${n.toFixed(2).replace('.', ',')}`
  const cab = ['Nome', 'Gasto', 'Impr.', 'Cliques', 'CPC', 'Leads']
  const corpo = linhas.map((l) => [l.nome, brl(l.gasto), l.impressoes, l.cliques, brl(l.cpc), l.leads].map(String))
  const larg = cab.map((c, i) => Math.max(c.length, ...corpo.map((r) => r[i].length)))
  const fmt = (r) => r.map((c, i) => c.padEnd(larg[i])).join('  ')
  return [fmt(cab), fmt(larg.map((n) => '-'.repeat(n))), ...corpo.map(fmt)].join('\n')
}

function carregarEnv(arquivo = '.env.meta') {
  const env = { ...process.env }
  if (existsSync(arquivo)) {
    for (const linha of readFileSync(arquivo, 'utf8').split('\n')) {
      const m = linha.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/)
      if (m && !m[0].startsWith('#')) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  }
  return env
}

async function main() {
  const [cmd, periodo, nivel] = process.argv.slice(2)
  try {
    const cfg = lerConfig(carregarEnv())
    if (cmd === 'pixels') {
      for (const p of await listarPixels(cfg)) console.log(`${p.id}  ${p.name}`)
    } else if (cmd === 'relatorio') {
      console.log(formatarTabela(await relatorio({ ...cfg, periodo, nivel })))
    } else {
      console.log('Uso: node scripts/meta-ads.mjs pixels | relatorio [periodo] [campaign|adset|ad]')
    }
  } catch (e) {
    console.error(e.message)
    process.exitCode = 1
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()

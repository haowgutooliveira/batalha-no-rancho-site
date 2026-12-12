import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const raiz = resolve(__dirname, '..')
const ler = (p) => readFileSync(resolve(raiz, p), 'utf8')
const dirMig = resolve(raiz, 'supabase/migrations')
const sql = () => {
  const arqs = existsSync(dirMig) ? readdirSync(dirMig).filter((f) => f.endsWith('.sql')) : []
  return arqs.map((f) => readFileSync(resolve(dirMig, f), 'utf8')).join('\n').toLowerCase()
}

describe('Banco: migração versionada', () => {
  it('CF-01 cria public.leads com RLS ligado', () => {
    const s = sql()
    expect(s).toContain('create table public.leads')
    expect(s).toContain('alter table public.leads enable row level security')
  })
  it('CF-01 tem todas as colunas da spec', () => {
    const s = sql()
    for (const c of ['nome', 'whatsapp', 'dia', 'pessoas', 'tem_menor', 'idades', 'origem', 'mensagem', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'pagina', 'consentimento_em', 'criado_em'])
      expect(s, c).toMatch(new RegExp(`\\b${c}\\b`))
  })
  it('CI-08 anon só pode inserir: sem policy nem grant de select/update/delete', () => {
    const s = sql()
    expect(s).toMatch(/create policy [^;]*for insert[^;]*to anon/)
    expect(s).toMatch(/grant insert on public\.leads to anon/)
    expect(s).not.toMatch(/for (select|update|delete|all)/)
    expect(s).not.toMatch(/grant [^;]*(select|update|delete|all)[^;]* on public\.leads to (anon|public|authenticated)/)
  })
  it('CI-08 os CHECKs barram pessoas fora de 2–10, sem consentimento e textos gigantes', () => {
    const s = sql()
    expect(s).toMatch(/pessoas between 2 and 10/)
    expect(s).toMatch(/consentimento_em timestamptz not null/)
    expect(s).toMatch(/char_length\(nome\)/)
    expect(s).toMatch(/whatsapp ~ '\^\[0-9\]\{10,11\}\$'/)
  })
  it('CF-09 existe public.ping() (SECURITY INVOKER, search_path vazio) com EXECUTE só para anon', () => {
    const s = sql()
    expect(s).toMatch(/create (or replace )?function public\.ping\(\)/)
    expect(s).toMatch(/security invoker/)
    expect(s).not.toMatch(/security definer/)
    expect(s).toMatch(/set search_path/)
    expect(s).toMatch(/revoke all on function public\.ping\(\) from public, authenticated/)
    expect(s).toMatch(/grant execute on function public\.ping\(\) to anon/)
  })
})

describe('Workflow do ping semanal', () => {
  const y = () => ler('.github/workflows/supabase-ping.yml')
  it('CF-10 roda segunda e quinta e pode ser disparado à mão', () => {
    expect(y()).toMatch(/cron:\s*['"]0 12 \* \* 1,4['"]/)
    expect(y()).toContain('workflow_dispatch:')
  })
  it('CF-10 chama rpc/ping com apikey usando as variáveis do repositório', () => {
    expect(y()).toContain('/rest/v1/rpc/ping')
    expect(y()).toMatch(/\$\{\{ (secrets|vars)\.VITE_SUPABASE_ANON_KEY \}\}/)
    expect(y()).toMatch(/\$\{\{ (secrets|vars)\.VITE_SUPABASE_URL \}\}/)
    expect(y()).toMatch(/apikey: \$SUPABASE_KEY/)
  })
  it('CI-09 falha o job quando o ping não responde 2xx', () => {
    expect(y()).toMatch(/--fail/)
    expect(y()).not.toMatch(/continue-on-error:\s*true|\|\|\s*true/)
  })
  it('CI-10 não roda em pull request e não traz chave escrita no arquivo', () => {
    expect(y()).not.toMatch(/pull_request/)
    expect(y()).not.toMatch(/eyJ[A-Za-z0-9_-]{10,}/)
    expect(y()).not.toMatch(/https:\/\/[a-z0-9]{20}\.supabase\.co/)
  })
})

describe('Configuração e documentação', () => {
  it('CF-08 o deploy injeta as duas variáveis do Supabase no build', () => {
    const d = ler('.github/workflows/deploy.yml')
    expect(d).toMatch(/VITE_SUPABASE_URL: \$\{\{ (vars|secrets)\.VITE_SUPABASE_URL \}\}/)
    expect(d).toMatch(/VITE_SUPABASE_ANON_KEY: \$\{\{ (vars|secrets)\.VITE_SUPABASE_ANON_KEY \}\}/)
  })
  it('CF-08 o README documenta as variáveis, a tabela de leads e o ping', () => {
    const r = ler('README.md')
    expect(r).toContain('VITE_SUPABASE_URL')
    expect(r).toContain('VITE_SUPABASE_ANON_KEY')
    expect(r).toMatch(/leads/i)
    expect(r).toMatch(/ping/i)
  })
})

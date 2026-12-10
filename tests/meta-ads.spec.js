import { readFileSync } from 'node:fs'
import { lerConfig, listarPixels, relatorio, formatarTabela } from '../scripts/meta-ads.mjs'

const resposta = (corpo, ok = true) => ({ ok, status: ok ? 200 : 400, json: async () => corpo })

describe('meta-ads (somente leitura)', () => {
  it('CF-05 lista os pixels da conta com id e nome', async () => {
    const fetchFn = vi.fn(async () => resposta({ data: [{ id: '1195574716351683', name: 'Pixel BNR' }] }))
    const r = await listarPixels({ token: 'TKN', conta: '123', fetchFn })
    expect(r).toEqual([{ id: '1195574716351683', name: 'Pixel BNR' }])
    const url = new URL(fetchFn.mock.calls[0][0])
    expect(url.pathname).toMatch(/\/act_123\/adspixels$/)
    expect(url.searchParams.get('access_token')).toBe('TKN')
  })
  it('CF-05 aceita o ID da conta com ou sem o prefixo act_', async () => {
    const fetchFn = vi.fn(async () => resposta({ data: [] }))
    await listarPixels({ token: 'T', conta: 'act_999', fetchFn })
    expect(new URL(fetchFn.mock.calls[0][0]).pathname).toMatch(/\/act_999\/adspixels$/)
  })
  it('CF-06 relatório consulta insights e extrai leads', async () => {
    const fetchFn = vi.fn(async () =>
      resposta({ data: [{ campaign_name: 'Casal', spend: '50.00', impressions: '1000', clicks: '40', cpc: '1.25', actions: [{ action_type: 'lead', value: '5' }] }] }),
    )
    const linhas = await relatorio({ token: 'T', conta: '1', periodo: 'last_30d', nivel: 'campaign', fetchFn })
    const url = new URL(fetchFn.mock.calls[0][0])
    expect(url.pathname).toMatch(/\/act_1\/insights$/)
    expect(url.searchParams.get('date_preset')).toBe('last_30d')
    expect(url.searchParams.get('level')).toBe('campaign')
    expect(linhas[0]).toMatchObject({ nome: 'Casal', gasto: 50, impressoes: 1000, cliques: 40, cpc: 1.25, leads: 5 })
    expect(formatarTabela(linhas)).toContain('Casal')
  })
  it('CF-06 sem ações o lead é zero', async () => {
    const fetchFn = vi.fn(async () => resposta({ data: [{ campaign_name: 'X', spend: '0', impressions: '0', clicks: '0' }] }))
    const [l] = await relatorio({ token: 'T', conta: '1', fetchFn })
    expect(l.leads).toBe(0)
    expect(l.cpc).toBe(0)
  })
  it('CI-04 sem token ou conta, erro claro e nenhuma chamada de rede', () => {
    expect(() => lerConfig({})).toThrow(/META_ACCESS_TOKEN/)
    expect(() => lerConfig({ META_ACCESS_TOKEN: 'a' })).toThrow(/META_AD_ACCOUNT_ID/)
    expect(lerConfig({ META_ACCESS_TOKEN: 'a', META_AD_ACCOUNT_ID: '1' })).toEqual({ token: 'a', conta: '1' })
  })
  it('CI-05 erro da API vira mensagem amigável sem vazar o token', async () => {
    const fetchFn = vi.fn(async () => resposta({ error: { message: 'Invalid OAuth access token SEGREDO123' } }, false))
    await expect(listarPixels({ token: 'SEGREDO123', conta: '1', fetchFn })).rejects.toThrow(/Meta recusou/)
    await listarPixels({ token: 'SEGREDO123', conta: '1', fetchFn }).catch((e) => expect(e.message).not.toContain('SEGREDO123'))
  })
  it('CI-06 .env.meta está no .gitignore', () => {
    expect(readFileSync('.gitignore', 'utf8')).toMatch(/^\.env\.meta$/m)
  })
})

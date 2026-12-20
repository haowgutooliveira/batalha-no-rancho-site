import { negocio } from '../src/data/negocio.js'

const LAT = '-22.68984'
const LNG = '-45.504604'
const FTID = '0x94cc8f31bab0341b:0x9761121052c56959'

describe('mapa de Como chegar aponta para a ficha oficial do Rancho', () => {
  it('CF-01 o embed fica centrado na ficha, com nome e coordenadas', () => {
    const u = new URL(negocio.mapas.embed)
    expect(u.searchParams.get('ll')).toBe(`${LAT},${LNG}`)
    // o nome do negócio faz o cartão da ficha carregar (só coordenadas dá "Não foi possível carregar")
    expect(u.searchParams.get('q')).toMatch(/^Batalha No Rancho/)
    expect(u.searchParams.get('output')).toBe('embed')
    expect(u.searchParams.get('t')).toBe('k') // satélite por padrão
  })
  it('CF-02 "Abrir no Google Maps" abre a ficha pelo identificador do lugar', () => {
    const u = new URL(negocio.mapas.google)
    expect(u.hostname).toBe('www.google.com')
    expect(u.searchParams.get('ftid')).toBe(FTID)
  })
  it('CF-02 o Waze navega pelas coordenadas da ficha', () => {
    const u = new URL(negocio.mapas.waze)
    expect(u.searchParams.get('ll')).toBe(`${LAT},${LNG}`)
    expect(u.searchParams.get('navigate')).toBe('yes')
  })
  it('CI-01 nenhum link usa o texto do endereço nem o ponto antigo', () => {
    const todos = JSON.stringify(negocio.mapas)
    expect(todos).not.toMatch(/Pedro\+?Paulo|Pedro%20Paulo|22\.694|45\.5034/i)
  })
  it('CI-02 nenhum link carrega chave de API', () => {
    expect(JSON.stringify(negocio.mapas)).not.toMatch(/[?&]key=/i)
  })
  it('CF-03 o endereço escrito continua o mesmo', () => {
    expect(negocio.endereco.linha).toContain('Av. Pedro Paulo, 7997')
    expect(negocio.endereco.cidade).toBe('Campos do Jordão, SP')
  })
})

describe('carregamento do mapa', () => {
  it('CF-04 o iframe do mapa carrega já na abertura da página, sem lazy', async () => {
    const fontes = import.meta.glob('../src/views/ComoChegarView.vue', { query: '?raw', import: 'default', eager: true })
    const src = Object.values(fontes)[0]
    const iframe = src.match(/<iframe[^>]*>/)[0]
    expect(iframe).toContain('negocio.mapas.embed')
    expect(iframe).not.toMatch(/loading="lazy"/)
  })
})

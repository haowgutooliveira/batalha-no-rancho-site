import { readFileSync } from 'node:fs'

const html = readFileSync('index.html', 'utf8')
const ID = 'GTM-PXCBVSC2'

describe('Google Tag Manager', () => {
  it('CF-01 o head carrega o snippet oficial do GTM com o ID do contêiner', () => {
    const head = html.slice(html.indexOf('<head>'), html.indexOf('</head>'))
    expect(head).toContain('googletagmanager.com/gtm.js?id=')
    expect(head).toContain("'gtm.start'")
    expect(head).toContain("'dataLayer'")
    expect(head).toContain(`'${ID}'`)
  })
  it('CF-02 o noscript com iframe vem logo após abrir o body, antes do app', () => {
    const body = html.slice(html.indexOf('<body>'))
    expect(body).toContain(`<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${ID}"`)
    expect(body.indexOf('<noscript>')).toBeLessThan(body.indexOf('id="app"'))
  })
  it('CI-01 o ID é literal: sem placeholder nem variável de ambiente', () => {
    expect(html).not.toMatch(/%VITE_|\$\{|undefined/)
  })
  it('CI-02 não usa gtag() no index (GA4 segue só no código, sem config duplicado)', () => {
    expect(html).not.toMatch(/gtag\(/)
  })
})

describe('Política de privacidade e o GTM', () => {
  const texto = readFileSync('src/views/PrivacidadeView.vue', 'utf8')
  it('CF-05 informa que o Google Tag Manager carrega em toda visita', () => {
    expect(texto).toContain('Google Tag Manager')
    expect(texto).toMatch(/Google Tag Manager[^<]*(sempre|todas as visitas|em toda visita)/)
  })
  it('CI-03 não afirma mais que nenhum script de terceiros carrega se recusar', () => {
    expect(texto).not.toContain('nenhum script de terceiros é carregado')
  })
})

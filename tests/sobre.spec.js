import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import axe from 'axe-core'
import { routes } from '../src/router/routes.js'
import { negocio } from '../src/data/negocio.js'

async function ir() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push('/sobre')
  await router.isReady()
  const w = mount({ template: '<RouterView />' }, { global: { plugins: [router, createHead()] } })
  await flushPromises()
  return w
}

describe('/sobre: redesign visual', () => {
  it('CF-01 topo em tela cheia com a foto da chegada prioritária, h1, logo e polaroid', async () => {
    const w = await ir()
    const topo = w.find('section.sobre-topo')
    const fundo = topo.find('.sobre-topo__fundo img')
    expect(fundo.attributes('data-foto')).toBe('passo-chegada')
    expect(fundo.attributes('fetchpriority')).toBe('high')
    expect(topo.find('h1').text()).toBe('Sobre o Batalha no Rancho')
    expect(topo.find('img.logo').exists()).toBe(true)
    expect(topo.find('.polaroid').exists()).toBe(true)
  })

  it('CF-02 história com os 3 números grandes', async () => {
    const w = await ir()
    const bloco = w.find('[data-bloco="historia"]')
    const numeros = bloco.findAll('.numero')
    expect(numeros.length).toBe(3)
    const t = bloco.text()
    for (const n of ['4,8', '1999', '2 mi m²']) expect(t).toContain(n)
  })

  it('CF-03 parede de avaliações: destaque em faixa larga e 8 cartões', async () => {
    const w = await ir()
    const bloco = w.find('[data-bloco="depoimentos"]')
    expect(bloco.find('h2').text()).toBe('O que dizem quem já foi')
    expect(bloco.find('.depoimento--destaque blockquote').text()).toBe('O melhor paintball de Campos do Jordão.')
    expect(bloco.findAll('.parede-avaliacoes .depoimento').length).toBe(8)
    expect(bloco.text()).toContain('4,8 no Google')
  })

  it('CF-04 segurança com o texto atual e o botão de reserva', async () => {
    const w = await ir()
    const bloco = w.find('[data-bloco="seguranca"]')
    expect(bloco.text()).toContain(`A idade mínima é de ${negocio.idadeMinima} anos`)
    expect(bloco.findAll('button').some((b) => /Reservar/.test(b.text()))).toBe(true)
  })

  it('CI-02 a copy atual da /sobre continua intacta', async () => {
    const w = await ir()
    const t = w.text()
    for (const trecho of [
      'Sobre o Batalha no Rancho',
      `Paintball em time, dentro da ${negocio.endereco.fazenda}, em Campos do Jordão.`,
      'O campo fica no meio das araucárias, em uma fazenda de mais de 2 milhões de m². A equipe do Rancho trabalha com ecoturismo desde 1999.',
      'A ideia é simples: em uma cidade onde quase tudo é para olhar, aqui o grupo vira time e vive uma história junto.',
      'O campo e a turma',
      'Máscara, pescoceira, colete e macacão estão incluídos.',
    ]) expect(t, trecho).toContain(trecho)
  })

  it('CI-03 um h1, sem R$ e sem violações no axe', async () => {
    const w = await ir()
    expect(w.findAll('h1').length).toBe(1)
    expect(w.text()).not.toMatch(/R\$ ?\d/)
    document.body.appendChild(w.element)
    const r = await axe.run(w.element, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })
    w.element.remove()
    expect(r.violations.map((v) => v.id)).toEqual([])
  }, 30000)
})

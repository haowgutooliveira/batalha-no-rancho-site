import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import { vi, beforeEach } from 'vitest'
import axe from 'axe-core'
import { routes } from '../src/router/routes.js'

async function ir() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push('/')
  await router.isReady()
  const w = mount({ template: '<RouterView />' }, { global: { plugins: [router, createHead()] } })
  await flushPromises()
  return w
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-10T21:00:00'))
})

describe('Home: redesign visual', () => {
  it('CF-02 topo em tela cheia com a foto do time prioritária, botão de reserva e polaroids', async () => {
    const w = await ir()
    const topo = w.find('section.hero')
    expect(topo.classes()).toContain('home-topo')
    const fundo = topo.find('.home-topo__fundo img')
    expect(fundo.attributes('data-foto')).toBe('topo-time')
    expect(fundo.attributes('fetchpriority')).toBe('high')
    expect(topo.findAll('button').some((b) => /Reservar/.test(b.text()))).toBe(true)
    expect(topo.findAll('.polaroid').length).toBe(2)
  })

  it('CF-04 depoimentos: um destaque, 8 cartões e a nota do Google', async () => {
    const w = await ir()
    const bloco = w.find('[data-bloco="depoimentos"]')
    expect(bloco.find('.depoimento--destaque blockquote').text()).toBe('O melhor paintball de Campos do Jordão.')
    expect(bloco.findAll('.depoimento:not(.depoimento--destaque)').length).toBe(8)
    expect(bloco.text()).toContain('4,8')
    expect(bloco.find('h2').text()).toBe('O que dizem quem já foi')
  })

  it('CF-05 incluso em painel com os textos atuais', async () => {
    const w = await ir()
    const t = w.find('[data-bloco="incluso"]').text()
    expect(t).toContain('Tudo incluso')
    expect(t).toContain('Não cobramos estacionamento nem entrada')
  })

  it('CF-06 o campo em mosaico com 6 fotos e alt', async () => {
    const w = await ir()
    const bloco = w.find('[data-bloco="campo"]')
    expect(bloco.find('.mosaico-home').exists()).toBe(true)
    const fotos = bloco.findAll('img')
    expect(fotos.length).toBe(6)
    for (const f of fotos) expect(f.attributes('alt')).toBeTruthy()
  })

  it('CI-02 a copy atual da Home continua intacta', async () => {
    const w = await ir()
    const t = w.text()
    for (const trecho of [
      'Paintball em time, no meio da mata de araucárias.',
      'Em Campos do Jordão todo mundo olha a paisagem. No Batalha, vocês entram nela.',
      'Abrimos de sexta a domingo, feriados e férias, das 10h às 16h',
      'Escolha o seu jogo',
      'Duelo de casais: dois casais, dois times.',
      'O que está incluso no jogo',
      'O campo: barricadas no meio da mata',
      'Troncos, barricadas de madeira e araucárias fazem a cobertura do jogo.',
      'Para quem está planejando a viagem',
      'Estacionamento sem cobrança.',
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

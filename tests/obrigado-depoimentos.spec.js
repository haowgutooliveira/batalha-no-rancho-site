import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import { vi } from 'vitest'
import { routes } from '../src/router/routes.js'

vi.mock('../src/data/depoimentos.js', () => ({
  depoimentos: [{ texto: 'Foi o melhor passeio da viagem.', autor: 'Ana', origem: 'Google', data: '2026-11' }],
}))

describe('/obrigado com depoimentos reais cadastrados', () => {
  it('CF-03 o bloco de depoimentos aparece com texto e autor', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    router.push('/obrigado')
    await router.isReady()
    const w = mount({ template: '<RouterView />' }, { global: { plugins: [router, createHead()] } })
    await flushPromises()
    const bloco = w.find('[data-bloco="depoimentos"]')
    expect(bloco.exists()).toBe(true)
    expect(bloco.find('blockquote').text()).toContain('melhor passeio')
    expect(bloco.find('figcaption').text()).toContain('Ana')
  })
})

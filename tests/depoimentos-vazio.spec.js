import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import { vi } from 'vitest'
import { routes } from '../src/router/routes.js'

vi.mock('../src/data/depoimentos.js', () => ({ depoimentos: [] }))

describe('Sem depoimentos cadastrados', () => {
  it.each(['/', '/reservar', '/obrigado', '/sobre'])('CI-01 %s não mostra o bloco de depoimentos', async (rota) => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    router.push(rota)
    await router.isReady()
    const w = mount({ template: '<RouterView />' }, { global: { plugins: [router, createHead()] } })
    await flushPromises()
    expect(w.find('h1').exists()).toBe(true)
    expect(w.find('[data-bloco="depoimentos"]').exists()).toBe(false)
  })
})

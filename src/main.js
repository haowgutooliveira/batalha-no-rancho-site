import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router/routes.js'
import { track } from './lib/tracking.js'
import './assets/main.css'

export const createApp = ViteSSG(
  App,
  { routes, base: import.meta.env.BASE_URL, scrollBehavior: (to, from, saved) => saved || (to.hash ? { el: to.hash, behavior: 'smooth' } : { top: 0 }) },
  ({ router, isClient }) => {
    if (!isClient) return
    router.afterEach((to) => {
      track('page_view', { pagina: to.path, origem: to.query.p || '' })
      // leva o foco ao conteúdo ao trocar de página (leitores de tela e teclado)
      requestAnimationFrame(() => document.getElementById('conteudo')?.focus({ preventScroll: true }))
    })
  },
)

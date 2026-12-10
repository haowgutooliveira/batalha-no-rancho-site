
export const routes = [
  { path: '/', component: () => import('../views/HomeView.vue') },
  { path: '/reservar', component: () => import('../views/ReservarView.vue'), meta: { semMenu: true } },
  { path: '/obrigado', component: () => import('../views/ObrigadoView.vue'), meta: { semMenu: true, semFixo: true, noindex: true } },
  { path: '/incluso-e-regras', component: () => import('../views/IncluidoRegrasView.vue') },
  { path: '/preco-e-regras', redirect: '/incluso-e-regras' },
  { path: '/como-chegar', component: () => import('../views/ComoChegarView.vue') },
  { path: '/sobre', component: () => import('../views/SobreView.vue') },
  { path: '/blog', component: () => import('../views/BlogView.vue') },
  { path: '/blog/:slug', component: () => import('../views/ArtigoView.vue') },
  { path: '/privacidade', component: () => import('../views/PrivacidadeView.vue') },
  { path: '/guia-de-componentes', component: () => import('../views/GuiaComponentesView.vue'), meta: { noindex: true } },
  { path: '/404', component: () => import('../views/NotFoundView.vue'), meta: { noindex: true } },
  { path: '/:pathMatch(.*)*', component: () => import('../views/NotFoundView.vue'), meta: { noindex: true } },
]

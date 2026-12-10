import { useHead } from '@unhead/vue'
import { negocio } from '../data/negocio.js'

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://haowgutooliveira.github.io').replace(/\/$/, '')
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
export const urlDe = (caminho) => `${SITE_URL}${BASE}${caminho === '/' ? '/' : `${caminho}/`}`

export function schemaNegocio() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: negocio.nome,
    description: 'Paintball em time na mata de araucárias, em Campos do Jordão.',
    url: urlDe('/'),
    telephone: `+${negocio.whatsapp}`,
    sameAs: [negocio.instagram],
    priceRange: `R$ ${negocio.preco} por pessoa`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Pedro Paulo, 7997',
      addressLocality: 'Campos do Jordão',
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: negocio.horario.abre, closes: negocio.horario.fecha },
    ],
  }
}

export function useSeo({ titulo, descricao, caminho = '/', noindex = false, jsonld = [], tipo = 'website' }) {
  const url = urlDe(caminho)
  const imagem = `${SITE_URL}${BASE}/og.png`
  useHead({
    title: titulo,
    meta: [
      { name: 'description', content: descricao },
      { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' },
      { property: 'og:title', content: titulo },
      { property: 'og:description', content: descricao },
      { property: 'og:type', content: tipo },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imagem },
      { property: 'og:locale', content: 'pt_BR' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: jsonld.map((j) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(j) })),
  })
}

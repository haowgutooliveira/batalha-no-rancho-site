<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { buscarPost, posts } from '../content/index.js'
import { nomePilar } from '../data/pilares.js'
import { useSeo, urlDe } from '../composables/useSeo.js'
import BatalhaCard from '../components/base/BatalhaCard.vue'
import BasePhoto from '../components/base/BasePhoto.vue'
import { capas } from '../data/capas.js'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const router = useRouter()
const post = computed(() => buscarPost(route.params.slug))

function dividir(html) {
  const idx = [...html.matchAll(/<h2 /g)].map((m) => m.index)
  if (idx.length < 3) return [html, '']
  const alvo = html.length * 0.35
  const corte = idx.slice(1).reduce((a, b) => (Math.abs(b - alvo) < Math.abs(a - alvo) ? b : a))
  return [html.slice(0, corte), html.slice(corte)]
}
const partes = computed(() => (post.value ? dividir(post.value.html) : ['', '']))
const relacionados = computed(() => {
  const p = post.value
  if (!p) return []
  const mesmo = posts.filter((x) => x.slug !== p.slug && x.pilar === p.pilar)
  const resto = posts.filter((x) => x.slug !== p.slug && x.pilar !== p.pilar)
  return [...mesmo, ...resto].slice(0, 3)
})
const fmt = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

if (post.value) {
  const p = post.value
  const caminho = `/blog/${p.slug}`
  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: p.titulo,
      description: p.resumo,
      datePublished: p.data,
      dateModified: p.data,
      mainEntityOfPage: urlDe(caminho),
      author: { '@type': 'Organization', name: 'Batalha no Rancho' },
      publisher: { '@type': 'Organization', name: 'Batalha no Rancho' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: urlDe('/') },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: urlDe('/blog') },
        { '@type': 'ListItem', position: 3, name: p.titulo, item: urlDe(caminho) },
      ],
    },
  ]
  if (p.faq?.length) {
    jsonld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.pergunta, acceptedAnswer: { '@type': 'Answer', text: f.resposta } })),
    })
  }
  useSeo({ titulo: p.seoTitulo || p.titulo, descricao: p.resumo, caminho, jsonld, tipo: 'article' })
}

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

// vídeo: troca o botão pelo player só no toque; links internos navegam sem recarregar
function aoClicar(e) {
  const play = e.target.closest?.('.video__play[data-yt]')
  if (play) {
    const f = document.createElement('iframe')
    f.src = `https://www.youtube-nocookie.com/embed/${play.dataset.yt}?autoplay=1&rel=0`
    f.title = play.dataset.titulo
    f.allow = 'autoplay; encrypted-media; picture-in-picture'
    f.allowFullscreen = true
    play.replaceWith(f)
    return
  }
  const a = e.target.closest?.('a[data-interno]')
  if (a && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    router.push(a.getAttribute('href').slice(BASE.length) || '/')
  }
}
</script>

<template>
  <NotFoundView v-if="!post" />
  <article v-else @click="aoClicar">
    <header class="container artigo-topo">
      <p class="crumb"><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">·</span><span class="tag" style="background: var(--amarelo)">{{ nomePilar(post.pilar) }}</span></p>
      <h1>{{ post.titulo }}</h1>
      <p class="meta">Atualizado em {{ fmt(post.data) }} · {{ post.leitura }} min de leitura</p>
    </header>

    <div class="artigo-capa"><div class="moldura"><BasePhoto :id="capas[post.slug]" eager sizes="(min-width: 1280px) 1240px, 100vw" /></div></div>

    <div class="artigo-grade">
      <aside v-if="post.secoes.length" class="artigo-lateral">
        <details class="sumario" open>
          <summary>Neste artigo</summary>
          <ol>
            <li v-for="s in post.secoes.filter((x) => x.nivel === 2)" :key="s.id"><a :href="`#${s.id}`">{{ s.titulo }}</a></li>
          </ol>
        </details>
      </aside>

      <div class="artigo">
        <div class="artigo__corpo" v-html="partes[0]" />
        <template v-if="partes[1]">
          <p class="artigo__aviso">Neste dia, tem aventura</p>
          <BatalhaCard local="blog" foto="pais-filhos" />
          <div class="artigo__corpo" v-html="partes[1]" />
        </template>

        <BatalhaCard local="blog" />

        <div class="leia-tambem">
          <h2>Leia também</h2>
          <div class="leia-tambem__lista">
            <RouterLink v-for="p in relacionados" :key="p.slug" class="leia-tambem__item" :to="`/blog/${p.slug}`">
              <span class="leia-tambem__capa"><BasePhoto :id="capas[p.slug]" decorativa sizes="84px" /></span>
              <span class="leia-tambem__titulo">{{ p.titulo }}</span>
              <span class="leia-tambem__seta" aria-hidden="true">→</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

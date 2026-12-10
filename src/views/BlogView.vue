<script setup>
import { ref, computed } from 'vue'
import { posts } from '../content/index.js'
import { pilares, nomePilar } from '../data/pilares.js'
import { useSeo } from '../composables/useSeo.js'
import BasePhoto from '../components/base/BasePhoto.vue'
import { capas } from '../data/capas.js'

useSeo({
  titulo: 'Blog: Campos do Jordão além da paisagem | Batalha no Rancho',
  descricao: 'Roteiros, passeios e ideias para quem quer ir além do Capivari em Campos do Jordão: do Horto Florestal à aventura na mata.',
  caminho: '/blog',
})

const ativo = ref('')
const usados = computed(() => pilares.filter((p) => posts.some((x) => x.pilar === p.id)))
const lista = computed(() => (ativo.value ? posts.filter((p) => p.pilar === ativo.value) : posts))
const destaque = computed(() => lista.value[0])
const resto = computed(() => lista.value.slice(1))
const fmt = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div>
    <section class="container blog-topo" style="padding: clamp(28px, 5vw, 64px) 0 clamp(24px, 3vw, 36px)">
      <h1>Para quem quer ir além do Capivari</h1>
      <p class="lead">Roteiros e ideias para Campos do Jordão, do Horto Florestal à aventura na mata.</p>
      <div class="chips-filtro" role="group" aria-label="Filtrar por assunto">
        <button type="button" class="pilar-chip" :aria-pressed="ativo === ''" @click="ativo = ''">Todos</button>
        <button v-for="p in usados" :key="p.id" type="button" class="pilar-chip" :aria-pressed="ativo === p.id" @click="ativo = p.id">{{ p.nome }}</button>
      </div>
    </section>

    <section class="container" style="padding-bottom: clamp(56px, 8vw, 100px)" aria-label="Artigos">
      <article v-if="destaque" class="destaque-post cartao--link" data-testid="post-card">
        <div class="destaque-post__foto"><BasePhoto :id="capas[destaque.slug]" decorativa sizes="(min-width: 860px) 50vw, 100vw" /></div>
        <div class="destaque-post__texto">
          <p class="tag">{{ nomePilar(destaque.pilar) }}</p>
          <h2><RouterLink class="cartao__link" :to="`/blog/${destaque.slug}`">{{ destaque.titulo }}</RouterLink></h2>
          <p>{{ destaque.resumo }}</p>
          <p class="meta">{{ fmt(destaque.data) }} · {{ destaque.leitura }} min de leitura</p>
        </div>
      </article>
      <div class="cartoes cartoes--3">
        <article v-for="p in resto" :key="p.slug" class="cartao post-card cartao--foto cartao--link" data-testid="post-card">
          <div class="cartao__foto"><BasePhoto :id="capas[p.slug]" decorativa sizes="(min-width: 760px) 30vw, 100vw" /></div>
          <div class="cartao__txt">
            <p class="tag">{{ nomePilar(p.pilar) }}</p>
            <h2><RouterLink class="cartao__link" :to="`/blog/${p.slug}`">{{ p.titulo }}</RouterLink></h2>
            <p class="resumo">{{ p.resumo }}</p>
            <p class="meta">{{ fmt(p.data) }} · {{ p.leitura }} min de leitura</p>
          </div>
        </article>
      </div>
      <p role="status" class="meta" style="margin-top: 28px">{{ lista.length }} {{ lista.length === 1 ? 'artigo' : 'artigos' }}</p>
    </section>
  </div>
</template>

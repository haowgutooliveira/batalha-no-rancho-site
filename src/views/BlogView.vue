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
const fmt = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <section class="secao">
    <div class="container">
      <h1>Para quem quer ir além do Capivari</h1>
      <p class="lead">Roteiros e ideias para Campos do Jordão, do Horto Florestal à aventura na mata.</p>
      <div class="chips-filtro" role="group" aria-label="Filtrar por assunto">
        <button type="button" class="pilar-chip" :aria-pressed="ativo === ''" @click="ativo = ''">Todos</button>
        <button v-for="p in usados" :key="p.id" type="button" class="pilar-chip" :aria-pressed="ativo === p.id" @click="ativo = p.id">{{ p.nome }}</button>
      </div>
      <div class="cartoes cartoes--2">
        <article v-for="p in lista" :key="p.slug" class="cartao post-card cartao--foto cartao--link" data-testid="post-card">
          <div class="cartao__foto"><BasePhoto :id="capas[p.slug]" decorativa sizes="(min-width: 760px) 45vw, 100vw" /></div>
          <p class="tag">{{ nomePilar(p.pilar) }}</p>
          <h2 class="h3" style="font-size: 1.3rem"><RouterLink class="cartao__link" :to="`/blog/${p.slug}`">{{ p.titulo }}</RouterLink></h2>
          <p>{{ p.resumo }}</p>
          <p class="meta">{{ fmt(p.data) }} · {{ p.leitura }} min de leitura</p>
        </article>
      </div>
      <p role="status" class="meta">{{ lista.length }} {{ lista.length === 1 ? 'artigo' : 'artigos' }}</p>
    </div>
  </section>
</template>

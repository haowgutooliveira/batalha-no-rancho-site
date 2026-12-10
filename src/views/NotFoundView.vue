<script setup>
import { useSeo } from '../composables/useSeo.js'
import { posts } from '../content/index.js'
import ReserveButton from '../components/base/ReserveButton.vue'
useSeo({ titulo: 'Página não encontrada | Batalha no Rancho', descricao: 'Página não encontrada.', caminho: '/404', noindex: true })
</script>

<template>
  <section class="secao">
    <div class="container texto">
      <h1>Não encontramos essa página</h1>
      <p class="lead">O endereço pode ter mudado. Estes caminhos ajudam:</p>
      <ul class="lista-simples">
        <li><RouterLink to="/">Página inicial</RouterLink></li>
        <li><RouterLink to="/incluso-e-regras">O que está incluso e regras</RouterLink></li>
        <li><RouterLink to="/blog">Blog</RouterLink></li>
        <li v-for="p in posts.slice(0, 2)" :key="p.slug"><RouterLink :to="`/blog/${p.slug}`">{{ p.titulo }}</RouterLink></li>
      </ul>
      <ReserveButton local="pagina" />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import ReserveButton from './base/ReserveButton.vue'
import logo from '../assets/icone-horizontal.svg'

const aberto = ref(false)
const links = [
  ['/incluso-e-regras', 'Incluso e regras'],
  ['/como-chegar', 'Como chegar'],
  ['/blog', 'Blog'],
  ['/sobre', 'Sobre'],
]
</script>

<template>
  <header class="topo">
    <div class="container topo__linha">
      <RouterLink to="/" class="marca" aria-label="Batalha no Rancho, página inicial"><img :src="logo" alt="" width="140" height="46" /></RouterLink>
      <nav class="menu" aria-label="Principal">
        <RouterLink v-for="[to, nome] in links" :key="to" :to="to">{{ nome }}</RouterLink>
      </nav>
      <div class="topo__acao"><ReserveButton local="topo" /></div>
      <button type="button" class="menu-btn" :aria-expanded="aberto" aria-controls="menu-mobile" @click="aberto = !aberto">Menu</button>
    </div>
    <nav id="menu-mobile" class="container menu-mobile" :class="{ aberto }" aria-label="Principal (celular)">
      <RouterLink v-for="[to, nome] in links" :key="to" :to="to" @click="aberto = false">{{ nome }}</RouterLink>
    </nav>
  </header>
</template>

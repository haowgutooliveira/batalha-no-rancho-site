<script setup>
import BasePhoto from './BasePhoto.vue'

// Foto com moldura branca e legenda manuscrita, levemente inclinada (identidade do redesign).
// A posição e a inclinação vêm da classe que o chamador aplica (.polaroid--a, .polaroid--b ou .polaroid--solto).
defineProps({
  id: { type: String, required: true }, // id da foto em src/data/fotos.js
  legenda: { type: String, default: '' },
  decorativa: { type: Boolean, default: false },
  sizes: { type: String, default: '(min-width: 900px) 20vw, 40vw' },
})
</script>

<template>
  <figure class="polaroid">
    <BasePhoto :id="id" :decorativa="decorativa" :sizes="sizes" />
    <figcaption v-if="legenda">{{ legenda }}</figcaption>
  </figure>
</template>

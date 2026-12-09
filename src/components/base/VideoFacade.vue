<script setup>
import { ref } from 'vue'
defineProps({ youtubeId: { type: String, required: true }, titulo: { type: String, required: true } })
const tocado = ref(false)
</script>

<template>
  <div class="video">
    <iframe
      v-if="tocado"
      :src="`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`"
      :title="titulo"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen
    />
    <button v-else type="button" class="video__play" :aria-label="`Reproduzir vídeo: ${titulo}`" @click="tocado = true">
      <span aria-hidden="true">▶</span>
      <span class="video__titulo">{{ titulo }}</span>
    </button>
  </div>
</template>

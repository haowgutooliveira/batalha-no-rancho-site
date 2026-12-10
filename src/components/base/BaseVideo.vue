<script setup>
import { ref, computed, onMounted } from 'vue'
import { videos } from '../../data/fotos.js'
import { urlMidia } from '../../lib/midia.js'

const props = defineProps({
  id: { type: String, required: true },
  modo: { type: String, default: 'player' }, // 'player' | 'loop'
})
const v = computed(() => videos[props.id])
const tocar = ref(false)
const rodando = ref(false)
const mudo = (el) => { if (el) el.muted = true }

onMounted(() => {
  // loop só roda se a pessoa não pediu menos movimento
  tocar.value = !(typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
})
</script>

<template>
  <figure v-if="v && modo === 'player'" class="midia-video">
    <video controls preload="none" playsinline :poster="urlMidia(v.poster)" :width="v.w" :height="v.h">
      <source :src="urlMidia(v.arquivo)" type="video/mp4" />
    </video>
    <figcaption class="meta">{{ v.titulo }}</figcaption>
  </figure>
  <div v-else-if="v" class="midia-video midia-video--loop" :class="{ 'midia-video--ativo': rodando }" aria-hidden="true">
    <video v-if="tocar" :ref="mudo" @playing="rodando = true" autoplay muted loop playsinline :poster="urlMidia(v.poster)" :width="v.w" :height="v.h">
      <source :src="urlMidia(v.arquivo)" type="video/mp4" />
    </video>
    <img v-else :src="urlMidia(v.poster)" alt="" :width="v.w" :height="v.h" />
  </div>
</template>

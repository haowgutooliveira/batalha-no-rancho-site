<script setup>
import { computed } from 'vue'
import { fotos } from '../../data/fotos.js'
import { urlMidia } from '../../lib/midia.js'

const props = defineProps({
  id: { type: String, required: true },
  eager: { type: Boolean, default: false },
  decorativa: { type: Boolean, default: false },
  sizes: { type: String, default: '(min-width: 960px) 50vw, 100vw' },
})
const foto = computed(() => fotos[props.id])
const arquivo = (l) => urlMidia(`img/${props.id}-${l}.webp`)
const srcset = computed(() => foto.value.larguras.map((l) => `${arquivo(l)} ${l}w`).join(', '))
const maior = computed(() => arquivo(foto.value.larguras[foto.value.larguras.length - 1]))
</script>

<template>
  <picture v-if="foto" class="foto">
    <source type="image/webp" :srcset="srcset" :sizes="sizes" />
    <img
      :src="maior"
      :alt="decorativa ? '' : foto.alt"
      :data-foto="id"
      :width="foto.w"
      :height="foto.h"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    />
  </picture>
  <div v-else class="foto foto--vazia" aria-hidden="true" />
</template>

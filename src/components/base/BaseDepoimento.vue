<script setup>
import { computed } from 'vue'

// Depoimento real de cliente: estrelas, texto, avatar com a inicial, autor e origem.
// Uso: <BaseDepoimento texto="..." autor="Nome" origem="Avaliação no Google" :nota="5" destaque />
// Sem texto ou sem autor não renderiza nada; nota fora de 1 a 5 é tratada como 5.
const props = defineProps({
  texto: { type: String, default: '' },
  autor: { type: String, default: '' },
  origem: { type: String, default: '' },
  nota: { type: [Number, String], default: 5 },
  destaque: { type: Boolean, default: false },
})
const valido = computed(() => props.texto.trim() && props.autor.trim())
const estrelas = computed(() => {
  const n = Number(props.nota)
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 5
})
const inicial = computed(() => props.autor.trim().charAt(0).toUpperCase())
</script>

<template>
  <figure v-if="valido" class="depoimento" :class="{ 'depoimento--destaque': destaque }">
    <span class="depoimento__estrelas" role="img" :aria-label="`${estrelas} de 5 estrelas`">
      <svg v-for="i in 5" :key="i" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" :class="{ 'depoimento__estrela--vazia': i > estrelas }"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>
    </span>
    <blockquote>{{ texto }}</blockquote>
    <figcaption>
      <span class="depoimento__avatar" aria-hidden="true">{{ inicial }}</span>
      <span><strong>{{ autor }}</strong><span v-if="origem" class="depoimento__origem">{{ origem }}</span></span>
    </figcaption>
  </figure>
</template>

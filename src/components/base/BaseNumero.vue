<script setup>
import { computed } from 'vue'

// Número grande com legenda (prova em números). Sem valores em reais.
// Uso: <BaseNumero numero="1999" legenda="equipe no ecoturismo desde então" variante="escuro|areia|verde|amarelo" />
const props = defineProps({
  numero: { type: String, required: true },
  legenda: { type: String, required: true },
  variante: { type: String, default: 'areia' },
})
const classe = computed(() => `numero--${['escuro', 'areia', 'verde', 'amarelo'].includes(props.variante) ? props.variante : 'areia'}`)
</script>

<template>
  <div class="numero" :class="classe">
    <p class="numero__valor">{{ numero }}</p>
    <p class="numero__legenda">{{ legenda }}</p>
  </div>
</template>

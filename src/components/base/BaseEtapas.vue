<script setup>
import { computed } from 'vue'

// Linha do tempo de etapas: o que já foi feito, o que acontece agora e o que vem depois.
// Uso: <BaseEtapas :etapas="[{ titulo, texto, estado: 'feito' | 'atual' | 'pendente' }]" />
// A etapa atual recebe aria-current="step"; estado desconhecido é tratado como pendente.
const props = defineProps({ etapas: { type: Array, default: () => [] } })
const ESTADOS = ['feito', 'atual', 'pendente']
const itens = computed(() => props.etapas.map((e) => ({ ...e, estado: ESTADOS.includes(e.estado) ? e.estado : 'pendente' })))
</script>

<template>
  <ol v-if="itens.length" class="etapas">
    <li v-for="e in itens" :key="e.titulo" class="etapas__item" :class="`etapas__item--${e.estado}`" :aria-current="e.estado === 'atual' ? 'step' : undefined">
      <span class="etapas__marca" aria-hidden="true">
        <svg v-if="e.estado === 'feito'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <div>
        <p class="etapas__titulo">{{ e.titulo }}<span v-if="e.estado === 'feito'" class="sr-only"> (concluída)</span><span v-else-if="e.estado === 'atual'" class="sr-only"> (etapa atual)</span></p>
        <p v-if="e.texto" class="etapas__texto">{{ e.texto }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup>
defineProps({
  href: { type: String, default: '' },
  variant: { type: String, default: 'primario' }, // primario | secundario | escuro | texto
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
  seta: { type: Boolean, default: false }, // acrescenta "→" por CSS (não entra no texto do botão)
})
defineEmits(['click'])
</script>

<template>
  <a v-if="href" :href="href" class="btn" :class="[`btn--${variant}`, { 'btn--block': block, 'btn--seta': seta }]" @click="$emit('click', $event)"><slot /></a>
  <button v-else type="button" class="btn" :class="[`btn--${variant}`, { 'btn--block': block, 'btn--seta': seta }]" :disabled="disabled" @click="$emit('click', $event)"><slot /></button>
</template>

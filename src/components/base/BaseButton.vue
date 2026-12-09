<script setup>
defineProps({
  href: { type: String, default: '' },
  variant: { type: String, default: 'primario' }, // primario | secundario | texto
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
})
defineEmits(['click'])
</script>

<template>
  <a v-if="href" :href="href" class="btn" :class="[`btn--${variant}`, { 'btn--block': block }]" @click="$emit('click', $event)"><slot /></a>
  <button v-else type="button" class="btn" :class="[`btn--${variant}`, { 'btn--block': block }]" :disabled="disabled" @click="$emit('click', $event)"><slot /></button>
</template>

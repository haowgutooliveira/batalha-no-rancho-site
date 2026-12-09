<script setup>
import ReserveButton from './ReserveButton.vue'
defineProps({ oculto: { type: Boolean, default: false } })
</script>

<template>
  <div v-if="!oculto" class="sticky-bar">
    <ReserveButton local="fixo" block />
  </div>
</template>

<script setup>
defineProps({ tipo: { type: String, default: 'info' } }) // info | erro | sucesso
</script>

<template>
  <div class="alert" :class="`alert--${tipo}`" :role="tipo === 'erro' ? 'alert' : 'status'"><slot /></div>
</template>

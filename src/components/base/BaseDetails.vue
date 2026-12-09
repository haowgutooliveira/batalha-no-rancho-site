<script setup>
defineProps({ titulo: { type: String, required: true } })
</script>

<template>
  <details class="faq">
    <summary>{{ titulo }}</summary>
    <div class="faq__corpo"><slot /></div>
  </details>
</template>

<script setup>
defineProps({ itens: { type: Array, required: true } })
</script>

<template>
  <ul class="proof">
    <li v-for="i in itens" :key="i">{{ i }}</li>
  </ul>
</template>

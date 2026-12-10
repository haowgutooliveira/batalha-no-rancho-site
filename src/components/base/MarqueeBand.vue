<script setup>
// Faixa laranja inclinada com itens em rolagem contínua. É decorativa (o conteúdo já aparece na página),
// por isso fica oculta para leitores de tela; com "reduzir movimento" a rolagem para e os itens quebram em linhas.
defineProps({ itens: { type: Array, required: true } })
</script>

<template>
  <div class="faixa-marquee" aria-hidden="true">
    <div class="faixa-marquee__trilho">
      <ul class="faixa-marquee__linha"><li v-for="i in itens" :key="i">{{ i }}</li></ul>
      <ul class="faixa-marquee__linha"><li v-for="i in itens" :key="i">{{ i }}</li></ul>
    </div>
  </div>
</template>

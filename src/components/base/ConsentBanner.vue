<script setup>
import { ref, onMounted } from 'vue'
import { lerConsentimento, definirConsentimento } from '../../lib/tracking.js'
import BaseButton from './BaseButton.vue'

const emit = defineEmits(['escolha'])
const visivel = ref(false)

onMounted(() => {
  visivel.value = !lerConsentimento(window.localStorage)
})

function escolher(valor) {
  definirConsentimento(valor, window.localStorage)
  visivel.value = false
  emit('escolha', valor)
}
</script>

<template>
  <div v-if="visivel" class="consent" role="dialog" aria-label="Cookies e privacidade">
    <p>Usamos cookies de medição para entender o que ajuda quem visita o site. Você escolhe. <RouterLink to="/privacidade">Política de privacidade</RouterLink></p>
    <div class="consent__acoes">
      <BaseButton variant="secundario" @click="escolher('recusado')">Recusar</BaseButton>
      <BaseButton variant="secundario" @click="escolher('aceito')">Aceitar</BaseButton>
    </div>
  </div>
</template>

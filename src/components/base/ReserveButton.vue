<script setup>
import { useReserva } from '../../composables/useReserva.js'
import { track } from '../../lib/tracking.js'
import { lerOrigem } from '../../lib/origem.js'
import BaseButton from './BaseButton.vue'

const props = defineProps({
  local: { type: String, default: 'pagina' }, // topo | meio | final | fixo | blog
  label: { type: String, default: 'Reservar pelo WhatsApp' },
  variant: { type: String, default: 'primario' },
  block: { type: Boolean, default: false },
  seta: { type: Boolean, default: true },
})

const { abrir } = useReserva()

function aoClicar() {
  const storage = typeof window !== 'undefined' ? window.sessionStorage : null
  const origem = typeof window !== 'undefined' ? lerOrigem(window.location.search, storage) : null
  track('reserva_iniciada', { origem: origem || 'direto', local_do_botao: props.local, pagina: typeof window !== 'undefined' ? window.location.pathname.replace((import.meta.env.BASE_URL || '/').replace(/\/$/, ''), '') || '/' : '' })
  abrir(props.local)
}
</script>

<template>
  <BaseButton :variant="variant" :block="block" :seta="seta" @click="aoClicar">{{ label }}</BaseButton>
</template>

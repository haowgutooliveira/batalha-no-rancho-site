<script setup>
import { negocio, fmtReais } from '../../data/negocio.js'
import ReserveButton from './ReserveButton.vue'
defineProps({ local: { type: String, default: 'blog' } })
const h = (s) => s.replace(':00', 'h').replace(/^0/, '')
</script>

<template>
  <div class="bcard">
    <p class="bcard__etiqueta">Batalha no Rancho · Campos do Jordão</p>
    <p class="bcard__preco"><strong>{{ fmtReais(negocio.preco) }}</strong> por pessoa, tudo incluso para jogar</p>
    <ul class="bcard__lista">
      <li>{{ negocio.inclui.join(', ') }}</li>
      <li>Aberto aos {{ negocio.diasTexto }}, das {{ h(negocio.horario.abre) }} às {{ h(negocio.horario.fecha) }}</li>
      <li>Idade mínima de {{ negocio.idadeMinima }} anos, com a pressão do marcador ajustada para menores</li>
      <li>Sem estacionamento ou entrada à parte. Sem sinal.</li>
    </ul>
    <ReserveButton :local="local" block />
  </div>
</template>

<script setup>
import { negocio } from '../../data/negocio.js'
import ReserveButton from './ReserveButton.vue'
import BasePhoto from './BasePhoto.vue'
defineProps({ local: { type: String, default: 'blog' }, foto: { type: String, default: '' } })
const h = (s) => s.replace(':00', 'h').replace(/^0/, '')
</script>

<template>
  <div class="bcard" :class="{ 'bcard--foto': foto }">
    <div v-if="foto" class="bcard__foto"><BasePhoto :id="foto" decorativa sizes="(min-width: 760px) 340px, 100vw" /></div>
    <div class="bcard__corpo">
    <p class="bcard__etiqueta">Batalha no Rancho · Campos do Jordão</p>
    <p class="bcard__preco"><strong>Tudo incluso</strong> para você só se preocupar em jogar</p>
    <ul class="bcard__lista">
      <li>{{ negocio.inclui.join(', ') }}, com máscara, pescoceira, colete e macacão para jogar protegido</li>
      <li>Aberto de {{ negocio.diasTexto }}, das {{ h(negocio.horario.abre) }} às {{ h(negocio.horario.fecha) }}</li>
      <li>Idade mínima de {{ negocio.idadeMinima }} anos, com pressão do marcador mais baixa que a normal, igual para todos</li>
      <li>Não cobramos estacionamento nem entrada. Sem sinal.</li>
    </ul>
    <ReserveButton :local="local" block />
    </div>
  </div>
</template>

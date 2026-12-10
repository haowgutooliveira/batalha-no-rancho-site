<script setup>
import { ref } from 'vue'
import { fotos } from '../data/fotos.js'
import BasePhoto from './base/BasePhoto.vue'

defineProps({ ids: { type: Array, required: true } })
const aberta = ref(null)
const dlg = ref(null)
let gatilho = null

function abrir(id, e) {
  gatilho = e.currentTarget
  aberta.value = id
  dlg.value?.showModal()
}
function fechar() {
  dlg.value?.close()
}
function aoFechar() {
  aberta.value = null
  gatilho?.focus?.()
}
</script>

<template>
  <div>
    <ul class="galeria">
      <li v-for="id in ids" :key="id">
        <button type="button" class="galeria__item" :aria-label="`Ampliar foto: ${fotos[id]?.alt}`" @click="abrir(id, $event)">
          <BasePhoto :id="id" decorativa sizes="(min-width: 760px) 25vw, 50vw" />
        </button>
      </li>
    </ul>
    <dialog ref="dlg" class="galeria__zoom" aria-label="Foto ampliada" @close="aoFechar" @click.self="fechar">
      <BasePhoto v-if="aberta" :id="aberta" eager sizes="90vw" />
      <button type="button" class="btn btn--secundario galeria__fechar" @click="fechar">Fechar</button>
    </dialog>
  </div>
</template>

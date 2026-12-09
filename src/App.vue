<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SkipLink from './components/base/SkipLink.vue'
import ConsentBanner from './components/base/ConsentBanner.vue'
import StickyReserveBar from './components/base/StickyReserveBar.vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import ReservaSeletor from './components/ReservaSeletor.vue'
import { carregarTerceiros, lerConsentimento } from './lib/tracking.js'

const route = useRoute()
const semMenu = computed(() => !!route.meta?.semMenu)
const semFixo = computed(() => !!route.meta?.semFixo)

function terceiros(consentimento) {
  carregarTerceiros({
    pixelId: import.meta.env.VITE_META_PIXEL_ID,
    ga4Id: import.meta.env.VITE_GA4_ID,
    consentimento,
    doc: document,
  })
}
onMounted(() => terceiros(lerConsentimento(window.localStorage)))
</script>

<template>
  <SkipLink />
  <SiteHeader v-if="!semMenu" />
  <main id="conteudo" tabindex="-1"><RouterView /></main>
  <SiteFooter v-if="!semMenu" />
  <StickyReserveBar :oculto="semFixo" />
  <ReservaSeletor />
  <ConsentBanner @escolha="terceiros" />
</template>

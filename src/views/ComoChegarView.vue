<script setup>
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
import BasePhoto from '../components/base/BasePhoto.vue'
import BaseButton from '../components/base/BaseButton.vue'

useSeo({
  titulo: 'Como chegar ao Batalha no Rancho, em Campos do Jordão',
  descricao: 'Av. Pedro Paulo, 7997, no caminho do Horto Florestal, em Campos do Jordão. Estacionamento sem cobrança. Abra a rota no Google Maps ou no Waze.',
  caminho: '/como-chegar',
})
</script>

<template>
  <div>
    <div class="container pagina-topo">
      <h1>Como chegar</h1>
      <p class="lead" style="font-weight: 500; font-size: clamp(1.15rem, 2vw, 1.6rem); max-width: 30ch; color: var(--tinta)">{{ negocio.endereco.linha }}, {{ negocio.endereco.cidade }}.</p>
    </div>

    <section class="mapa-grade" aria-label="Mapa e rotas">
      <div class="mapa-foto">
        <iframe title="Mapa: Av. Pedro Paulo, 7997, Campos do Jordão" :src="negocio.mapas.embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen />
      </div>
      <div class="mapa-info">
        <p>O Batalha fica na {{ negocio.endereco.fazenda }}, no caminho do Horto Florestal. O estacionamento não é cobrado, e não há cobrança de entrada no Rancho.</p>
        <div class="mapa-info__acoes">
          <BaseButton :href="negocio.mapas.google" seta rel="noopener" target="_blank">Abrir no Google Maps</BaseButton>
          <BaseButton :href="negocio.mapas.waze" variant="secundario" seta rel="noopener" target="_blank">Abrir no Waze</BaseButton>
        </div>
      </div>
    </section>

    <section class="container detalhes-grade" style="padding-bottom: clamp(24px, 4vw, 40px)" aria-label="Detalhes da chegada">
      <div class="moldura"><BasePhoto id="mata-1" sizes="(min-width: 860px) 50vw, 100vw" /></div>
      <div class="bloco bloco--amarelo">
        <h2>Chegando sem carro</h2>
        <p>Fale com a equipe pelo WhatsApp na hora da reserva para combinar a melhor forma de chegar.</p>
      </div>
      <div class="bloco bloco--verde">
        <h2>Na região</h2>
        <p>O caminho do Horto Florestal reúne o parque estadual e fazendas com atividades de aventura. Veja ideias no <RouterLink class="link-forte" to="/blog/o-que-fazer-no-horto-florestal-campos-do-jordao">guia do Horto Florestal</RouterLink>.</p>
      </div>
    </section>
  </div>
</template>

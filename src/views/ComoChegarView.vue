<script setup>
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
import BasePhoto from '../components/base/BasePhoto.vue'

useSeo({
  titulo: 'Como chegar ao Batalha no Rancho, em Campos do Jordão',
  descricao: 'Av. Pedro Paulo, 7997, no caminho do Horto Florestal, em Campos do Jordão. Estacionamento sem cobrança. Abra a rota no Google Maps ou no Waze.',
  caminho: '/como-chegar',
})
</script>

<template>
  <section class="secao">
    <div class="container texto">
      <h1>Como chegar</h1>
      <p class="lead">{{ negocio.endereco.linha }}, {{ negocio.endereco.cidade }}.</p>
      <div class="moldura moldura--wide"><BasePhoto id="chegar" eager sizes="(min-width: 760px) 720px, 100vw" /></div>
      <p>O Batalha fica na {{ negocio.endereco.fazenda }}, no caminho do Horto Florestal. O estacionamento não é cobrado, e não há cobrança de entrada no Rancho.</p>
      <div class="hero__acoes">
        <a class="btn btn--primario" :href="negocio.mapas.google" rel="noopener" target="_blank">Abrir no Google Maps</a>
        <a class="btn btn--secundario" :href="negocio.mapas.waze" rel="noopener" target="_blank">Abrir no Waze</a>
      </div>
      <h2>Chegando sem carro</h2>
      <p>Fale com a equipe pelo WhatsApp na hora da reserva para combinar a melhor forma de chegar.</p>
      <h2>Na região</h2>
      <p>O caminho do Horto Florestal reúne o parque estadual e fazendas com atividades de aventura. Veja ideias no <RouterLink to="/blog/o-que-fazer-no-horto-florestal-campos-do-jordao">guia do Horto Florestal</RouterLink>.</p>
    </div>
  </section>
</template>

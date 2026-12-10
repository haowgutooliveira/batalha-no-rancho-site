<script setup>
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
import ReserveButton from '../components/base/ReserveButton.vue'
import logo from '../assets/logo-horizontal.svg'
import BasePhoto from '../components/base/BasePhoto.vue'
import GaleriaFotos from '../components/GaleriaFotos.vue'

const galeria = ['passo-chegada', 'mata-1', 'mata-2', 'mata-3', 'clareira', 'jogo-familia', 'passo-times', 'mascote']

useSeo({
  titulo: 'Sobre o Batalha no Rancho: paintball na fazenda | Campos do Jordão',
  descricao: 'O Batalha no Rancho fica na Fazenda Rancho Santo Antônio, com equipe no ecoturismo desde 1999. Paintball em time na mata de araucárias.',
  caminho: '/sobre',
})
</script>

<template>
  <section class="secao">
    <div class="container texto">
      <h1>Sobre o Batalha no Rancho</h1>
      <img :src="logo" alt="Batalha no Rancho" width="600" height="130" style="max-width: min(420px, 100%); height: auto; margin-bottom: 1rem" />
      <p class="lead">Paintball em time, dentro da {{ negocio.endereco.fazenda }}, em Campos do Jordão.</p>
      <p>O campo fica no meio das araucárias, em uma fazenda de mais de 2 milhões de m². A equipe do Rancho trabalha com ecoturismo desde 1999.</p>
      <p>A ideia é simples: em uma cidade onde quase tudo é para olhar, aqui o grupo vira time e vive uma história junto. Um preço por pessoa, equipamento incluso, sem pacote nem taxa escondida.</p>
      <h2>O campo e a turma</h2>
      <GaleriaFotos :ids="galeria" />
      <h2>Segurança</h2>
      <p>Máscara, colete e macacão estão incluídos. A idade mínima é de {{ negocio.idadeMinima }} anos e, para os menores, a pressão do marcador é ajustada.</p>
      <ReserveButton local="pagina" />
    </div>
  </section>
</template>

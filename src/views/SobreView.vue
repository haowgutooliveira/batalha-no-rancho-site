<script setup>
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
import ReserveButton from '../components/base/ReserveButton.vue'
import logo from '../assets/logo-horizontal.svg'
import BasePhoto from '../components/base/BasePhoto.vue'
import BasePolaroid from '../components/base/BasePolaroid.vue'
import GaleriaFotos from '../components/GaleriaFotos.vue'

const galeria = ['passo-chegada', 'mata-1', 'campo-1', 'jogo-familia', 'campo-2', 'mata-2', 'jogo-turma', 'clareira', 'passo-times', 'mata-3', 'conta', 'mascote']

useSeo({
  titulo: 'Sobre o Batalha no Rancho: paintball na fazenda | Campos do Jordão',
  descricao: 'O Batalha no Rancho fica na Fazenda Rancho Santo Antônio, com equipe no ecoturismo desde 1999. Paintball em time na mata de araucárias.',
  caminho: '/sobre',
})
</script>

<template>
  <div>
    <section class="container sobre-topo">
      <div>
        <h1>Sobre o Batalha no Rancho</h1>
        <img class="logo" :src="logo" alt="Batalha no Rancho" width="380" height="82" />
        <p class="lead">Paintball em time, dentro da {{ negocio.endereco.fazenda }}, em Campos do Jordão.</p>
      </div>
      <div class="sobre-foto">
        <div class="moldura"><BasePhoto id="passo-chegada" eager sizes="(min-width: 900px) 45vw, 100vw" /></div>
        <BasePolaroid id="selfie-time" decorativa sizes="(min-width: 900px) 18vw, 40vw" />
      </div>
    </section>

    <section class="secao--escura" aria-label="História">
      <div class="historia">
        <p class="historia__destaque">O campo fica no meio das araucárias, em uma fazenda de mais de 2 milhões de m². A equipe do Rancho trabalha com ecoturismo desde 1999.</p>
        <p class="historia__texto">A ideia é simples: em uma cidade onde quase tudo é para olhar, aqui o grupo vira time e vive uma história junto. Equipamento de proteção incluso e uma equipe que cuida de cada detalhe para o grupo só se preocupar em jogar.</p>
      </div>
    </section>

    <section class="container" style="padding: clamp(64px, 9vw, 120px) 0 clamp(24px, 4vw, 40px)" aria-labelledby="galeria-titulo">
      <h2 id="galeria-titulo" class="secao-titulo">O campo e a turma</h2>
      <GaleriaFotos :ids="galeria" />
    </section>

    <section class="container" style="padding-bottom: clamp(24px, 4vw, 40px)" aria-labelledby="seguranca-titulo">
      <div class="seguranca secao--amarela" style="margin-inline: 0">
        <div>
          <h2 id="seguranca-titulo">Segurança</h2>
          <p>Máscara, pescoceira, colete e macacão estão incluídos. A idade mínima é de {{ negocio.idadeMinima }} anos e todos jogam com a mesma pressão do marcador, mais baixa que a normal.</p>
        </div>
        <ReserveButton local="pagina" variant="escuro" />
      </div>
    </section>
  </div>
</template>

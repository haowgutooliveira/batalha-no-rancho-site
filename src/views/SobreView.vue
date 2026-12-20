<script setup>
import { negocio } from '../data/negocio.js'
import { depoimentos } from '../data/depoimentos.js'
import { useSeo } from '../composables/useSeo.js'
import ReserveButton from '../components/base/ReserveButton.vue'
import logo from '../assets/logo-horizontal.svg'
import BaseDepoimento from '../components/base/BaseDepoimento.vue'
import BaseNumero from '../components/base/BaseNumero.vue'
import BaseVideo from '../components/base/BaseVideo.vue'
import BasePhoto from '../components/base/BasePhoto.vue'
import BasePolaroid from '../components/base/BasePolaroid.vue'
import GaleriaFotos from '../components/GaleriaFotos.vue'

// fita de fotos que corre na base do topo (decorativa; a lista vai duplicada para o loop não ter emenda)
const fita = ['base', 'bandeira', 'jogo-turma', 'passo-times', 'pais-filhos', 'jogo-familia', 'clareira', 'passo-batalha']

const galeria = ['passo-chegada', 'mata-1', 'campo-1', 'jogo-familia', 'campo-2', 'mata-2', 'jogo-turma', 'clareira', 'passo-times', 'mata-3', 'conta', 'mascote']

// depoimentos reais do Google: o marcado com destaque vira a faixa larga, os demais a parede
const citacao = depoimentos.find((d) => d.destaque)
const outros = depoimentos.filter((d) => d !== citacao)

useSeo({
  titulo: 'Sobre o Batalha no Rancho: paintball na fazenda | Campos do Jordão',
  descricao: 'O Batalha no Rancho fica na Fazenda Rancho Santo Antônio, com equipe no ecoturismo desde 1999. Paintball em time na mata de araucárias.',
  caminho: '/sobre',
})
</script>

<template>
  <div>
    <section class="sobre-topo">
      <div class="sobre-topo__fundo"><BasePhoto id="passo-chegada" eager decorativa sizes="100vw" /></div>
      <div class="container sobre-topo__grade">
        <div class="sobre-topo__texto">
          <p class="sobre-topo__nota"><span aria-hidden="true">★</span> 4,8 no Google</p>
          <h1 class="anima-sobe">Sobre o Batalha no Rancho</h1>
          <img class="logo" :src="logo" alt="Batalha no Rancho" width="380" height="82" />
          <p class="lead">Paintball em time, dentro da {{ negocio.endereco.fazenda }}, em Campos do Jordão.</p>
          <div class="sobre-topo__acao">
            <ReserveButton local="topo" />
          </div>
        </div>

        <div class="sobre-mural" aria-hidden="true">
          <div class="sobre-mural__selo anima-pop"><div><span>Ecoturismo</span><strong>desde 1999</strong></div></div>
          <BasePolaroid id="selfie-time" legenda="o time inteiro junto" decorativa class="sobre-mural__principal" sizes="(min-width: 900px) 30vw, 62vw" />
          <figure class="sobre-mural__video sobre-mural__video--corrida">
            <div class="sobre-mural__tela"><BaseVideo id="loop-corrida" modo="loop" /></div>
            <figcaption>correria na mata</figcaption>
          </figure>
          <figure class="sobre-mural__video sobre-mural__video--familia">
            <div class="sobre-mural__tela"><BaseVideo id="loop-familia" modo="loop" /></div>
            <figcaption>a partir de {{ negocio.idadeMinima }} anos</figcaption>
          </figure>
          <BasePolaroid id="trincheira" legenda="na trincheira" decorativa class="sobre-mural__trincheira" sizes="(min-width: 900px) 20vw, 40vw" />
          <BasePolaroid id="mira" decorativa class="sobre-mural__mira" sizes="(min-width: 900px) 12vw, 30vw" />
        </div>
      </div>

      <div class="sobre-fita" aria-hidden="true">
        <div class="sobre-fita__trilho">
          <ul v-for="n in 2" :key="n" class="sobre-fita__linha">
            <li v-for="id in fita" :key="id"><BasePhoto :id="id" decorativa sizes="220px" /></li>
          </ul>
        </div>
      </div>
    </section>

    <section class="secao--escura sobre-historia" data-bloco="historia" aria-label="História">
      <div class="historia">
        <p class="historia__destaque">O campo fica no meio das araucárias, em uma fazenda de mais de 2 milhões de m². A equipe do Rancho trabalha com ecoturismo desde 1999.</p>
        <p class="historia__texto">A ideia é simples: em uma cidade onde quase tudo é para olhar, aqui o grupo vira time e vive uma história junto. Equipamento de proteção incluso e uma equipe que cuida de cada detalhe para o grupo só se preocupar em jogar.</p>
      </div>
      <div class="container sobre-numeros">
        <BaseNumero numero="4,8 ★" legenda="no Google, 315 avaliações do Aventura no Rancho" variante="areia" />
        <BaseNumero numero="1999" legenda="equipe no ecoturismo desde então" variante="verde" />
        <BaseNumero numero="2 mi m²" legenda="de mata em uma fazenda em Campos do Jordão" variante="amarelo" />
      </div>
    </section>

    <section v-if="depoimentos.length" class="secao" data-bloco="depoimentos">
      <div class="container">
        <div class="home-depoimentos__cabeca">
          <h2>O que dizem quem já foi</h2>
          <p class="home-depoimentos__nota">★ 4,8 no Google (315 avaliações do Aventura no Rancho)</p>
        </div>
        <BaseDepoimento v-if="citacao" :texto="citacao.texto" :autor="citacao.autor" :origem="citacao.origem" :nota="citacao.nota" destaque class="sobre-citacao" />
        <div class="parede-avaliacoes">
          <BaseDepoimento v-for="d in outros" :key="d.autor + d.texto" :texto="d.texto" :autor="d.autor" :origem="d.origem" :nota="d.nota" />
        </div>
      </div>
    </section>

    <section class="container sobre-galeria" aria-labelledby="galeria-titulo">
      <h2 id="galeria-titulo" class="secao-titulo">O campo e a turma</h2>
      <GaleriaFotos :ids="galeria" />
    </section>

    <section class="container sobre-seguranca" data-bloco="seguranca" aria-labelledby="seguranca-titulo">
      <div class="seguranca secao--amarela" style="margin-inline: 0">
        <div class="seguranca__texto">
          <span class="seguranca__icone" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
          </span>
          <div>
            <h2 id="seguranca-titulo">Segurança</h2>
            <p>Máscara, pescoceira, colete e macacão estão incluídos. A idade mínima é de {{ negocio.idadeMinima }} anos e todos jogam com a mesma pressão do marcador, mais baixa que a normal.</p>
          </div>
        </div>
        <ReserveButton local="pagina" variant="escuro" />
      </div>
    </section>
  </div>
</template>

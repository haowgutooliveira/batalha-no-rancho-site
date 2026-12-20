<script setup>
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
import IncludedList from '../components/base/IncludedList.vue'
import ReserveButton from '../components/base/ReserveButton.vue'
import BasePhoto from '../components/base/BasePhoto.vue'

const h = (s) => s.replace(':00', 'h').replace(/^0/, '')

useSeo({
  titulo: 'O que está incluso e regras do paintball | Batalha no Rancho',
  descricao: 'O que está incluso no paintball do Batalha no Rancho: máscara, pescoceira, colete, macacão, marcador e bolinhas, com idade mínima, horários, lotação e como reservar.',
  caminho: '/incluso-e-regras',
})

const indice = [
  ['#incluso', 'O que está incluso'],
  ['#idade', 'Idade mínima'],
  ['#horarios', 'Dias e horários'],
  ['#lotacao', 'Quantas pessoas por jogo'],
  ['#roupa', 'O que vestir'],
  ['#chuva', 'Chuva, frio e remarcação'],
  ['#pagamento', 'Pagamento'],
]
</script>

<template>
  <div>
    <div class="container pagina-topo pagina-topo--dividido">
      <h1>O que está incluso e regras</h1>
      <p class="lead">Tudo o que costuma ser perguntado antes de reservar, em um lugar só.</p>
    </div>

    <div class="faixa-foto"><div class="moldura"><BasePhoto id="equipamento" eager sizes="(min-width: 1280px) 1240px, 100vw" /></div></div>

    <nav class="container indice" aria-label="Nesta página">
      <a v-for="[href, nome] in indice" :key="href" :href="href">{{ nome }}</a>
    </nav>

    <section id="incluso" class="container preco-pagina" aria-labelledby="incluso-titulo">
      <div>
        <h2 id="incluso-titulo">Incluso no jogo</h2>
        <p class="preco-grande"><strong>Tudo incluso</strong><span>para jogar protegido e sem preocupação</span></p>
      </div>
      <IncludedList />
    </section>

    <section class="container" style="padding-bottom: clamp(56px, 8vw, 100px)" aria-label="Regras">
      <div class="regras">
        <article id="idade" class="regra regra--amarela">
          <span class="regra__destaque">{{ negocio.idadeMinima }} anos</span>
          <h2>Idade mínima</h2>
          <p>A idade mínima é de {{ negocio.idadeMinima }} anos. A pressão do marcador é mais baixa que a normal e igual para todos. Informe a idade de cada participante na reserva.</p>
        </article>
        <article id="horarios" class="regra regra--verde">
          <span class="regra__destaque">10h às 16h</span>
          <h2>Dias e horários</h2>
          <p>Abrimos de {{ negocio.diasTexto }}, das {{ h(negocio.horario.abre) }} às {{ h(negocio.horario.fecha) }}. Temos até {{ negocio.jogosPorDia }} jogos por dia.</p>
        </article>
        <article id="lotacao" class="regra regra--pessego">
          <span class="regra__destaque">5 x 5</span>
          <h2>Quantas pessoas por jogo</h2>
          <p>Cada jogo reúne de {{ negocio.pessoas.min }} a {{ negocio.pessoas.max }} pessoas, 5 de cada lado. Grupos pequenos podem jogar junto com outro grupo, mas só se todos aceitarem. Para mais de {{ negocio.pessoas.max }} pessoas, a equipe divide em dois jogos.</p>
        </article>
        <article id="roupa" class="regra regra--areia">
          <span class="regra__destaque">Sapato fechado</span>
          <h2>O que vestir</h2>
          <p>Venha como estiver. O macacão é a roupa certa para jogar com conforto, e o Batalha o fornece sem custo adicional. Só pedimos sapato fechado.</p>
        </article>
        <article id="chuva" class="regra regra--musgo">
          <span class="regra__destaque">Pelo WhatsApp</span>
          <h2>Chuva, frio e remarcação</h2>
          <p>Combinados com a equipe pelo WhatsApp no momento da reserva.</p>
        </article>
        <article id="pagamento" class="regra regra--creme">
          <span class="regra__destaque">Sem sinal</span>
          <h2>Pagamento</h2>
          <p>Não pedimos sinal para reservar. As formas de pagamento no local são informadas pela equipe na confirmação.</p>
        </article>
      </div>
      <div class="cta-centro"><ReserveButton local="pagina" /></div>
    </section>
  </div>
</template>

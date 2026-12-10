<script setup>
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
import PriceTable from '../components/base/PriceTable.vue'
import ReserveButton from '../components/base/ReserveButton.vue'
import BasePhoto from '../components/base/BasePhoto.vue'

useSeo({
  titulo: 'Preço e regras do paintball | Batalha no Rancho',
  descricao: 'Quanto custa jogar paintball no Batalha no Rancho: R$ 90 por pessoa com tudo incluso, idade mínima, horários, lotação e como reservar.',
  caminho: '/preco-e-regras',
})
</script>

<template>
  <section class="secao">
    <div class="container texto">
      <h1>Preço e regras</h1>
      <p class="lead">Tudo o que costuma ser perguntado antes de reservar, em um lugar só.</p>
      <div class="moldura moldura--wide"><BasePhoto id="equipamento" eager sizes="(min-width: 760px) 720px, 100vw" /></div>
      <h2 id="preco">Preço</h2>
      <PriceTable />
      <h2 id="idade">Idade mínima</h2>
      <p>A idade mínima é de {{ negocio.idadeMinima }} anos. Para os menores, a pressão do marcador é ajustada para não machucar. Informe a idade de cada participante na reserva.</p>
      <h2 id="horarios">Dias e horários</h2>
      <p>Abrimos aos {{ negocio.diasTexto }}, das 9h às 17h. Temos até {{ negocio.jogosPorDia }} jogos por dia.</p>
      <h2 id="lotacao">Quantas pessoas por jogo</h2>
      <p>Cada jogo reúne de {{ negocio.pessoas.min }} a {{ negocio.pessoas.max }} pessoas, 5 de cada lado. Grupos pequenos podem jogar junto com outro grupo, mas só se todos aceitarem. Para mais de {{ negocio.pessoas.max }} pessoas, a equipe divide em dois jogos.</p>
      <h2 id="roupa">O que vestir</h2>
      <p>Sapato fechado e roupa confortável que possa sujar. O macacão é fornecido. No frio, use camadas por baixo dele.</p>
      <h2 id="chuva">Chuva, frio e remarcação</h2>
      <p>Combinados com a equipe pelo WhatsApp no momento da reserva.</p>
      <h2 id="pagamento">Pagamento</h2>
      <p>Não pedimos sinal para reservar. As formas de pagamento no local são informadas pela equipe na confirmação.</p>
      <ReserveButton local="pagina" />
    </div>
  </section>
</template>

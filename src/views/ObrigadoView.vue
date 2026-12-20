<script setup>
import { onMounted } from 'vue'
import { negocio } from '../data/negocio.js'
import { depoimentos } from '../data/depoimentos.js'
import { useSeo, SITE_URL } from '../composables/useSeo.js'
import { track } from '../lib/tracking.js'
import BaseButton from '../components/base/BaseButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import BasePhoto from '../components/base/BasePhoto.vue'
import BaseVideo from '../components/base/BaseVideo.vue'
import ProofBar from '../components/base/ProofBar.vue'

useSeo({ titulo: 'Recebemos o seu pedido de reserva | Batalha no Rancho', descricao: 'Seu pedido de reserva no Batalha no Rancho foi registrado. A equipe responde pelo WhatsApp.', caminho: '/obrigado', noindex: true })

// página de reforço: a venda acontece no WhatsApp, então aqui não há tarefa para o lead
onMounted(() => track('obrigado_visto'))

const fotos = ['jogo-turma', 'jogo-casal', 'selfie-time', 'equipamento', 'jogo-familia']
const prova = ['★ 4,8 no Google (315 avaliações do Aventura no Rancho)', 'Equipe no ecoturismo desde 1999']

// convite sem nenhum dado do lead
const convite = `Vou jogar paintball no Batalha no Rancho, em Campos do Jordão. Bora comigo? ${SITE_URL}`
const linkConvite = `https://wa.me/?text=${encodeURIComponent(convite)}`

const faq = [
  ['E se chover?', 'A política de chuva e remarcação é combinada com a equipe pelo WhatsApp, junto com o seu horário.'],
  ['Qual a idade mínima?', `A idade mínima é de ${negocio.idadeMinima} anos. A pressão do marcador é mais baixa que a normal e igual para todos.`],
  ['O que está incluso?', 'Máscara, pescoceira, colete, macacão, marcador e 100 bolinhas. Não cobramos estacionamento nem entrada no Rancho.'],
]
</script>

<template>
  <div>
    <section class="secao" data-bloco="confirmacao">
      <div class="container">
        <div class="lp-hero__grade">
          <div>
            <p class="etiqueta" role="status">Pedido de reserva registrado</p>
            <h1>Recebemos o seu pedido. Agora é guardar a mochila: vem batalha por aí.</h1>
            <p class="lead">A equipe do Batalha responde pelo WhatsApp, em horário comercial, com os horários livres para o seu grupo. Você já fez a parte difícil: escolher o dia.</p>
            <ProofBar :itens="prova" />
          </div>
          <div class="moldura moldura--hero">
            <BasePhoto id="topo-time" eager sizes="(min-width: 900px) 45vw, 100vw" />
            <BaseVideo id="loop-campo" modo="loop" />
          </div>
        </div>
      </div>
    </section>

    <section class="secao" data-bloco="video">
      <div class="container">
        <h2>Veja de dentro do jogo</h2>
        <p class="lead">Imagens reais do campo, gravadas por quem jogou.</p>
        <BaseVideo id="pov-jogo" />
      </div>
    </section>

    <section class="secao secao--clara" data-bloco="fotos">
      <div class="container">
        <h2>Quem já foi, voltou com história</h2>
        <ul class="faixa-fotos">
          <li v-for="id in fotos" :key="id"><BasePhoto :id="id" sizes="(min-width: 760px) 20vw, 45vw" /></li>
        </ul>
      </div>
    </section>

    <section class="secao" data-bloco="prova">
      <div class="container texto">
        <h2>Quem cuida de vocês</h2>
        <p>★ 4,8 no Google (315 avaliações do Aventura no Rancho). Equipe no ecoturismo desde 1999, em uma fazenda com mais de 2 milhões de m² de mata. Máscara, pescoceira, colete e macacão já estão inclusos para jogar com segurança.</p>
      </div>
    </section>

    <section v-if="depoimentos.length" class="secao" data-bloco="depoimentos">
      <div class="container">
        <h2>O que dizem quem já foi</h2>
        <div class="cartoes cartoes--3">
          <figure v-for="d in depoimentos" :key="d.autor + d.texto" class="cartao">
            <blockquote>{{ d.texto }}</blockquote>
            <figcaption class="meta">{{ d.autor }} · {{ d.origem }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="secao secao--clara" data-bloco="depois">
      <div class="container texto">
        <h2>O que acontece agora</h2>
        <p>A equipe responde no seu WhatsApp com os horários e confirma tudo por lá. Não cobramos sinal. Se preferir falar direto, o número é <strong>{{ negocio.whatsappTexto }}</strong>.</p>
      </div>
    </section>

    <section class="secao" data-bloco="prepare">
      <div class="container texto">
        <h2>Para o dia do jogo</h2>
        <p>Venha de <strong>sapato fechado</strong>. O resto a gente fornece. O Batalha fica na {{ negocio.endereco.linha }}, {{ negocio.endereco.cidade }}.</p>
        <div class="hero__acoes">
          <BaseButton :href="negocio.mapas.google" seta rel="noopener" target="_blank">Abrir no Google Maps</BaseButton>
          <BaseButton :href="negocio.mapas.waze" variant="secundario" seta rel="noopener" target="_blank">Abrir no Waze</BaseButton>
        </div>
      </div>
    </section>

    <section class="secao" data-bloco="faq">
      <div class="container texto">
        <h2>Dúvidas comuns</h2>
        <BaseDetails v-for="[q, a] in faq" :key="q" :titulo="q"><p>{{ a }}</p></BaseDetails>
      </div>
    </section>

    <section class="secao secao--escura" data-bloco="compartilhar">
      <div class="container texto">
        <h2>Já avisou a turma?</h2>
        <p class="lead">Quanto antes todo mundo souber, mais fácil fechar o horário.</p>
        <div class="hero__acoes">
          <BaseButton :href="linkConvite" variant="secundario" seta rel="noopener" target="_blank">Chamar o grupo no WhatsApp</BaseButton>
        </div>
      </div>
    </section>
  </div>
</template>

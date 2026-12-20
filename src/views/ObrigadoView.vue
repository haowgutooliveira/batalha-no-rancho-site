<script setup>
import { onMounted } from 'vue'
import { negocio } from '../data/negocio.js'
import { depoimentos } from '../data/depoimentos.js'
import { useSeo, SITE_URL } from '../composables/useSeo.js'
import { track } from '../lib/tracking.js'
import BaseButton from '../components/base/BaseButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import BaseEtapas from '../components/base/BaseEtapas.vue'
import BaseNumero from '../components/base/BaseNumero.vue'
import BasePhoto from '../components/base/BasePhoto.vue'
import BasePolaroid from '../components/base/BasePolaroid.vue'
import BaseVideo from '../components/base/BaseVideo.vue'
import ProofBar from '../components/base/ProofBar.vue'

useSeo({ titulo: 'Recebemos o seu pedido de reserva | Batalha no Rancho', descricao: 'Seu pedido de reserva no Batalha no Rancho foi registrado. A equipe responde pelo WhatsApp.', caminho: '/obrigado', noindex: true })

// página de reforço: a venda acontece no WhatsApp, então aqui não há tarefa para o lead
onMounted(() => track('obrigado_visto'))

// itens do que está incluso com a primeira letra maiúscula (o dado vem em minúsculas)
const inclusos = negocio.inclui.map((i) => i.charAt(0).toUpperCase() + i.slice(1))

const prova = ['★ 4,8 no Google (315 avaliações do Aventura no Rancho)', 'Equipe no ecoturismo desde 1999']

// as etapas são só visuais: a página não sabe se a equipe já respondeu, então a atual é sempre a resposta
const etapas = [
  { titulo: 'Pedido enviado', texto: 'Feito. Seu dia já está anotado com a equipe.', estado: 'feito' },
  { titulo: 'Resposta no WhatsApp', texto: 'Horários livres para o seu grupo, em horário comercial.', estado: 'atual' },
  { titulo: 'Horário confirmado', texto: 'A equipe confirma tudo por lá, sem burocracia.', estado: 'pendente' },
  { titulo: 'Dia da batalha', texto: 'Mata, araucárias e história para contar em casa.', estado: 'pendente' },
]

// mosaico: posição de cada foto no grid (classe) e legenda manuscrita opcional
const mosaico = [
  { id: 'jogo-familia', classe: 'mosaico-obrigado__a', legenda: 'família inteira no time' },
  { id: 'selfie-time', classe: 'mosaico-obrigado__b' },
  { id: 'pais-filhos', classe: 'mosaico-obrigado__c', legenda: `a partir de ${negocio.idadeMinima} anos` },
  { id: 'passo-times', classe: 'mosaico-obrigado__d' },
]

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
  <div class="obrigado">
    <section class="obrigado-topo" data-bloco="confirmacao">
      <div class="obrigado-topo__fundo">
        <BasePhoto id="topo-time" decorativa eager sizes="100vw" />
        <BaseVideo id="loop-campo" modo="loop" />
      </div>
      <div class="container obrigado-topo__conteudo">
        <div class="obrigado-topo__status">
          <span class="obrigado-selo anima-pop" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <p class="etiqueta" role="status">Pedido de reserva registrado</p>
        </div>
        <h1 class="anima-sobe">Recebemos o seu pedido. Agora é guardar a mochila: <span class="obrigado-topo__destaque">vem batalha por aí.</span></h1>
        <p class="lead">A equipe do Batalha responde pelo WhatsApp, em horário comercial, com os horários livres para o seu grupo. Você já fez a parte difícil: escolher o dia.</p>
        <ProofBar :itens="prova" />
        <p class="manuscrito obrigado-topo__bilhete">Boa escolha. Campos do Jordão nunca mais vai ser só fondue.</p>
      </div>
    </section>

    <section class="container obrigado-etapas" data-bloco="depois">
      <div class="obrigado-etapas__cartao">
        <div class="obrigado-etapas__topo">
          <div>
            <p class="eyebrow">O que acontece agora</p>
            <h2>Sua batalha já está a caminho</h2>
          </div>
          <p class="obrigado-etapas__sinal">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
            Não cobramos sinal
          </p>
        </div>
        <BaseEtapas :etapas="etapas" />
        <p class="obrigado-etapas__rodape">A equipe responde no seu WhatsApp com os horários e confirma tudo por lá. Se preferir falar direto, o número é <strong>{{ negocio.whatsappTexto }}</strong>.</p>
      </div>
    </section>

    <section class="secao" data-bloco="prova">
      <div class="container">
        <p class="eyebrow">Quem cuida de vocês</p>
        <h2 class="obrigado-titulo">Você escolheu gente que vive a serra há mais de 25 anos.</h2>
        <div class="obrigado-numeros">
          <BaseNumero numero="4,8 ★" legenda="no Google, 315 avaliações do Aventura no Rancho" variante="escuro" />
          <BaseNumero numero="1999" legenda="equipe no ecoturismo desde então" variante="areia" />
          <BaseNumero numero="2 mi m²" legenda="de mata em uma fazenda em Campos do Jordão" variante="verde" />
        </div>
        <div class="obrigado-inclusos">
          <p><strong>Para jogar com segurança, já inclusos:</strong></p>
          <ul>
            <li v-for="i in inclusos" :key="i">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              {{ i }}
            </li>
          </ul>
        </div>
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

    <section class="secao" data-bloco="fotos">
      <div class="container">
        <div class="obrigado-cabeca">
          <h2 class="obrigado-titulo">Quem já foi, voltou com história</h2>
          <p class="manuscrito obrigado-cabeca__nota" aria-hidden="true">a próxima foto é da sua turma ↓</p>
        </div>
        <ul class="mosaico-obrigado">
          <li v-for="f in mosaico" :key="f.id" class="moldura" :class="f.classe">
            <BasePhoto :id="f.id" sizes="(min-width: 900px) 40vw, 50vw" />
            <span v-if="f.legenda" class="mosaico-obrigado__legenda">{{ f.legenda }}</span>
          </li>
          <li class="mosaico-obrigado__frase" aria-hidden="true">Jogo entre araucárias, na mata da serra</li>
        </ul>
      </div>
    </section>

    <section class="secao secao--escura" data-bloco="video">
      <div class="container obrigado-video">
        <div class="obrigado-video__texto">
          <p class="eyebrow">Enquanto a gente responde</p>
          <h2>Veja de dentro do jogo</h2>
          <p class="lead">Imagens reais do campo, gravadas por quem jogou.</p>
        </div>
        <div class="obrigado-video__player"><BaseVideo id="pov-jogo" /></div>
      </div>
    </section>

    <section class="secao" data-bloco="prepare">
      <div class="container obrigado-dia">
        <div class="obrigado-dia__foto">
          <BasePhoto id="chegar" sizes="(min-width: 900px) 55vw, 100vw" />
          <div class="obrigado-dia__legenda">
            <p class="manuscrito" aria-hidden="true">e no fim do dia, essa vista</p>
          </div>
        </div>
        <div class="obrigado-dia__cartao">
          <h2>Para o dia do jogo</h2>
          <p class="obrigado-dia__sapato">
            <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17.5V9l5 1 3 3h5.5c2.5 0 4.5 1.5 4.5 3.5v1z" /><path d="M3 20h18" /></svg>
            <span>Venha de <strong>sapato fechado</strong>. O resto a gente fornece.</span>
          </p>
          <p>O Batalha fica na {{ negocio.endereco.linha }}, {{ negocio.endereco.cidade }}.</p>
          <div class="hero__acoes">
            <BaseButton :href="negocio.mapas.google" variant="escuro" seta rel="noopener" target="_blank">Abrir no Google Maps</BaseButton>
            <BaseButton :href="negocio.mapas.waze" variant="secundario" seta rel="noopener" target="_blank">Abrir no Waze</BaseButton>
          </div>
        </div>
      </div>
    </section>

    <section class="secao" data-bloco="faq">
      <div class="container obrigado-faq">
        <div>
          <h2 class="obrigado-titulo">Dúvidas comuns</h2>
          <p class="manuscrito obrigado-faq__nota" aria-hidden="true">o resto, a equipe responde no zap</p>
        </div>
        <div class="obrigado-faq__lista">
          <BaseDetails v-for="[q, a] in faq" :key="q" :titulo="q"><p>{{ a }}</p></BaseDetails>
        </div>
      </div>
    </section>

    <section class="obrigado-convite" data-bloco="compartilhar">
      <div class="container obrigado-convite__grade">
        <div class="obrigado-convite__texto">
          <h2>Já avisou a turma?</h2>
          <p class="lead">Quanto antes todo mundo souber, mais fácil fechar o horário.</p>
          <BaseButton :href="linkConvite" variant="claro" seta rel="noopener" target="_blank">Chamar o grupo no WhatsApp</BaseButton>
        </div>
        <BasePolaroid id="mascote" legenda="te esperando no Rancho" class="polaroid--solto obrigado-convite__polaroid" sizes="(min-width: 900px) 280px, 60vw" />
      </div>
    </section>
  </div>
</template>

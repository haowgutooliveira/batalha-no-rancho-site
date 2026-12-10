<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSeo, schemaNegocio } from '../composables/useSeo.js'
import { lerOrigem, normalizarOrigem } from '../lib/origem.js'
import { proximoJogo } from '../lib/datas.js'
import { negocio, fmtReais, valorGrupo } from '../data/negocio.js'
import { feriados, diasFechados } from '../data/feriados.js'
import { depoimentos } from '../data/depoimentos.js'
import ReserveButton from '../components/base/ReserveButton.vue'
import ProofBar from '../components/base/ProofBar.vue'
import PriceTable from '../components/base/PriceTable.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import BasePhoto from '../components/base/BasePhoto.vue'
import BaseVideo from '../components/base/BaseVideo.vue'
import logo from '../assets/icone-horizontal.svg'

const route = useRoute()
const router = useRouter()

// volta para a página de onde a pessoa veio; se abriu a landing direto (anúncio), vai para a home
function voltar() {
  if (window.history.state?.back) router.back()
  else router.push('/')
}
const origemRota = computed(() => normalizarOrigem(route.query.p))
const origem = ref(origemRota.value)
const proximo = ref(null)

onMounted(() => {
  origem.value = lerOrigem(window.location.search, window.sessionStorage) || origemRota.value
  proximo.value = proximoJogo({ hoje: new Date(), feriados, fechados: diasFechados })
})

const versoes = {
  base: {
    etiqueta: 'Campos do Jordão · Caminho do Horto Florestal',
    h1: 'Em Campos do Jordão todo mundo olha a paisagem. No Batalha, vocês entram nela.',
    sub: 'Vocês viram dois times no meio da mata de araucárias. Sem fila de parque e sem conta surpresa: R$ 90 por pessoa com tudo incluso para jogar, sem estacionamento nem entrada à parte.',
    botao: 'Reservar pelo WhatsApp',
  },
  casal: {
    etiqueta: 'Para casais · Campos do Jordão',
    h1: 'Fondue todo casal faz. Duelo de casais, só aqui.',
    sub: 'Dois casais, dois times, uma mata de araucárias. A viagem que vocês vão contar no próximo aniversário. R$ 90 por pessoa com tudo incluso para jogar.',
    botao: 'Reservar o duelo de casais',
  },
  turma: {
    etiqueta: 'Para a turma · Campos do Jordão',
    h1: 'A turma nunca concorda em nada. Menos nisso.',
    sub: 'Duas equipes, uma missão e revanche marcada. O programa de Campos do Jordão que junta todo mundo no mesmo time. R$ 90 por pessoa com tudo incluso para jogar.',
    botao: 'Reservar o horário da turma',
  },
  familia: {
    etiqueta: 'Para a família · Campos do Jordão',
    h1: 'Pais x Filhos: quem ganha a batalha?',
    sub: 'Por algumas horas, a família inteira vira time no meio das araucárias. A história que as crianças vão contar na volta. R$ 90 por pessoa com tudo incluso para jogar.',
    botao: 'Reservar o horário da família',
  },
}
const chave = computed(() => origem.value || origemRota.value || 'base')
const v = computed(() => versoes[chave.value])
const fotoTopo = computed(() => ({ casal: 'jogo-casal', turma: 'jogo-turma', familia: 'jogo-familia' })[chave.value] || 'topo-time')

const prova = [
  'R$ 90 por pessoa · tudo incluso para jogar',
  '★ 4,8 no Google (315 avaliações do Aventura no Rancho)',
  'Equipe no ecoturismo desde 1999',
  'Mais de 2 milhões de m² de mata e fazenda',
]

const faq = [
  ['Qual o valor e o que está incluso?', 'O jogo custa R$ 90 por pessoa. Estão incluídos 100 bolinhas, máscara, colete, marcador e macacão. Não cobramos estacionamento nem entrada no Rancho. A recarga de 100 bolinhas custa R$ 30.'],
  ['A partir de que idade pode jogar?', `A idade mínima é de ${negocio.idadeMinima} anos. Para os menores, a pressão do marcador é ajustada para não machucar. Na reserva, informe a idade de cada participante.`],
  ['Dói?', 'Uma bolinha pode incomodar onde acerta. Por isso máscara, colete e macacão estão no preço, e a pressão do marcador é ajustada para os menores.'],
  ['Nunca joguei. Posso ir mesmo assim?', 'Pode. Avise na reserva que é a primeira vez do grupo.'],
  ['Que roupa devo usar?', 'Sapato fechado e roupa confortável que possa sujar. O macacão é fornecido. No frio, use camadas por baixo dele.'],
  ['E se chover ou fizer muito frio?', 'A política de chuva e remarcação é combinada com a equipe pelo WhatsApp na hora da reserva.'],
  ['Quais dias e horários vocês abrem?', 'Aos sábados, domingos e feriados, das 9h às 17h. Reservas pelo WhatsApp.'],
  ['Quanto tempo dura?', 'O jogo dura cerca de 30 minutos. Se não houver outro jogo na sequência, o tempo é livre até acabarem as bolinhas de todos.'],
  ['Como chego? Preciso de carro?', 'O Batalha fica na Av. Pedro Paulo, 7997, no caminho do Horto Florestal. O estacionamento não é cobrado. Veja o mapa na página Como chegar.'],
  ['Preciso pagar para entrar no Rancho?', 'Não. Não cobramos entrada no Rancho nem estacionamento. O que você paga é o jogo, R$ 90 por pessoa.'],
  ['Quantas pessoas precisam ir?', 'Cada jogo reúne de 2 a 10 pessoas, 5 de cada lado, e temos até 8 jogos por dia. Se o seu grupo for pequeno, a equipe pode sugerir jogar junto com outro grupo, mas só se todos concordarem.'],
]

useSeo({
  titulo: 'Batalha no Rancho: paintball em time em Campos do Jordão',
  descricao: 'Paintball em time na mata de araucárias, em Campos do Jordão. R$ 90 por pessoa com tudo incluso para jogar. Reserve o horário da sua turma, casal ou família.',
  caminho: '/reservar',
  jsonld: [
    schemaNegocio(),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
})
</script>

<template>
  <div>
    <div class="lp-topo">
      <section class="lp-hero" data-bloco="topo">
        <div class="lp-hero__barra">
          <div class="lp-hero__nav">
            <button type="button" class="lp-voltar" @click="voltar"><span aria-hidden="true">←</span> Voltar</button>
            <RouterLink to="/" class="marca" aria-label="Batalha no Rancho, voltar" @click.prevent="voltar"><img :src="logo" alt="" width="134" height="44" /></RouterLink>
          </div>
          <p v-if="proximo" class="selo-dia" data-testid="proximo-jogo">Próximo jogo: {{ proximo.rotulo }}</p>
        </div>
        <div class="lp-hero__grade">
          <div>
            <p class="etiqueta">{{ v.etiqueta }}</p>
            <h1>{{ v.h1 }}</h1>
            <p class="lead">{{ v.sub }}</p>
            <div class="hero__acoes">
              <ReserveButton local="topo" :label="v.botao" />
            </div>
            <p class="apoio">Abrimos aos sábados, domingos e feriados, das 9h às 17h · Horário confirmado pelo WhatsApp · Sem sinal</p>
            <p v-if="chave === 'familia'" class="apoio">Idade mínima de {{ negocio.idadeMinima }} anos, com a pressão do marcador ajustada para menores.</p>
            <ProofBar :itens="prova" />
          </div>
          <div class="moldura moldura--hero">
            <BasePhoto :id="fotoTopo" eager sizes="(min-width: 900px) 45vw, 100vw" />
            <BaseVideo v-if="chave === 'base'" id="loop-campo" modo="loop" />
          </div>
        </div>
      </section>
    </div>

    <section class="secao" data-bloco="video">
      <div class="container">
        <h2>Veja de dentro do jogo</h2>
        <p class="lead">Imagens reais do campo, gravadas por quem jogou.</p>
        <BaseVideo id="pov-jogo" />
      </div>
    </section>

    <section class="secao" id="como-funciona" data-bloco="como-funciona">
      <div class="container texto">
        <h2>Do portão ao fim do jogo, sem mistério</h2>
        <ol class="passos">
          <li><strong>Chegada.</strong> Fica na Av. Pedro Paulo, 7997, no caminho do Horto Florestal. Estacionamento e entrada no Rancho: sem cobrança à parte.<div class="passo__foto"><BasePhoto id="passo-chegada" sizes="(min-width: 760px) 40vw, 100vw" /></div></li>
          <li><strong>Equipamento.</strong> Você recebe máscara, colete, marcador e macacão, tudo incluso.<div class="passo__foto"><BasePhoto id="equipamento" sizes="(min-width: 760px) 40vw, 100vw" /></div></li>
          <li><strong>Times.</strong> Vocês se dividem em duas equipes, 5 contra 5, e recebem a missão do jogo.<div class="passo__foto"><BasePhoto id="passo-times" sizes="(min-width: 760px) 40vw, 100vw" /></div></li>
          <li><strong>Batalha.</strong> Cada pessoa joga com 100 bolinhas. O jogo dura cerca de 30 minutos, e se não houver outro jogo na sequência o tempo é livre até acabarem as bolinhas de todos. Tudo dentro da mata de araucárias da Fazenda Rancho Santo Antônio.<div class="passo__foto"><BasePhoto id="passo-batalha" sizes="(min-width: 760px) 40vw, 100vw" /></div></li>
        </ol>
        <p><strong>Quando e quantos:</strong> abrimos aos <strong>sábados, domingos e feriados, das 9h às 17h</strong>. Cada jogo reúne <strong>de 2 a 10 pessoas</strong>, e temos <strong>até 8 jogos por dia</strong>. Se o seu grupo for pequeno, a equipe pode propor jogar junto com outro grupo, mas só acontece se todos aceitarem.</p>
      </div>
    </section>

    <section class="secao secao--clara" id="preco" data-bloco="preco">
      <div class="container">
        <h2>Sem surpresa na conta</h2>
        <p class="lead">Um preço por pessoa. Tudo o que você precisa para jogar já está nele.</p>
        <div class="dividido">
          <div>
            <PriceTable />
            <p>Sem pacote nem taxa extra. A única coisa que você paga a mais é a recarga, se quiser continuar jogando.</p>
            <ReserveButton local="meio" />
          </div>
          <div class="moldura moldura--4x3"><BasePhoto id="conta" sizes="(min-width: 900px) 40vw, 100vw" /></div>
        </div>
      </div>
    </section>

    <section class="secao" data-bloco="diferenciais">
      <div class="container">
        <h2>Campos do Jordão vende paisagem. Aqui vocês jogam dentro dela.</h2>
        <div class="cartoes cartoes--3 cartoes--cores">
          <div class="cartao"><h3>Um jogo, não uma foto.</h3><p>A maior parte das atrações da cidade pede que você olhe e fotografe. Aqui, a turma, o casal ou a família vira time e vive a história junta.</p></div>
          <div class="cartao"><h3>Mata de verdade.</h3><p>O campo fica dentro de uma fazenda de mais de 2 milhões de m², no meio das araucárias. As árvores são a cobertura do jogo.</p></div>
          <div class="cartao"><h3>Tudo no mesmo lugar.</h3><p>O Rancho tem tirolesa de 800 metros, cavalos, Zoom Bike Park e almoço caseiro. Pergunte à equipe como combinar com o jogo. Menos trânsito, menos fila, mais tempo para vocês.</p></div>
        </div>
      </div>
    </section>

    <section class="secao secao--clara" data-bloco="seguranca">
      <div class="container texto">
        <h2>Quem cuida de vocês</h2>
        <p>A equipe do Rancho trabalha com ecoturismo desde 1999. O equipamento de proteção (máscara, colete e macacão) já está no preço. A idade mínima é de {{ negocio.idadeMinima }} anos e, para os menores, a pressão do marcador é ajustada.</p>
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

    <section class="secao" id="faq" data-bloco="faq">
      <div class="container texto">
        <h2>Perguntas frequentes</h2>
        <BaseDetails v-for="[q, a] in faq" :key="q" :titulo="q"><p>{{ a }}</p></BaseDetails>
      </div>
    </section>

    <section class="secao secao--escura" data-bloco="final">
      <div class="container texto">
        <h2>Quem escolhe o horário primeiro, joga primeiro.</h2>
        <p class="lead">O fim de semana tem poucos horários. Reserve o seu agora. Até {{ negocio.jogosPorDia }} jogos por dia, de {{ negocio.pessoas.min }} a {{ negocio.pessoas.max }} pessoas por jogo.</p>
        <div class="hero__acoes"><ReserveButton local="final" block /></div>
        <p class="apoio">Av. Pedro Paulo, 7997 · Caminho do Horto Florestal · Campos do Jordão, SP</p>
        <p class="apoio">Exemplo: 4 pessoas jogam por {{ fmtReais(valorGrupo(4)) }}, tudo incluso.</p>
      </div>
    </section>

    <footer class="rodape-lp">
      <div class="container">
        <p>Batalha no Rancho · {{ negocio.endereco.fazenda }} · {{ negocio.endereco.cidade }}</p>
        <p><a :href="negocio.instagram" target="_blank" rel="noopener">Instagram @batalha_no_rancho</a> · <RouterLink to="/privacidade">Privacidade</RouterLink></p>
      </div>
    </footer>
  </div>
</template>

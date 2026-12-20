<script setup>
import { ref, onMounted } from 'vue'
import { negocio } from '../data/negocio.js'
import { posts } from '../content/index.js'
import { nomePilar } from '../data/pilares.js'
import { feriados, diasFechados } from '../data/feriados.js'
import { proximoJogo } from '../lib/datas.js'
import { useSeo, schemaNegocio } from '../composables/useSeo.js'
import ReserveButton from '../components/base/ReserveButton.vue'
import BasePhoto from '../components/base/BasePhoto.vue'
import BasePolaroid from '../components/base/BasePolaroid.vue'
import MarqueeBand from '../components/base/MarqueeBand.vue'
import { capas } from '../data/capas.js'
import { depoimentos } from '../data/depoimentos.js'
import BaseDepoimento from '../components/base/BaseDepoimento.vue'
import { RouterLink } from 'vue-router'

useSeo({
  titulo: 'Batalha no Rancho: paintball em Campos do Jordão',
  descricao: 'Paintball em time na mata de araucárias, em Campos do Jordão. Tudo incluso para jogar, com equipamento de proteção. Sexta a domingo, feriados e férias, das 10h às 16h.',
  caminho: '/',
  jsonld: [schemaNegocio()],
})
const destaques = posts.slice(0, 3)
// depoimentos reais do Google: o marcado com destaque vira a citação grande, os demais vão para a grade
const citacao = depoimentos.find((d) => d.destaque)
const outros = depoimentos.filter((d) => d !== citacao)
// mosaico do campo: posição de cada foto no grid
const campo = [
  { id: 'campo-1', classe: 'mosaico-home__a' },
  { id: 'campo-2', classe: 'mosaico-home__b' },
  { id: 'mata-1', classe: 'mosaico-home__c' },
  { id: 'conta', classe: 'mosaico-home__d' },
  { id: 'passo-chegada', classe: 'mosaico-home__e' },
  { id: 'capa-passeios', classe: 'mosaico-home__f' },
]
const h = (s) => s.replace(':00', 'h').replace(/^0/, '')
const faixa = [...negocio.inclui, 'Sexta a domingo, feriados e férias', `${h(negocio.horario.abre)} às ${h(negocio.horario.fecha)}`, `Idade mínima de ${negocio.idadeMinima} anos`]

// o selo "Próximo jogo" depende da data de quem acessa, então só aparece depois que a página carrega
const proximo = ref(null)
onMounted(() => {
  proximo.value = proximoJogo({ hoje: new Date(), feriados, fechados: diasFechados })
})
</script>

<template>
  <div>
    <section class="hero home-topo">
      <div class="home-topo__fundo"><BasePhoto id="topo-time" eager decorativa sizes="100vw" /></div>
      <div class="container home-topo__grade">
        <div class="home-topo__texto">
          <p class="etiqueta">Campos do Jordão · Caminho do Horto Florestal</p>
          <h1 class="anima-sobe">Paintball em time, no meio da <span class="destaque">mata de araucárias.</span></h1>
          <p class="lead">Em Campos do Jordão todo mundo olha a paisagem. No Batalha, vocês entram nela. Máscara, pescoceira, colete, macacão, marcador e bolinhas já estão incluídos para jogar com segurança.</p>
          <div class="hero__acoes"><ReserveButton local="topo" /></div>
          <p class="apoio">Abrimos de sexta a domingo, feriados e férias, das 10h às 16h · Horário confirmado pelo WhatsApp · Sem sinal</p>
        </div>
        <div class="home-topo__fotos">
          <BasePolaroid id="pais-filhos" legenda="Pais x Filhos" decorativa class="home-topo__polaroid-a" sizes="(min-width: 900px) 22vw, 48vw" />
          <BasePolaroid id="selfie-time" decorativa class="home-topo__polaroid-b" sizes="(min-width: 900px) 16vw, 36vw" />
          <div v-if="proximo" class="selo-proximo anima-pop" data-testid="proximo-jogo-home"><div><span>Próximo jogo</span><strong>{{ proximo.rotulo }}</strong></div></div>
        </div>
      </div>
    </section>

    <MarqueeBand :itens="faixa" />

    <section class="secao" style="padding-top: clamp(64px, 9vw, 120px)">
      <div class="container">
        <div class="secao-titulo"><h2>Escolha o seu jogo</h2></div>
        <div class="jogos">
          <article class="jogo cartao--link">
            <BasePhoto id="jogo-casal" decorativa sizes="(min-width: 900px) 30vw, 100vw" />
            <span class="jogo__selo">casais</span>
            <div class="jogo__texto"><div><h3><RouterLink class="cartao__link" to="/reservar?p=casal">Casal</RouterLink></h3><p>Duelo de casais: dois casais, dois times.</p></div><span class="jogo__seta" aria-hidden="true">→</span></div>
          </article>
          <article class="jogo cartao--link">
            <BasePhoto id="jogo-turma" decorativa sizes="(min-width: 900px) 30vw, 100vw" />
            <span class="jogo__selo">5 contra 5</span>
            <div class="jogo__texto"><div><h3><RouterLink class="cartao__link" to="/reservar?p=turma">Turma de amigos</RouterLink></h3><p>De {{ negocio.pessoas.min }} a {{ negocio.pessoas.max }} pessoas por jogo, 5 contra 5.</p></div><span class="jogo__seta" aria-hidden="true">→</span></div>
          </article>
          <article class="jogo cartao--link">
            <BasePhoto id="jogo-familia" decorativa sizes="(min-width: 900px) 30vw, 100vw" />
            <span class="jogo__selo">Pais x Filhos</span>
            <div class="jogo__texto"><div><h3><RouterLink class="cartao__link" to="/reservar?p=familia">Família</RouterLink></h3><p>Pais x Filhos. Idade mínima de {{ negocio.idadeMinima }} anos.</p></div><span class="jogo__seta" aria-hidden="true">→</span></div>
          </article>
        </div>
      </div>
    </section>

    <section v-if="depoimentos.length" class="secao home-depoimentos" data-bloco="depoimentos">
      <div class="container">
        <div class="home-depoimentos__cabeca">
          <h2>O que dizem quem já foi</h2>
          <p class="home-depoimentos__nota">★ 4,8 no Google (315 avaliações do Aventura no Rancho)</p>
        </div>
        <div class="home-depoimentos__grade">
          <div class="home-depoimentos__lado">
            <BaseDepoimento v-if="citacao" :texto="citacao.texto" :autor="citacao.autor" :origem="citacao.origem" :nota="citacao.nota" destaque />
            <div class="moldura home-depoimentos__foto"><BasePhoto id="passo-times" decorativa sizes="(min-width: 900px) 36vw, 100vw" /></div>
          </div>
          <div class="depoimentos-grade depoimentos-grade--2">
            <BaseDepoimento v-for="d in outros" :key="d.autor + d.texto" :texto="d.texto" :autor="d.autor" :origem="d.origem" :nota="d.nota" />
          </div>
        </div>
      </div>
    </section>

    <section class="secao--clara home-incluso" data-bloco="incluso" aria-labelledby="incluso-titulo">
      <div class="preco-painel">
        <div>
          <h2 id="incluso-titulo">O que está incluso no jogo</h2>
          <p class="preco-painel__marca">Batalha no Rancho · Campos do Jordão</p>
          <p class="preco-grande"><strong>Tudo incluso</strong><span>equipamento de proteção para jogar com tranquilidade</span></p>
          <ul class="pilulas" aria-label="Está incluso"><li v-for="i in negocio.inclui" :key="i">{{ i }}</li></ul>
          <ul class="pontos">
            <li v-for="b in negocio.beneficios.slice(1, 4)" :key="b.item"><span><strong>{{ b.item }}:</strong> {{ b.texto }}</span></li>
          </ul>
          <ul class="pontos">
            <li>Aberto de {{ negocio.diasTexto }}, das {{ h(negocio.horario.abre) }} às {{ h(negocio.horario.fecha) }}</li>
            <li>Idade mínima de {{ negocio.idadeMinima }} anos, com pressão do marcador mais baixa que a normal, igual para todos</li>
            <li>Não cobramos estacionamento nem entrada. Sem sinal.</li>
          </ul>
          <div class="preco-painel__acoes">
            <ReserveButton local="meio" variant="escuro" />
            <RouterLink class="link-forte" to="/incluso-e-regras">Ver o que está incluso e as regras</RouterLink>
          </div>
        </div>
        <div class="preco-painel__foto">
          <div class="moldura"><BasePhoto id="equipamento" sizes="(min-width: 900px) 40vw, 100vw" /></div>
          <BasePolaroid id="jogo-familia" legenda="máscara, colete e macacão" decorativa sizes="(min-width: 900px) 18vw, 40vw" />
        </div>
      </div>
    </section>

    <section class="secao" data-bloco="campo" style="padding-top: clamp(72px, 10vw, 140px)">
      <div class="container">
        <div class="secao-titulo secao-titulo--dividido">
          <h2>O campo: barricadas no meio da mata</h2>
          <p class="lead">Troncos, barricadas de madeira e araucárias fazem a cobertura do jogo.</p>
        </div>
        <ul class="mosaico-home">
          <li v-for="f in campo" :key="f.id" class="moldura" :class="f.classe"><BasePhoto :id="f.id" sizes="(min-width: 760px) 33vw, 50vw" /></li>
        </ul>
      </div>
    </section>

    <section class="secao--escura secao--cola-topo" aria-labelledby="blog-titulo" style="padding: clamp(56px, 8vw, 110px) 0">
      <div class="container">
        <div class="cabeca-linha">
          <h2 id="blog-titulo">Para quem está planejando a viagem</h2>
          <RouterLink class="btn-borda" to="/blog">Ver todos os artigos <span aria-hidden="true">→</span></RouterLink>
        </div>
        <div class="posts-escuros">
          <article v-for="p in destaques" :key="p.slug" class="post-escuro">
            <div class="cartao__foto"><BasePhoto :id="capas[p.slug]" decorativa sizes="(min-width: 760px) 30vw, 100vw" /></div>
            <p class="tag">{{ nomePilar(p.pilar) }}</p>
            <h3><RouterLink :to="`/blog/${p.slug}`">{{ p.titulo }}</RouterLink></h3>
            <p class="meta">{{ p.leitura }} min de leitura</p>
          </article>
        </div>
      </div>
    </section>

    <section class="secao--escura secao--junta" aria-labelledby="chegar-titulo" style="margin-top: 0; padding: 0 var(--gutter) var(--gutter)">
      <div class="chegar-home" style="max-width: var(--max); margin: 0 auto">
        <div class="chegar-home__texto">
          <h2 id="chegar-titulo">Como chegar</h2>
          <p>{{ negocio.endereco.linha }}, {{ negocio.endereco.cidade }}. Estacionamento sem cobrança.</p>
          <RouterLink class="btn btn--escuro btn--seta" to="/como-chegar">Ver mapa e rotas</RouterLink>
        </div>
        <div class="chegar-home__foto"><BasePhoto id="passo-chegada" decorativa sizes="(min-width: 860px) 50vw, 100vw" /></div>
      </div>
    </section>
  </div>
</template>

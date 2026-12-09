<script setup>
import { negocio } from '../data/negocio.js'
import { posts } from '../content/index.js'
import { nomePilar } from '../data/pilares.js'
import { useSeo, schemaNegocio } from '../composables/useSeo.js'
import ReserveButton from '../components/base/ReserveButton.vue'
import BatalhaCard from '../components/base/BatalhaCard.vue'
import { RouterLink } from 'vue-router'

useSeo({
  titulo: 'Batalha no Rancho: paintball em Campos do Jordão',
  descricao: 'Paintball em time na mata de araucárias, em Campos do Jordão. R$ 90 por pessoa com tudo incluso. Sábados, domingos e feriados, das 9h às 17h.',
  caminho: '/',
  jsonld: [schemaNegocio()],
})
const destaques = posts.slice(0, 3)
</script>

<template>
  <div>
    <section class="secao secao--verde hero">
      <div class="container">
        <p class="eyebrow">Campos do Jordão · Caminho do Horto Florestal</p>
        <h1>Paintball em time, no meio da mata de araucárias.</h1>
        <p class="lead">Em Campos do Jordão todo mundo olha a paisagem. No Batalha, vocês entram nela. R$ 90 por pessoa, com tudo incluso para jogar.</p>
        <div class="hero__acoes"><ReserveButton local="topo" block /></div>
        <p class="apoio">Abrimos aos sábados, domingos e feriados, das 9h às 17h · Horário confirmado pelo WhatsApp · Sem sinal</p>
      </div>
    </section>

    <section class="secao">
      <div class="container">
        <h2>Escolha o seu jogo</h2>
        <div class="cartoes cartoes--3">
          <div class="cartao cartao--link"><h3><RouterLink class="cartao__link" to="/reservar?p=casal">Casal</RouterLink></h3><p>Duelo de casais: dois casais, dois times.</p></div>
          <div class="cartao cartao--link"><h3><RouterLink class="cartao__link" to="/reservar?p=turma">Turma de amigos</RouterLink></h3><p>De 2 a 10 pessoas por jogo, 5 contra 5.</p></div>
          <div class="cartao cartao--link"><h3><RouterLink class="cartao__link" to="/reservar?p=familia">Família</RouterLink></h3><p>Pais x Filhos. Idade mínima de {{ negocio.idadeMinima }} anos.</p></div>
        </div>
      </div>
    </section>

    <section class="secao secao--clara">
      <div class="container">
        <h2>Quanto custa e o que está incluso</h2>
        <BatalhaCard local="meio" />
        <p><RouterLink to="/preco-e-regras">Ver preço e regras completos</RouterLink></p>
      </div>
    </section>

    <section class="secao">
      <div class="container">
        <h2>Para quem está planejando a viagem</h2>
        <div class="cartoes cartoes--3">
          <article v-for="p in destaques" :key="p.slug" class="cartao post-card">
            <p class="tag">{{ nomePilar(p.pilar) }}</p>
            <h3><RouterLink :to="`/blog/${p.slug}`">{{ p.titulo }}</RouterLink></h3>
            <p class="meta">{{ p.leitura }} min de leitura</p>
          </article>
        </div>
        <p><RouterLink to="/blog">Ver todos os artigos</RouterLink></p>
      </div>
    </section>

    <section class="secao secao--verde">
      <div class="container texto">
        <h2>Como chegar</h2>
        <p>{{ negocio.endereco.linha }}, {{ negocio.endereco.cidade }}. Estacionamento sem cobrança.</p>
        <div class="hero__acoes"><RouterLink class="btn btn--secundario" to="/como-chegar">Ver mapa e rotas</RouterLink></div>
      </div>
    </section>
  </div>
</template>

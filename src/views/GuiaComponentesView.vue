<script setup>
import { ref } from 'vue'
import { useSeo } from '../composables/useSeo.js'
import BaseButton from '../components/base/BaseButton.vue'
import ReserveButton from '../components/base/ReserveButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import IncludedList from '../components/base/IncludedList.vue'
import ProofBar from '../components/base/ProofBar.vue'
import BaseAlert from '../components/base/BaseAlert.vue'
import VideoFacade from '../components/base/VideoFacade.vue'
import BatalhaCard from '../components/base/BatalhaCard.vue'
import BasePolaroid from '../components/base/BasePolaroid.vue'
import BaseField from '../components/base/BaseField.vue'
import BaseCheckbox from '../components/base/BaseCheckbox.vue'
import MarqueeBand from '../components/base/MarqueeBand.vue'

const exNome = ref('')
const exAceite = ref(false)
useSeo({ titulo: 'Guia de componentes | Batalha no Rancho', descricao: 'Guia interno de componentes.', caminho: '/guia-de-componentes', noindex: true })
</script>

<template>
  <section class="secao">
    <div class="container">
      <h1>Guia de componentes</h1>
      <p class="lead">Página interna (fora do Google) com cada variação do kit em <code>src/components/base</code>.</p>

      <div class="guia-bloco"><h2>BaseButton</h2>
        <BaseButton>Primário</BaseButton> <BaseButton seta>Com seta</BaseButton> <BaseButton variant="escuro">Escuro</BaseButton> <BaseButton variant="secundario">Secundário</BaseButton> <BaseButton disabled>Desabilitado</BaseButton> <BaseButton href="/">Como link</BaseButton></div>
      <div class="guia-bloco"><h2>ReserveButton</h2><ReserveButton local="guia" /> <ReserveButton local="guia" label="Reservar o duelo de casais" /></div>
      <div class="guia-bloco"><h2>BaseAlert</h2><BaseAlert>Informação</BaseAlert><BaseAlert tipo="erro">Erro</BaseAlert><BaseAlert tipo="sucesso">Sucesso</BaseAlert></div>
      <div class="guia-bloco"><h2>BaseField</h2><BaseField id="guia-nome" v-model="exNome" label="Seu nome" /><BaseField id="guia-zap" model-value="99636-7882" label="Seu WhatsApp, com DDD" type="tel" erro="Informe o WhatsApp com DDD." /></div>
      <div class="guia-bloco"><h2>BaseCheckbox</h2><BaseCheckbox id="guia-aceite" v-model="exAceite">Autorizo guardar meu contato.</BaseCheckbox><BaseCheckbox id="guia-aceite2" :model-value="false" erro="Precisamos do seu aceite.">Com erro.</BaseCheckbox></div>
      <div class="guia-bloco"><h2>BaseDetails</h2><BaseDetails titulo="Pergunta de exemplo"><p>Resposta de exemplo.</p></BaseDetails></div>
      <div class="guia-bloco"><h2>ProofBar</h2><ProofBar :itens="['Item um', 'Item dois']" /></div>
      <div class="guia-bloco"><h2>IncludedList</h2><IncludedList /></div>
      <div class="guia-bloco"><h2>BatalhaCard</h2><BatalhaCard local="guia" /></div>
      <div class="guia-bloco"><h2>BasePolaroid</h2><div style="position: relative; max-width: 260px"><BasePolaroid id="pais-filhos" legenda="Pais x Filhos" class="polaroid--solto" sizes="260px" /></div></div>
      <div class="guia-bloco"><h2>MarqueeBand</h2><MarqueeBand :itens="['100 bolinhas', 'máscara', 'pescoceira', 'colete', 'marcador', 'macacão']" /></div>
      <div class="guia-bloco"><h2>VideoFacade</h2><VideoFacade youtube-id="dQw4w9WgXcQ" titulo="Exemplo de vídeo" /></div>
    </div>
  </section>
</template>

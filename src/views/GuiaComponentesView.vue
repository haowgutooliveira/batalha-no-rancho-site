<script setup>
import { useSeo } from '../composables/useSeo.js'
import BaseButton from '../components/base/BaseButton.vue'
import ReserveButton from '../components/base/ReserveButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import PriceTable from '../components/base/PriceTable.vue'
import ProofBar from '../components/base/ProofBar.vue'
import BaseAlert from '../components/base/BaseAlert.vue'
import VideoFacade from '../components/base/VideoFacade.vue'
import BatalhaCard from '../components/base/BatalhaCard.vue'

useSeo({ titulo: 'Guia de componentes | Batalha no Rancho', descricao: 'Guia interno de componentes.', caminho: '/guia-de-componentes', noindex: true })
</script>

<template>
  <section class="secao">
    <div class="container">
      <h1>Guia de componentes</h1>
      <p class="lead">Página interna (fora do Google) com cada variação do kit em <code>src/components/base</code>.</p>

      <div class="guia-bloco"><h2>BaseButton</h2>
        <BaseButton>Primário</BaseButton> <BaseButton variant="secundario">Secundário</BaseButton> <BaseButton disabled>Desabilitado</BaseButton> <BaseButton href="/">Como link</BaseButton></div>
      <div class="guia-bloco"><h2>ReserveButton</h2><ReserveButton local="guia" /> <ReserveButton local="guia" label="Reservar o duelo de casais" /></div>
      <div class="guia-bloco"><h2>BaseAlert</h2><BaseAlert>Informação</BaseAlert><BaseAlert tipo="erro">Erro</BaseAlert><BaseAlert tipo="sucesso">Sucesso</BaseAlert></div>
      <div class="guia-bloco"><h2>BaseDetails</h2><BaseDetails titulo="Pergunta de exemplo"><p>Resposta de exemplo.</p></BaseDetails></div>
      <div class="guia-bloco"><h2>ProofBar</h2><ProofBar :itens="['Item um', 'Item dois']" /></div>
      <div class="guia-bloco"><h2>PriceTable</h2><PriceTable /></div>
      <div class="guia-bloco"><h2>BatalhaCard</h2><BatalhaCard local="guia" /></div>
      <div class="guia-bloco"><h2>VideoFacade</h2><VideoFacade youtube-id="dQw4w9WgXcQ" titulo="Exemplo de vídeo" /></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
import BaseButton from '../components/base/BaseButton.vue'
import BaseAlert from '../components/base/BaseAlert.vue'

useSeo({ titulo: 'Quase lá! Falta só enviar a mensagem | Batalha no Rancho', descricao: 'Sua mensagem de reserva está pronta no WhatsApp.', caminho: '/obrigado', noindex: true })

const msg = ref('')
const aviso = ref('')
const manual = ref(false)

onMounted(() => {
  try {
    msg.value = window.sessionStorage.getItem('bnr_ultima_msg') || ''
  } catch {
    msg.value = ''
  }
})

async function copiar() {
  manual.value = false
  try {
    if (!navigator.clipboard?.writeText) throw new Error('sem clipboard')
    await navigator.clipboard.writeText(msg.value)
    aviso.value = 'Mensagem copiada. É só colar no WhatsApp.'
  } catch {
    manual.value = true
    aviso.value = 'Não foi possível copiar sozinho. Selecione o texto abaixo e copie.'
  }
}
</script>

<template>
  <section class="secao">
    <div class="container texto">
      <p class="eyebrow">Reserva pelo WhatsApp</p>
      <h1>Quase lá! Falta só enviar a mensagem.</h1>
      <p class="lead">A mensagem está pronta no seu WhatsApp. Toque em enviar para a equipe receber o seu pedido.</p>
      <ol class="passos">
        <li><strong>Envie a mensagem</strong> no WhatsApp.</li>
        <li><strong>A equipe confirma o horário</strong> com você, pela própria conversa. Não cobramos sinal.</li>
        <li><strong>Chegue com folga.</strong> O Batalha fica na Av. Pedro Paulo, 7997, no caminho do Horto Florestal.</li>
      </ol>

      <div v-if="msg" class="guia-bloco">
        <p class="meta">Sua mensagem</p>
        <p class="msg-linhas">{{ msg }}</p>
      </div>
      <p>Se o WhatsApp não abriu, copie a mensagem e envie para <strong>{{ negocio.whatsappTexto }}</strong>.</p>
      <BaseButton variant="secundario" @click="copiar">Copiar mensagem</BaseButton>
      <BaseAlert v-if="aviso">{{ aviso }}</BaseAlert>
      <textarea v-if="manual" readonly rows="4" class="manual" :value="msg" @focus="$event.target.select()" />

      <h2>Enquanto isso</h2>
      <p>Veja <RouterLink to="/incluso-e-regras">o que está incluso e as regras</RouterLink> e <RouterLink to="/como-chegar">como chegar</RouterLink>. O Rancho também tem tirolesa, cavalos e almoço caseiro: pergunte à equipe como combinar com o jogo.</p>
    </div>
  </section>
</template>

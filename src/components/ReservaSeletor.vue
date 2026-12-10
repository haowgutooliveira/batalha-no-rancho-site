<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useReserva } from '../composables/useReserva.js'
import { proximosDiasAbertos, formatarRotulo } from '../lib/datas.js'
import { montarMensagem, montarUrl, validarReserva } from '../lib/whatsapp.js'
import { lerOrigem } from '../lib/origem.js'
import { track } from '../lib/tracking.js'
import { negocio } from '../data/negocio.js'
import { feriados, diasFechados } from '../data/feriados.js'
import BaseButton from './base/BaseButton.vue'
import BaseAlert from './base/BaseAlert.vue'
import BasePhoto from './base/BasePhoto.vue'

const router = useRouter()
const { aberto, fechar } = useReserva()

const dlg = ref(null)
const dias = ref([])
const dia = ref('')
const pessoas = ref('')
const menor = ref('nao')
const idades = ref('')
const origem = ref(null)
const aviso = ref('')
const copiaManual = ref(false)
let gatilho = null

const opcoesPessoas = [...Array(negocio.pessoas.max - negocio.pessoas.min + 1)].map((_, i) => negocio.pessoas.min + i)

onMounted(() => {
  dias.value = proximosDiasAbertos({ hoje: new Date(), quantidade: 6, feriados, fechados: diasFechados })
  origem.value = lerOrigem(window.location.search, window.sessionStorage)
})

const pessoasNum = computed(() => (pessoas.value === 'mais' ? 'mais' : pessoas.value ? Number(pessoas.value) : null))
const temMenor = computed(() => menor.value === 'sim')
const validacao = computed(() =>
  validarReserva({ dia: dia.value, pessoas: pessoasNum.value, temMenor: temMenor.value, idades: idades.value }),
)
// só mostramos erros que o usuário precisa corrigir, não os campos ainda vazios
const errosVisiveis = computed(() => {
  const e = validacao.value.erros
  const lista = []
  if (pessoas.value === 'mais' && e.pessoas) lista.push(e.pessoas)
  if (temMenor.value && e.idades) lista.push(e.idades)
  return lista
})

const mensagem = computed(() =>
  montarMensagem({
    origem: origem.value,
    dia: dia.value ? formatarRotulo(dia.value) : '',
    pessoas: pessoasNum.value === 'mais' ? '' : pessoasNum.value,
    temMenor: temMenor.value,
    idades: idades.value,
  }),
)

watch(
  aberto,
  async (v) => {
    if (v) {
      gatilho = typeof document !== 'undefined' ? document.activeElement : null
      aviso.value = ''
      copiaManual.value = false
      await nextTick()
      const el = dlg.value
      if (el && !el.open) (el.showModal ? el.showModal() : el.setAttribute('open', ''))
    } else if (dlg.value?.open) {
      dlg.value.close()
    }
  },
  { immediate: true, flush: 'post' },
)

function aoFechar() {
  fechar()
  if (gatilho && typeof gatilho.focus === 'function') gatilho.focus()
}

function irParaWhatsApp(msg) {
  window.open(montarUrl(msg), '_blank', 'noopener')
  try {
    window.sessionStorage.setItem('bnr_ultima_msg', msg)
  } catch {
    /* sem storage */
  }
}

function abrir() {
  if (!validacao.value.ok) return
  track('seletor_concluido', { pessoas: pessoasNum.value, tem_menor: temMenor.value, dia: dia.value, origem: origem.value || 'direto' })
  irParaWhatsApp(mensagem.value)
  fechar()
  router.push('/obrigado')
}

function abrirDireto() {
  track('seletor_concluido', { pessoas: null, tem_menor: false, dia: '', origem: origem.value || 'direto', atalho: true })
  irParaWhatsApp(montarMensagem({ origem: origem.value }))
  fechar()
  router.push('/obrigado')
}

async function copiar() {
  copiaManual.value = false
  try {
    if (!navigator.clipboard?.writeText) throw new Error('sem clipboard')
    await navigator.clipboard.writeText(mensagem.value)
    aviso.value = 'Mensagem copiada. É só colar no WhatsApp.'
  } catch {
    copiaManual.value = true
    aviso.value = 'Não foi possível copiar sozinho. Selecione o texto abaixo e copie.'
  }
}
</script>

<template>
  <dialog ref="dlg" class="seletor" aria-labelledby="seletor-titulo" @close="aoFechar">
    <div class="seletor__capa" aria-hidden="true"><BasePhoto id="jogo-turma" decorativa sizes="560px" /></div>
    <form method="dialog" class="seletor__form" @submit.prevent>
      <header class="seletor__topo">
        <h2 id="seletor-titulo">Reservar pelo WhatsApp</h2>
        <button type="button" class="seletor__fechar" aria-label="Fechar" @click="dlg.close()">×</button>
      </header>
      <p class="seletor__lead">Dois toques e a mensagem sai pronta. O horário é confirmado pelo WhatsApp. Sem sinal.</p>

      <fieldset class="chips">
        <legend>Qual dia?</legend>
        <label v-for="d in dias" :key="d.iso" class="chip">
          <input v-model="dia" type="radio" name="dia" :value="d.iso" />
          <span>{{ d.rotulo }}<small v-if="d.nomeFeriado"> · {{ d.nomeFeriado }}</small></span>
        </label>
        <p v-if="!dias.length" class="chips__vazio">Carregando os próximos dias de jogo…</p>
      </fieldset>

      <fieldset class="chips">
        <legend>Quantas pessoas vão jogar?</legend>
        <label v-for="n in opcoesPessoas" :key="n" class="chip">
          <input v-model="pessoas" type="radio" name="pessoas" :value="String(n)" />
          <span>{{ n }}</span>
        </label>
        <label class="chip">
          <input v-model="pessoas" type="radio" name="pessoas" value="mais" />
          <span>Mais de {{ negocio.pessoas.max }}</span>
        </label>
      </fieldset>

      <fieldset class="chips">
        <legend>Tem alguém com menos de 14 anos?</legend>
        <label class="chip"><input v-model="menor" type="radio" name="menor" value="nao" /><span>Não</span></label>
        <label class="chip"><input v-model="menor" type="radio" name="menor" value="sim" /><span>Sim</span></label>
        <div v-if="temMenor" class="campo">
          <label for="idades">Idade de cada menor (mínimo {{ negocio.idadeMinima }} anos)</label>
          <input id="idades" v-model="idades" name="idades" type="text" inputmode="numeric" autocomplete="off" placeholder="Ex.: 9 e 12" />
        </div>
      </fieldset>

      <BaseAlert v-for="e in errosVisiveis" :key="e" tipo="erro">{{ e }}</BaseAlert>

      <div class="previa" data-testid="previa">
        <p class="previa__rotulo">Sua mensagem</p>
        <p>{{ mensagem }}</p>
      </div>

      <BaseButton block :disabled="!validacao.ok" @click="abrir">Abrir WhatsApp</BaseButton>
      <button type="button" class="link" @click="abrirDireto">Prefiro só abrir o WhatsApp</button>

      <div class="ajuda">
        <p>Se o WhatsApp não abrir, copie a mensagem e envie para <strong>{{ negocio.whatsappTexto }}</strong>.</p>
        <BaseButton variant="secundario" @click="copiar">Copiar mensagem</BaseButton>
        <BaseAlert v-if="aviso" tipo="info">{{ aviso }}</BaseAlert>
        <textarea v-if="copiaManual" readonly rows="4" class="manual" :value="mensagem" @focus="$event.target.select()" />
      </div>
    </form>
  </dialog>
</template>

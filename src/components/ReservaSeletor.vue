<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useReserva } from '../composables/useReserva.js'
import { proximosDiasAbertos, formatarRotulo, formatarRotuloCompleto, validarOutraData, minOutraData, maxOutraData } from '../lib/datas.js'
import { montarMensagem, montarUrl, validarReserva } from '../lib/whatsapp.js'
import { lerOrigem } from '../lib/origem.js'
import { lerUtms } from '../lib/utm.js'
import { track } from '../lib/tracking.js'
import { montarLead, salvarLead, validarContato, mascararWhatsapp } from '../lib/leads.js'
import { negocio } from '../data/negocio.js'
import { feriados, diasFechados } from '../data/feriados.js'
import BaseButton from './base/BaseButton.vue'
import BaseAlert from './base/BaseAlert.vue'
import BasePhoto from './base/BasePhoto.vue'
import BaseField from './base/BaseField.vue'
import BaseCalendario from './base/BaseCalendario.vue'
import BaseCheckbox from './base/BaseCheckbox.vue'

onBeforeUnmount(() => document.removeEventListener('mousedown', cliqueFora))

const router = useRouter()
const { aberto, fechar } = useReserva()

const dlg = ref(null)
const dias = ref([])
const dia = ref('')
const dataLivre = ref('')
const hoje = ref(new Date())
const outra = computed(() => dia.value === 'outra')
const minData = computed(() => minOutraData(hoje.value))
const maxData = computed(() => maxOutraData(hoje.value))
const validacaoData = computed(() =>
  outra.value ? validarOutraData({ iso: dataLivre.value, hoje: hoje.value, feriados, fechados: diasFechados }) : null,
)
// dia efetivo da reserva: o botão escolhido ou a data livre (vazia até ser válida)
const diaIso = computed(() => (outra.value ? (validacaoData.value.ok ? dataLivre.value : '') : dia.value))
const aConfirmar = computed(() => !!validacaoData.value?.aConfirmar)
const calAberto = ref(false)
const popup = ref(null)
const chipOutra = ref(null)
const bloqueada = (iso) => diasFechados.includes(iso)
function abrirCalendario() {
  dia.value = 'outra'
  calAberto.value = !calAberto.value
}
function escolherData(iso) {
  dataLivre.value = iso
  calAberto.value = false
  chipOutra.value?.focus()
}
function fecharCalendario() {
  calAberto.value = false
  chipOutra.value?.focus()
}
function cliqueFora(e) {
  if (!calAberto.value) return
  if (popup.value?.contains(e.target) || chipOutra.value?.contains(e.target)) return
  calAberto.value = false
}
watch(dia, (v) => {
  if (v !== 'outra') {
    dataLivre.value = ''
    calAberto.value = false
  }
})
const pessoas = ref('')
const menor = ref('nao')
const idades = ref('')
const origem = ref(null)
const aviso = ref('')
const copiaManual = ref(false)
const nome = ref('')
const whatsapp = ref('')
const aceite = ref(false)
const tocou = ref({ nome: false, whatsapp: false, aceite: false })
const salvando = ref(false)
const salvo = ref(false)
const falhou = ref(false)
const linkManual = ref('')
let gatilho = null

const opcoesPessoas = [...Array(negocio.pessoas.max - negocio.pessoas.min + 1)].map((_, i) => negocio.pessoas.min + i)

onMounted(() => {
  document.addEventListener('mousedown', cliqueFora)
  hoje.value = new Date()
  dias.value = proximosDiasAbertos({ hoje: new Date(), quantidade: 6, feriados, fechados: diasFechados })
  origem.value = lerOrigem(window.location.search, window.sessionStorage)
  lerUtms(window.location.search, window.sessionStorage) // guarda já na chegada
})

const pessoasNum = computed(() => (pessoas.value === 'mais' ? 'mais' : pessoas.value ? Number(pessoas.value) : null))
// idade do mais novo: só dígitos, até 14 (se passar de 14, descarta o último dígito)
function soIdade(e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 2)
  if (Number(v) > 14) v = v.slice(0, 1)
  idades.value = v
  e.target.value = v
}
const IDADE_MAX = 14
const IDADE_MIN = 1
const idadeNum = computed(() => (idades.value === '' ? null : Number(idades.value)))
// seta para cima: vazio começa na idade mínima do jogo; seta para baixo: vazio começa em 13
function ajustarIdade(delta) {
  const atual = idadeNum.value
  if (atual === null) idades.value = String(delta > 0 ? negocio.idadeMinima : IDADE_MAX - 1)
  else idades.value = String(Math.min(IDADE_MAX, Math.max(IDADE_MIN, atual + delta)))
}
function tecladoIdade(e) {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
  e.preventDefault()
  ajustarIdade(e.key === 'ArrowUp' ? 1 : -1)
}
const temMenor = computed(() => menor.value === 'sim')
// o botão "Idade" vira o input no clique; com idade já preenchida o input fica sempre visível
const editandoIdade = ref(false)
const mostrarInputIdade = computed(() => editandoIdade.value || idades.value !== '')
const inputIdade = ref(null)
async function abrirIdade() {
  editandoIdade.value = true
  await nextTick()
  inputIdade.value?.focus()
}
watch(temMenor, (v) => {
  if (!v) editandoIdade.value = false
})
const validacao = computed(() =>
  validarReserva({ dia: diaIso.value, pessoas: pessoasNum.value }),
)
// só mostramos erros que o usuário precisa corrigir, não os campos ainda vazios
const errosVisiveis = computed(() => {
  const e = validacao.value.erros
  const lista = []
  if (pessoas.value === 'mais' && e.pessoas) lista.push(e.pessoas)
  return lista
})

const contato = computed(() => validarContato({ nome: nome.value, whatsapp: whatsapp.value, aceite: aceite.value }))
// erro de campo só aparece depois que a pessoa mexeu nele
const erroCampo = (campo) => (tocou.value[campo] || (campo !== 'aceite' && !!{ nome: nome.value, whatsapp: whatsapp.value }[campo]) ? contato.value.erros[campo] || '' : '')
const podeEnviar = computed(() => validacao.value.ok && contato.value.ok && !salvando.value && !salvo.value)

// a hora entra na saudação: gerar de novo no envio evita "Boa tarde" velho se o modal ficou aberto
const gerarMensagem = () =>
  montarMensagem({
    nome: nome.value,
    dia: diaIso.value ? formatarRotulo(diaIso.value) : '',
    aConfirmar: aConfirmar.value,
    feriado: feriados.find((f) => f.data === diaIso.value)?.nome || '',
    pessoas: pessoasNum.value,
    temMenor: temMenor.value,
    idades: idades.value,
    agora: new Date(),
  })
const mensagem = computed(gerarMensagem)

watch(
  aberto,
  async (v) => {
    if (v) {
      gatilho = typeof document !== 'undefined' ? document.activeElement : null
      aviso.value = ''
      copiaManual.value = false
      falhou.value = false
      salvo.value = false
      linkManual.value = ''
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

async function abrir() {
  if (!podeEnviar.value) return
  salvando.value = true
  falhou.value = false
  // a aba abre já no clique (o Safari bloqueia janelas abertas depois de um await)
  const aba = window.open('about:blank', '_blank')
  if (aba) {
    try {
      aba.opener = null
    } catch {
      /* ignora */
    }
  }
  const msg = gerarMensagem()
  const lead = montarLead({
    nome: nome.value,
    whatsapp: whatsapp.value,
    dia: diaIso.value,
    pessoas: pessoasNum.value,
    temMenor: temMenor.value,
    idades: idades.value,
    origem: origem.value,
    mensagem: msg,
    search: lerUtms(window.location.search, window.sessionStorage),
    pagina: router.currentRoute.value.path,
  })
  const r = await salvarLead(lead)
  if (!r.ok) {
    aba?.close()
    falhou.value = true
    salvando.value = false
    return
  }
  track('seletor_concluido', { pessoas: pessoasNum.value, tem_menor: temMenor.value, dia: diaIso.value, origem: origem.value || 'direto' })
  try {
    window.sessionStorage.setItem('bnr_ultima_msg', msg)
  } catch {
    /* sem storage */
  }
  salvando.value = false
  salvo.value = true
  const url = montarUrl(msg)
  if (aba) {
    aba.location.href = url
    fechar()
    router.push('/obrigado')
  } else {
    // popup bloqueado: o lead já está salvo, então só oferecemos o link
    linkManual.value = url
  }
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
      <p class="seletor__lead">Escolha, deixe seu contato e a mensagem sai pronta. O horário é confirmado pelo WhatsApp. Sem sinal.</p>
      <p class="seletor__nota" data-testid="nota-obrigatorio"><span class="obrigatorio" aria-hidden="true">*</span> Campo obrigatório</p>

      <fieldset class="chips">
        <legend>Qual dia? <span class="obrigatorio" aria-hidden="true">*</span></legend>
        <label v-for="d in dias" :key="d.iso" class="chip">
          <input v-model="dia" type="radio" name="dia" :value="d.iso" />
          <span>{{ d.rotulo }}<small v-if="d.nomeFeriado"> · {{ d.nomeFeriado }}</small></span>
        </label>
        <button
          v-if="dias.length"
          ref="chipOutra"
          type="button"
          class="chip chip--botao"
          :class="{ 'chip--ativo': outra }"
          aria-haspopup="dialog"
          :aria-expanded="calAberto ? 'true' : 'false'"
          data-testid="chip-outra"
          @click="abrirCalendario"
        >
          <span>{{ dataLivre ? `Outra data: ${formatarRotuloCompleto(dataLivre)}` : 'Outra data' }}</span>
        </button>
        <p v-if="!dias.length" class="chips__vazio">Carregando os próximos dias de jogo…</p>
        <div v-if="calAberto" ref="popup" class="calendario-pop">
          <BaseCalendario :model-value="dataLivre" :min="minData" :max="maxData" :desabilitar="bloqueada" @update:model-value="escolherData" @fechar="fecharCalendario" />
        </div>
        <div v-if="outra && (validacaoData.erro || aConfirmar)" class="campo">
          <p v-if="validacaoData.erro" id="outra-data-erro" class="campo__erro" data-testid="erro-data">{{ validacaoData.erro }}</p>
          <p v-else-if="aConfirmar" id="outra-data-aviso" class="campo__aviso" data-testid="aviso-data">
            Dia fora do calendário de jogos, mas a gente pode abrir para você. Siga com a reserva e o time confirma pelo WhatsApp se é possível.
          </p>
        </div>
      </fieldset>

      <fieldset class="chips">
        <legend>Quantas pessoas vão jogar? <span class="obrigatorio" aria-hidden="true">*</span></legend>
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
        <div class="linha-menor" data-testid="linha-menor">
          <label class="chip"><input v-model="menor" type="radio" name="menor" value="sim" /><span>Sim</span></label>
          <div v-if="temMenor" class="campo campo--idade">
            <button v-if="!mostrarInputIdade" type="button" class="idade-botao" data-testid="idade-botao" aria-label="Idade do mais novo (opcional)" @click="abrirIdade">Idade</button>
            <template v-else>
              <label for="idades" class="sr-only">Idade do mais novo (opcional)</label>
              <div class="idade-passo">
                <input id="idades" ref="inputIdade" :value="idades" name="idades" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off" @input="soIdade" @keydown="tecladoIdade" />
                <button type="button" class="idade-passo__seta idade-passo__seta--mais" aria-label="Aumentar idade" data-testid="idade-mais" :disabled="idadeNum === IDADE_MAX" @click="ajustarIdade(1)">▲</button>
                <button type="button" class="idade-passo__seta idade-passo__seta--menos" aria-label="Diminuir idade" data-testid="idade-menos" :disabled="idadeNum !== null && idadeNum <= IDADE_MIN" @click="ajustarIdade(-1)">▼</button>
              </div>
            </template>
          </div>
          <span v-if="temMenor" class="linha-menor__sufixo" data-testid="sufixo-idade" aria-hidden="true">do mais novo</span>
        </div>
      </fieldset>

      <BaseAlert v-for="e in errosVisiveis" :key="e" tipo="erro">{{ e }}</BaseAlert>

      <fieldset class="contato">
        <legend>Seus dados</legend>
        <BaseField id="nome" v-model="nome" label="Seu nome" obrigatorio autocomplete="name" maxlength="80" :erro="erroCampo('nome')" @blur="tocou.nome = true" />
        <BaseField id="whatsapp" v-model="whatsapp" label="Seu WhatsApp, com DDD" obrigatorio type="tel" inputmode="tel" autocomplete="tel" :formatar="mascararWhatsapp" placeholder="(12) 99999-9999" :erro="erroCampo('whatsapp')" @blur="tocou.whatsapp = true" />
        <BaseCheckbox id="aceite" v-model="aceite" obrigatorio :erro="erroCampo('aceite')" @update:model-value="tocou.aceite = true">
          Autorizo a equipe a guardar meu nome e WhatsApp para falar sobre esta reserva. Veja a <RouterLink to="/privacidade" @click="fechar">política de privacidade</RouterLink>.
        </BaseCheckbox>
      </fieldset>

      <div class="previa" data-testid="previa">
        <p class="previa__rotulo">Sua mensagem</p>
        <p class="msg-linhas">{{ mensagem }}</p>
      </div>

      <BaseAlert v-if="falhou" tipo="erro">
        Não conseguimos salvar sua reserva agora. Seus dados continuam aqui: tente de novo ou chame a equipe no WhatsApp {{ negocio.whatsappTexto }}.
        <BaseButton variant="secundario" @click="abrir">Tentar de novo</BaseButton>
      </BaseAlert>
      <BaseAlert v-if="linkManual" tipo="sucesso">
        Reserva salva! Seu navegador bloqueou a nova aba: <a :href="linkManual" target="_blank" rel="noopener" data-testid="link-whatsapp">abrir o WhatsApp</a>.
      </BaseAlert>

      <BaseButton block :disabled="!podeEnviar" @click="abrir">{{ salvando ? 'Salvando…' : 'Abrir WhatsApp' }}</BaseButton>

      <div class="ajuda">
        <p>Se o WhatsApp não abrir, copie a mensagem e envie para <strong>{{ negocio.whatsappTexto }}</strong>.</p>
        <BaseButton variant="secundario" @click="copiar">Copiar mensagem</BaseButton>
        <BaseAlert v-if="aviso" tipo="info">{{ aviso }}</BaseAlert>
        <textarea v-if="copiaManual" readonly rows="4" class="manual" :value="mensagem" @focus="$event.target.select()" />
      </div>
    </form>
  </dialog>
</template>

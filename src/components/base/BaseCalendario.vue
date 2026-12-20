<script setup>
// Calendário em português (pt-BR), sem regra de negócio: o pai decide min, max e quais dias bloquear.
// Não usa input de data nativo: o idioma e o formato do campo nativo dependem do navegador.
import { ref, computed, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  min: { type: String, required: true },
  max: { type: String, required: true },
  desabilitar: { type: Function, default: () => false },
})
const emit = defineEmits(['update:modelValue', 'fechar'])

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
const pad = (n) => String(n).padStart(2, '0')
const iso = (a, m, d) => `${a}-${pad(m + 1)}-${pad(d)}`
const parse = (s) => s.split('-').map(Number)

const base = props.modelValue || props.min
const [a0, m0] = parse(base)
const ano = ref(a0)
const mes = ref(m0 - 1)
const raiz = ref(null)

const titulo = computed(() => `${MESES[mes.value]} de ${ano.value}`)
const indice = (a, m) => a * 12 + m
const [aMin, mMin] = parse(props.min)
const [aMax, mMax] = parse(props.max)
const noPrimeiro = computed(() => indice(ano.value, mes.value) <= indice(aMin, mMin - 1))
const noUltimo = computed(() => indice(ano.value, mes.value) >= indice(aMax, mMax - 1))

const bloqueado = (s) => s < props.min || s > props.max || !!props.desabilitar(s)

const semanas = computed(() => {
  const total = new Date(ano.value, mes.value + 1, 0).getDate()
  const vazios = new Date(ano.value, mes.value, 1).getDay()
  const celulas = [...Array(vazios).fill(null)]
  for (let d = 1; d <= total; d++) {
    const s = iso(ano.value, mes.value, d)
    celulas.push({ d, iso: s, bloqueado: bloqueado(s), rotulo: `${d} de ${MESES[mes.value]} de ${ano.value}` })
  }
  while (celulas.length % 7) celulas.push(null)
  return Array.from({ length: celulas.length / 7 }, (_, i) => celulas.slice(i * 7, i * 7 + 7))
})

// só um dia entra na ordem do Tab: o escolhido ou o primeiro disponível do mês
const alvoTab = computed(() => {
  const dias = semanas.value.flat().filter(Boolean)
  return (dias.find((x) => x.iso === props.modelValue && !x.bloqueado) || dias.find((x) => !x.bloqueado))?.iso
})

function mover(delta) {
  const m = mes.value + delta
  ano.value += Math.floor(m / 12)
  mes.value = ((m % 12) + 12) % 12
}

async function focar(s) {
  await nextTick()
  raiz.value?.querySelector(`[data-iso="${s}"]`)?.focus()
}

function teclado(e, s) {
  const passo = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
  if (!passo) return
  e.preventDefault()
  const [a, m, d] = parse(s)
  const dt = new Date(a, m - 1, d + passo)
  const alvo = iso(dt.getFullYear(), dt.getMonth(), dt.getDate())
  if (bloqueado(alvo)) return
  ano.value = dt.getFullYear()
  mes.value = dt.getMonth()
  focar(alvo)
}

function escape(e) {
  if (e.key !== 'Escape') return
  e.preventDefault()
  e.stopPropagation()
  emit('fechar')
}
</script>

<template>
  <div ref="raiz" class="calendario" role="dialog" aria-label="Escolher a data" data-testid="calendario" @keydown="escape">
    <div class="calendario__topo">
      <button type="button" class="calendario__seta" aria-label="Mês anterior" data-testid="mes-anterior" :disabled="noPrimeiro" @click="mover(-1)">‹</button>
      <p class="calendario__titulo" data-testid="mes-titulo" aria-live="polite">{{ titulo }}</p>
      <button type="button" class="calendario__seta" aria-label="Próximo mês" data-testid="mes-seguinte" :disabled="noUltimo" @click="mover(1)">›</button>
    </div>
    <div role="grid" :aria-label="titulo" class="calendario__grade">
      <div role="row" class="calendario__linha">
        <span v-for="s in SEMANA" :key="s" role="columnheader" class="calendario__semana">{{ s }}</span>
      </div>
      <div v-for="(sem, i) in semanas" :key="i" role="row" class="calendario__linha">
        <span v-for="(c, j) in sem" :key="j" role="gridcell">
          <button
            v-if="c"
            type="button"
            class="calendario__dia"
            :data-iso="c.iso"
            :aria-label="c.rotulo"
            :aria-pressed="c.iso === modelValue ? 'true' : 'false'"
            :disabled="c.bloqueado"
            :tabindex="c.iso === alvoTab ? 0 : -1"
            @click="emit('update:modelValue', c.iso)"
            @keydown="teclado($event, c.iso)"
          >{{ c.d }}</button>
        </span>
      </div>
    </div>
  </div>
</template>

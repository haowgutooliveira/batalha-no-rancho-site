import { ref } from 'vue'

// Estado do seletor de reserva, compartilhado por todos os botões do site.
const aberto = ref(false)
const local = ref('')

export function useReserva() {
  return {
    aberto,
    local,
    abrir(origemDoBotao = '') {
      local.value = origemDoBotao
      aberto.value = true
    },
    fechar() {
      aberto.value = false
    },
  }
}

import { negocio } from '../data/negocio.js'

// saudação pela hora do aparelho: 5h00-11h59 bom dia, 12h00-17h59 boa tarde, 18h00-4h59 boa noite
export function saudacao(agora = new Date()) {
  const h = agora.getHours()
  if (h >= 5 && h < 12) return 'Bom dia'
  if (h >= 12 && h < 18) return 'Boa tarde'
  return 'Boa noite'
}

// idade do mais novo: se vierem várias idades no texto, vale a menor
const maisNovo = (idades) => {
  const nums = (idades || '').match(/\d+/g)?.map(Number) || []
  return nums.length ? Math.min(...nums) : null
}

// Modelo:
//   Boa tarde! Meu nome é Maria. Quero reservar um horário no Batalha no Rancho
//
//   Dia: dom, 03/01.   (feriado: "Dia: sex, 25/12 (Natal).")
//   Somos 8 pessoas. Quais horários estão livres?
//   Temos menores de 14 anos: o mais novo tem 13 anos.
// A origem do anúncio não entra no texto (continua gravada no lead).
export function montarMensagem({ nome, dia, pessoas, temMenor, idades, aConfirmar, feriado, agora = new Date() }) {
  const n = String(nome || '').trim().split(/\s+/)[0] // só o primeiro nome
  const linhas = [`${saudacao(agora)}! ${n ? `Meu nome é ${n}. ` : ''}Quero reservar um horário no Batalha no Rancho`, '']
  if (dia) linhas.push(`Dia: ${dia}${feriado ? ` (${feriado})` : ''}${aConfirmar ? ' (a confirmar)' : ''}.`)
  const grupo = pessoas === 'mais' ? `Somos mais de ${negocio.pessoas.max} pessoas. ` : pessoas ? `Somos ${pessoas} pessoas. ` : ''
  linhas.push(`${grupo}Quais horários estão livres?`)
  if (temMenor) {
    const novo = maisNovo(idades)
    linhas.push(novo === null ? 'Temos menores de 14 anos.' : `Temos menores de 14 anos: o mais novo tem ${novo} anos.`)
  }
  return linhas.join('\n')
}

export const montarUrl = (mensagem, numero = negocio.whatsapp) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`

export function validarReserva({ dia, pessoas }) {
  const erros = {}
  if (!dia) erros.dia = 'Escolha o dia do jogo.'
  const { min, max } = negocio.pessoas
  if (pessoas === 'mais') {
    // não bloqueia nem avisa: lead de grupo grande não pode se perder, a equipe resolve pelo WhatsApp
  } else if (!Number.isInteger(pessoas) || pessoas < min || pessoas > max) {
    erros.pessoas = `Escolha de ${min} a ${max} pessoas.`
  }
  // a idade do menor não bloqueia a reserva: quem não puder jogar agora fica no contato e a equipe qualifica pelo WhatsApp
  return { ok: Object.keys(erros).length === 0, erros }
}

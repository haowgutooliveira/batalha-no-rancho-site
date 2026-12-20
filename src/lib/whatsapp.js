import { negocio } from '../data/negocio.js'

const ABERTURA = {
  casal: 'Oi! Vi o Duelo de Casais e quero reservar.',
  turma: 'Oi! Vi o anúncio da turma e quero reservar.',
  familia: 'Oi! Vi o anúncio da família e quero reservar.',
}
const ABERTURA_PADRAO = 'Oi! Quero reservar um horário no Batalha no Rancho.'

// idade do mais novo: se vierem várias idades no texto, vale a menor
const maisNovo = (idades) => {
  const nums = (idades || '').match(/\d+/g)?.map(Number) || []
  return nums.length ? Math.min(...nums) : null
}

export function montarMensagem({ origem, dia, pessoas, temMenor, idades, aConfirmar }) {
  const partes = [ABERTURA[origem] || ABERTURA_PADRAO]
  if (dia) partes.push(`Dia: ${dia}${aConfirmar ? ' (a confirmar)' : ''}.`)
  if (pessoas) partes.push(`Somos ${pessoas} pessoas.`)
  const novo = temMenor ? maisNovo(idades) : null
  if (novo !== null) partes.push(`Temos menores de 14 anos: o mais novo tem ${novo} anos.`)
  partes.push('Quais horários estão livres?')
  return partes.join(' ')
}

export const montarUrl = (mensagem, numero = negocio.whatsapp) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`

export function validarReserva({ dia, pessoas, temMenor, idades }) {
  const erros = {}
  if (!dia) erros.dia = 'Escolha o dia do jogo.'
  const { min, max } = negocio.pessoas
  if (pessoas === 'mais') {
    erros.pessoas = `Cada jogo tem no máximo ${max} pessoas. Para grupos maiores, a equipe divide em dois jogos: fale com a gente pelo WhatsApp.`
  } else if (!Number.isInteger(pessoas) || pessoas < min || pessoas > max) {
    erros.pessoas = `Escolha de ${min} a ${max} pessoas.`
  }
  if (temMenor) {
    const novo = maisNovo(idades)
    if (novo === null) erros.idades = 'Informe a idade do mais novo, por exemplo: 9.'
    else if (novo < negocio.idadeMinima) erros.idades = `A idade mínima é de ${negocio.idadeMinima} anos.`
    else if (novo >= 14) erros.idades = 'Informe a idade do mais novo: ele deve ter menos de 14 anos.'
  }
  return { ok: Object.keys(erros).length === 0, erros }
}

// Fonte única dos dados do negócio. Valores oficiais da operação (Iago, dez/2026).
// Para trocar o WhatsApp pelo número business, altere só `whatsapp`.
export const negocio = {
  nome: 'Batalha no Rancho',
  preco: 90,
  recarga: { valor: 30, bolinhas: 100 },
  bolinhasInclusas: 100,
  inclui: ['100 bolinhas', 'máscara', 'colete', 'marcador', 'macacão'],
  duracaoMin: 30,
  horario: { abre: '09:00', fecha: '17:00' },
  diasTexto: 'sábados, domingos e feriados',
  jogosPorDia: 8,
  pessoas: { min: 2, max: 10 },
  idadeMinima: 8,
  endereco: {
    linha: 'Av. Pedro Paulo, 7997, no caminho do Horto Florestal',
    cidade: 'Campos do Jordão, SP',
    fazenda: 'Fazenda Rancho Santo Antônio',
  },
  whatsapp: '5512996367882',
  whatsappTexto: '+55 12 99636-7882',
  instagram: 'https://www.instagram.com/batalha_no_rancho/',
  mapas: {
    embed: 'https://www.google.com/maps?q=Av.+Pedro+Paulo+7997+Campos+do+Jord%C3%A3o&output=embed',
    google: 'https://www.google.com/maps/search/?api=1&query=Av.+Pedro+Paulo+7997+Campos+do+Jord%C3%A3o',
    waze: 'https://waze.com/ul?q=Av.%20Pedro%20Paulo%207997%20Campos%20do%20Jord%C3%A3o&navigate=yes',
  },
}

export const valorGrupo = (pessoas) => pessoas * negocio.preco

export const fmtReais = (v) => `R$ ${v.toLocaleString('pt-BR')}`

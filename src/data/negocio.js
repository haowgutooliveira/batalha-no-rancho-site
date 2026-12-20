// Fonte única dos dados do negócio (operação: Iago, dez/2026).
// O valor do jogo NÃO é divulgado no site: é passado pela equipe no WhatsApp. Não reintroduza preço aqui.
// Para trocar o WhatsApp pelo número business, altere só `whatsapp`.
export const negocio = {
  nome: 'Batalha no Rancho',
  recarga: { tiros: 50 },
  bolinhasInclusas: 100,
  inclui: ['100 bolinhas', 'máscara', 'pescoceira', 'colete', 'marcador', 'macacão'],
  beneficios: [
    { item: '100 bolinhas', texto: 'Munição para jogar a batalha inteira sem se preocupar.' },
    { item: 'máscara', texto: 'Protege o rosto, os olhos e as orelhas durante todo o jogo.' },
    { item: 'pescoceira', texto: 'Protetor de pescoço para não machucar.' },
    { item: 'colete', texto: 'Protege o tronco e permite se mover com facilidade.' },
    { item: 'marcador', texto: 'Entregue pronto para jogar, com a pressão mais baixa que a normal, igual para todos.' },
    { item: 'macacão', texto: 'Cobre o corpo e a roupa, para você jogar sem medo de sujar.' },
  ],
  duracaoMin: 30,
  horario: { abre: '10:00', fecha: '16:00' },
  diasTexto: 'sexta a domingo, feriados e férias',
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


// Fonte única dos dados do negócio (operação: Iago, dez/2026).
// O valor do jogo NÃO é divulgado no site: é passado pela equipe no WhatsApp. Não reintroduza preço aqui.
// WhatsApp Business da operação: para trocar, altere `whatsapp` e `whatsappTexto`.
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
  whatsapp: '5512988102319',
  whatsappTexto: '+55 12 98810-2319',
  instagram: 'https://www.instagram.com/batalha_no_rancho/',
  // Ponto OFICIAL: ficha "Batalha No Rancho" no Google Maps. Não use o texto do endereço
  // (a geocodificação cai ~480 m à frente, num restaurante).
  mapas: {
    embed: 'https://www.google.com/maps?q=Batalha+No+Rancho,+Campos+do+Jord%C3%A3o&ll=-22.68984,-45.504604&z=17&t=k&output=embed',
    google: 'https://www.google.com/maps?ftid=0x94cc8f31bab0341b:0x9761121052c56959',
    waze: 'https://waze.com/ul?ll=-22.68984,-45.504604&navigate=yes',
  },
}


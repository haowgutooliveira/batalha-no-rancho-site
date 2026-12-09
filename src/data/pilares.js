export const pilares = [
  { id: 'descoberta', nome: 'Campos do Jordão além da paisagem' },
  { id: 'preco', nome: 'Preço e transparência' },
  { id: 'familia', nome: 'Família' },
  { id: 'casais', nome: 'Casais' },
  { id: 'amigos', nome: 'Amigos e grupos' },
  { id: 'seguranca', nome: 'Segurança e dúvidas' },
  { id: 'o-rancho', nome: 'O Rancho e as araucárias' },
  { id: 'temporada', nome: 'Calendário e temporada' },
]
export const nomePilar = (id) => pilares.find((p) => p.id === id)?.nome || id

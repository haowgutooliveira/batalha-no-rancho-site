// Só depoimentos reais: avaliações 5 estrelas do Google Meu Negócio do Batalha no Rancho
// (prints em "Plano de Conteúdos/Depoimentos/"). Lista vazia = blocos ocultos.
// Transcrição: nome como no Google; só erros claros corrigidos (o jeito de falar fica);
// sem emoji, sem etiquetas do Google (ex.: "Ótimo preço") e sem datas relativas ("há 2 anos").
// O primeiro, com destaque: true, é a citação grande da Home.
const origem = 'Avaliação no Google'

export const depoimentos = [
  { texto: 'O melhor paintball de Campos do Jordão.', autor: 'Clecio Uzumaki', origem, nota: 5, destaque: true },
  { texto: 'Yago e Beatriz muito simpáticos e atenciosos! Lugar muito legal, equipamentos todos muito bem higienizados! Fomos em família com crianças e todos adoraram!', autor: 'Monique Zafani', origem, nota: 5 },
  { texto: 'Experiência muito bacana. Atenção impecável do funcionário Yago para comigo e meus filhos.', autor: 'Rodrigo Fontenele', origem, nota: 5 },
  { texto: 'Experiência excelente e divertida! Yago foi muito atencioso e orientou muito bem toda minha família! Recomendado! Obrigado Yago!', autor: 'VN', origem, nota: 5 },
  { texto: 'Ótima experiência, o campo é adequado e justo, ou seja sem vantagens para nenhum dos lados um confronto justo. O instrutor é muito gente fina, sempre preocupado com a segurança durante o jogo. Recomendo', autor: 'Guilherme Zanella', origem, nota: 5 },
  { texto: 'Foi muuuuuito bommm ótima experiência e simplesmente perfeito a Beatriz e o Iago nos ajudou mto, eu simplesmente amei e recomendo mtooo venha gente', autor: 'Família Gripp', origem, nota: 5 },
  { texto: 'Funcionário Yago muito atencioso. Arena com vários obstáculos diferentes, muito divertido.', autor: 'Electric Jellyfish', origem, nota: 5 },
  { texto: 'Tooop demais, Yago muito gente boa. Vale muito a pena', autor: 'Outlet da Jess', origem, nota: 5 },
  { texto: 'Paintball na mata de araucária, excelente!', autor: 'Cabanas Nas Árvores', origem, nota: 5 },
]

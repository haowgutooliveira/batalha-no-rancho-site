# Spec: artigos de descoberta no blog e imagens dentro dos artigos
Data: 2026-12-20 (spec retroativa)

## Contexto
O blog tinha 4 artigos de roteiro e passeio. O pilar "descoberta" do plano de conteúdos pede artigos que levem o turista do roteiro padrão de Campos do Jordão ao programa em grupo na mata, e o calendário de carrosséis aponta cada post para um artigo SEO. Esta entrega adiciona 4 artigos e o que eles precisam para renderizar (imagens e infográficos no corpo).

## O que entra
- 4 artigos em `src/content/blog/`, pilar descoberta, sem preço nem "tempo livre/aberto" (regra CI-01):
  - `o-que-fazer-em-campos-do-jordao-alem-de-tirar-foto`
  - `como-fugir-da-multidao-em-campos-do-jordao`
  - `paintball-em-campos-do-jordao`
  - `floresta-de-araucarias-em-campos-do-jordao`
- Infográficos SVG em `public/img/blog/`.
- Capas dos 4 artigos em `src/data/capas.js`.
- Imagens internas no markdown (`![alt](/img/blog/x.svg)`) ganham a base do site e `loading="lazy"` (`src/lib/blog.js`) e estilo responsivo (`.artigo__corpo img`).

## Fluxo do usuário
1. O leitor abre o hub `/blog` e vê 8 cartões, cada um com capa.
2. Abre um artigo: índice lateral, vídeos do YouTube como player direto, infográficos no corpo e FAQ com schema.

## Casos cobertos (testes)
- [CF-04] Todos os links "Assista:" dos artigos viram player direto (contagem de iframes: 23).
- [CF-13] O hub lista 8 artigos; filtro por pilar reduz e limpa a lista.
- [CF-07] Cada cartão tem capa e link do artigo.
- [CI-01] Nenhum artigo cita R$ 90, valor da recarga ou "tempo livre/aberto".
- Imagem interna renderiza com a base do site e carregamento sob demanda.

## Fora do escopo
Preços e regras ficam nas páginas de reserva e de "incluso e regras", não nos artigos.

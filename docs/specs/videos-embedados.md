# Spec: vídeos do YouTube embedados nos artigos
Data: 2026-12-10

## Contexto
Os 10 vídeos dos artigos do blog estão como links "Assista: título (canal)" (no repositório e no export do redesign). O leitor precisa assistir dentro do artigo.

## Fluxo do usuário
1. O leitor chega ao parágrafo do vídeo e vê o botão ▶ com o título e o canal.
2. Ao clicar, o botão vira o player (youtube-nocookie, autoplay).
3. Abaixo fica uma legenda com o link "Abrir no YouTube".

## Decisões de design
- Player direto (iframe youtube-nocookie, loading=lazy), por pedido do usuário após ver o botão: o visual do botão ficou feio.
- O markdown não muda: um parágrafo que contém só um link "Assista: …" para youtube.com/watch ou youtu.be vira o player, no render (`src/lib/blog.js`).
- O título vem do texto do link, sem o prefixo "Assista:", com o canal mantido.
- Links do YouTube no meio de um texto continuam links.
- Reaproveita o `.video` / `.video__play` e o clique já tratado em `ArtigoView.vue`.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Parágrafo só com link "Assista:" vira facade com o id do vídeo — Testes: `data-yt` correto, título sem "Assista:", sem `<iframe>` no HTML
- [x] [CF-02] Legenda com link "Abrir no YouTube" — Testes: link original presente com rel noopener
- [x] [CF-03] Aceita youtu.be e parâmetros extras (&t=) — Testes: id extraído
- [x] [CF-04] Os 4 artigos geram 8 players e nenhum link "Assista:" solto — Testes: contagem em `montarPosts`
- [x] [CI-01] Link do YouTube no meio de um texto continua link — Testes: sem facade
- [x] [CI-02] Link de outro domínio com "Assista:" continua link — Testes: sem facade
- [x] [CF-05] Artigo mostra o iframe direto — Testes: iframes youtube-nocookie presentes, sem botão

## Extras pedidos na mesma entrega
- [x] [CF-16] Card do meio do artigo com a foto `pais-filhos` (BatalhaCard ganhou a prop `foto`); o do fim fica compacto
- [x] [CF-17] "Leia também" com a capa em miniatura, título e seta, como no redesign

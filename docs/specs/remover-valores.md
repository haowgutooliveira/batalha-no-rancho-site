# Spec: Remover valores do site e reposicionar "incluso"
Data: 2026-12-10

## Contexto
O Iago (operação) pediu para não divulgar o valor do jogo nem falar de tempo livre/aberto: o preço é acima do comum
de campos de paintball e o tempo extra é uma cortesia dada na hora, por amizade, depois de conhecer o grupo.

## Decisões (entrevista)
- Nenhum valor do Batalha no site (R$ 90, exemplos 2/4/8 pessoas, recarga R$ 30). Preços de outras atrações no blog ficam.
- Falar do que está incluso com foco em benefícios e segurança. Recarga: "cobrada à parte", sem valor.
- Nunca dizer que o tempo fica aberto/livre. Duração: só "cerca de 30 minutos por jogo".
- "Quanto custa?": o valor é passado pela equipe no WhatsApp, junto com os horários disponíveis.
- /preco-e-regras vira /incluso-e-regras ("O que está incluso e regras"), com redirect da rota antiga.
- Branch parte da main após o merge do PR 2 (redesign).

## Tarefas (fatias)
- [x] [CF-01] Dados: `negocio.js` sem preço/recarga/valorGrupo; lista de itens com benefício e segurança — Testes: negocio.spec
- [x] [CF-02] Componente `IncludedList` substitui `PriceTable` — Testes: kit.spec (benefícios, recarga à parte, sem R$)
- [x] [CF-03] Home, BatalhaCard, Sobre, SEO/schema sem valor — Testes: nenhuma página pública contém "R$"
- [x] [CF-04] Página "O que está incluso e regras" + redirect + links/menu/sitemap — Testes: rota nova, redirect da antiga
- [x] [CF-05] Landing /reservar: textos, FAQ ("quanto custa" → WhatsApp), bloco "o que está incluso" — Testes: views.spec
- [x] [CF-06] Blog: remover preço, recarga e tempo livre do Batalha nos 4 artigos — Testes: blog.spec
- [x] [CI-01] Nenhum texto sugere tempo livre/aberto em nenhuma página ou artigo — Testes: varredura

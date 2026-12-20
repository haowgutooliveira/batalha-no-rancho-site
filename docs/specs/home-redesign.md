# Spec: redesign visual da Home (feat)
Data: 2026-12-20
Branch: `feat/home-redesign` (criada a partir de `feat/obrigado-redesign`, para reutilizar o kit novo)

## Contexto
A /obrigado ganhou um redesign (topo em tela cheia, prova em números, mosaico com legendas
manuscritas, blocos de cor) e ficou mais forte que a Home. A Home precisa do mesmo nível visual,
deixando claro para quem chega que a melhor escolha de passeio em Campos do Jordão é o Batalha.
Agora há também prova social real: 9 avaliações 5 estrelas do Google Meu Negócio (prints em
`Plano de Conteúdos/Depoimentos/`).

## Fluxo do visitante (Home)
1. Topo em tela cheia com a foto do time entre as araucárias, véu escuro, etiqueta, h1, texto,
   botão de reserva e o apoio; polaroids "Pais x Filhos" e selfie e o selo "Próximo jogo" ao lado.
2. Faixa corrida com o que está incluso (como hoje).
3. "Escolha o seu jogo": 3 cartões altos com foto (Casal, Turma de amigos, Família).
4. **Novo:** depoimentos reais. Destaque grande para "O melhor paintball de Campos do Jordão."
   e os outros 8 em cartões com 5 estrelas, nome e "Avaliação no Google".
5. "O que está incluso no jogo" em painel de cor, com pílulas e pontos com ícone de check.
6. "O campo: barricadas no meio da mata" em mosaico de 12 colunas, como na /obrigado.
7. Blog em bloco escuro (como hoje, com cartões mais polidos).
8. "Como chegar" em cartão com foto.

## Decisões de design (entrevista de 2026-12-20)
- **Copy da Home não muda.** Só entra texto novo onde não havia bloco: o título dos depoimentos
  reutiliza "O que dizem quem já foi" (já usado no site) e a origem "Avaliação no Google".
- **Depoimentos:** nome como aparece no Google (só a inicial em maiúscula corrigida em "Clecio Uzumaki").
  Texto corrigindo só erros claros ("dimplismente" → "simplesmente", "campos" → "Campos", ".." → ".");
  o jeito de falar ("muuuuuito", "Tooop", "mtooo") fica. Sem o emoji do Outlet da Jess e sem a
  etiqueta "Ótimo preço" da Família Gripp (o site não fala de preço). Sem datas relativas
  ("há 2 anos"), que envelhecem.
- **Onde aparecem:** Home, /reservar e /obrigado (os blocos existentes passam a usar o componente novo).
- **Sem cores ou fontes novas**: tokens de `main.css`. Animações desligadas com movimento reduzido.
- **Commits locais por fatia e push no fim, sem PR** (como na /obrigado).

## Componentes
- Reutilizados: BasePhoto, BasePolaroid, MarqueeBand, ReserveButton, BaseButton.
- Novo no kit (sub-branch `feat/home-redesign--componente-depoimento`, merge local):
  - `BaseDepoimento`: `<figure>` com 5 estrelas acessíveis ("5 de 5 estrelas"), `<blockquote>` com o
    texto, avatar com a inicial, nome e origem; variante `destaque` (citação grande).
    Sem texto ou sem autor não renderiza; nota fora de 1–5 vira 5.

## Tarefas (fatiadas em TDD)
- [ ] [KIT-03] `BaseDepoimento` — Testes: figure/blockquote/figcaption; estrelas com rótulo acessível; inicial do avatar; variante destaque; sem texto ou autor não renderiza; nota inválida = 5
- [ ] [CF-01] Dados: 9 depoimentos reais em `depoimentos.js` — Testes: 9 itens, todos com texto, autor e origem Google; nenhum com R$, "preço" ou emoji
- [ ] [CF-02] Topo em tela cheia — Testes: `.hero.home-topo` com a foto `topo-time` prioritária, h1 e textos atuais, botão de reserva, polaroids
- [ ] [CF-03] Cartões de jogo — Testes: os 3 links para `/reservar?p=` continuam (testes atuais)
- [ ] [CF-04] Depoimentos na Home — Testes: `[data-bloco="depoimentos"]` com 1 destaque ("O melhor paintball de Campos do Jordão") e 8 cartões; nota 4,8 do Google
- [ ] [CF-05] Incluso em painel — Testes: textos atuais (incluso, estacionamento) continuam
- [ ] [CF-06] Mosaico do campo — Testes: 6 fotos com alt no `[data-bloco="campo"]`
- [ ] [CF-07] Depoimentos na /reservar e na /obrigado com o componente — Testes: os blocos aparecem com 9 depoimentos
- [ ] [CI-01] Sem depoimentos cadastrados, os 3 blocos somem — Testes: com a lista vazia (mock), nenhum `[data-bloco="depoimentos"]`
- [ ] [CI-02] Copy da Home intacta — Testes: os textos atuais do h1, lead, apoio e títulos de seção continuam presentes
- [ ] [CI-03] Regressão e acessibilidade — Testes: um h1, axe sem violações na Home, sem R$, suíte inteira verde

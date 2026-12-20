# Spec: redesign visual da /obrigado (feat)
Data: 2026-12-20
Branch: `feat/obrigado-redesign`
Referência visual: artifact de Design "Página de obrigado: Batalha no Rancho" (https://claude.ai/artifact/U1CStX6HxHEQZ7jVZBphn1)

## Contexto
A /obrigado (spec `obrigado.md`) já faz o reforço emocional, mas visualmente é uma sequência
de seções parecidas. O objetivo agora é a UI transmitir, sem mudar a mensagem, que jogar no
Batalha no Rancho foi a melhor escolha da família em Campos do Jordão: topo cinematográfico,
certeza sobre o próximo passo, prova em números, fotos de famílias jogando e o "momento serra".

## Fluxo do usuário
1. Envia o pedido no seletor → WhatsApp abre em outra aba → o site vai para /obrigado.
2. Topo em tela cheia com o loop do campo, selo ✓ animado e "Pedido de reserva registrado".
3. Cartão sobreposto ao topo com as 4 etapas: Pedido enviado ✓ → Resposta no WhatsApp (agora) →
   Horário confirmado → Dia da batalha; selo "Não cobramos sinal" e o número da equipe.
4. Prova em números (4,8 no Google, desde 1999, 2 mi m² de mata) + faixa do que está incluso.
5. Depoimentos (só se `depoimentos.js` tiver itens).
6. Mosaico de fotos com legendas manuscritas.
7. Vídeo POV em bloco escuro.
8. "Para o dia do jogo": foto do pôr do sol na serra + cartão amarelo (sapato fechado, endereço, Maps e Waze).
9. FAQ em acordeão.
10. "Já avisou a turma?" em bloco laranja com a polaroid do mascote.

## Decisões de design (entrevista de 2026-12-20)
- **Fundo do topo:** o loop do campo (`BaseVideo modo="loop"`) em tela cheia, com véu escuro para leitura; com movimento reduzido vira a imagem estática (comportamento atual do kit).
- **Microcopy nova entra toda:** frase manuscrita do topo ("Boa escolha. Campos do Jordão nunca mais vai ser só fondue."), textos curtos das 4 etapas, legendas do mosaico ("família inteira no time", "a partir de 8 anos"), "a próxima foto é da sua turma", "e no fim do dia, essa vista", "o resto, a equipe responde no zap", "te esperando no Rancho". As demais copys ficam como estão.
- **Etapas só visuais:** a etapa atual é sempre a 2 ("Resposta no WhatsApp"), marcada com `aria-current="step"`.
- **Sem cores ou fontes novas:** só os tokens de `main.css` (papel, areia, tinta, verde, ação, laranja, amarelo, Figtree, Caveat, raio 3px).
- **Animações** (selo, etapa atual pulsando, entrada do título) desligadas em `prefers-reduced-motion: reduce`.
- **Sem valores em R$**, `noindex`, evento `obrigado_visto` e mapas oficiais (`negocio.mapas`) continuam.
- **Commits locais por fatia** autorizados (sem push/PR; o PR é do `/novo-PR`).
- **Kit:** dois componentes genéricos novos em `base/` (ver abaixo). O projeto não tem Storybook; os componentes ganham teste em `tests/kit.spec.js` e comentário de uso no próprio arquivo, sem instalar Storybook (seria dependência nova fora do escopo).

## Componentes
- Reutilizados: `BaseVideo` (loop e player), `BasePhoto`, `BasePolaroid`, `BaseButton`, `BaseDetails`, `ProofBar`.
- Novos no kit (sub-branch `feat/obrigado-redesign--componente-etapas-numero`, mergeada local):
  - `BaseEtapas`: lista ordenada de etapas `{ titulo, texto, estado: 'feito'|'atual'|'pendente' }`; `aria-current="step"` na atual; estado inválido vira `pendente`; lista vazia não renderiza nada.
  - `BaseNumero`: número grande + legenda, variantes de cor `escuro|areia|verde`; variante inválida cai em `areia`.

## Tarefas (fatiadas em TDD)
- [ ] [KIT-01] `BaseEtapas` — Testes: `<ol>` com N `<li>`; `aria-current="step"` só na atual; feito mostra ✓ acessível ("concluída"); estado inválido = pendente; lista vazia não renderiza
- [ ] [KIT-02] `BaseNumero` — Testes: número e legenda; classe da variante; variante inválida = areia
- [ ] [CF-09] Topo em tela cheia — Testes: `[data-bloco="confirmacao"]` com loop de fundo, selo, `role="status"`, h1, frase manuscrita
- [ ] [CF-10] Etapas do pedido — Testes: `[data-bloco="depois"]` usa BaseEtapas com 4 etapas, a 2ª é a atual; "Não cobramos sinal"; número do WhatsApp
- [ ] [CF-11] Prova em números + inclusos — Testes: `[data-bloco="prova"]` com 3 BaseNumero (4,8 / 1999 / 2 mi m²), menção a Google e 315 avaliações, e os 6 itens de `negocio.inclui`
- [ ] [CF-12] Mosaico de fotos com legendas — Testes: 4 a 6 fotos com alt (já existe) + legendas manuscritas presentes
- [ ] [CF-13] Vídeo POV em bloco escuro — Testes: `[data-bloco="video"]` é seção escura com `video[controls][preload=none]`
- [ ] [CF-14] Para o dia do jogo com pôr do sol — Testes: foto `chegar` com alt; sapato fechado; endereço; Maps/Waze oficiais (já existe)
- [ ] [CF-15] Compartilhar em bloco laranja com polaroid do mascote — Testes: primeiro link é wa.me sem dados do lead (já existe); polaroid `mascote` com legenda
- [ ] [CI-05] Movimento reduzido — Testes: as classes animadas existem e `main.css` desliga as animações em `prefers-reduced-motion: reduce`
- [ ] [CI-06] Regressão — Testes: todos os testes de `obrigado.spec.js`, `obrigado-depoimentos.spec.js` e `views.spec.js` continuam verdes (sem R$, axe sem violações, 1 h1)

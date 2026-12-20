# Spec: mensagem do WhatsApp com saudação, nome e layout em linhas
Data: 2026-12-20
Branch: `feat/mensagem-whatsapp-saudacao`

## Contexto
A mensagem pronta do WhatsApp sai hoje numa linha só ("Oi! Quero reservar um horário no Batalha no Rancho. Dia: ... Somos N pessoas. ...").
O dono pediu um texto mais pessoal e legível: saudação pelo horário do dia, nome do cliente e linhas separadas.

## Modelo (decisão do pedido)
```
Boa tarde! Meu nome é Maria. Quero reservar um horário no Batalha no Rancho

Dia: dom, 03/01.
Somos 8 pessoas. Quais horários estão livres?
Temos menores de 14 anos: o mais novo tem 13 anos.
```

## Decisões de design (entrevista de 2026-12-20)
- **Saudação** pela hora do aparelho do cliente: 5h00 a 11h59 "Bom dia", 12h00 a 17h59 "Boa tarde", 18h00 a 4h59 "Boa noite".
- **Nome:** só o **primeiro nome** na mensagem e na prévia (revisto em 2026-12-20; o lead continua gravando o nome completo). Sem nome ainda (prévia), a primeira linha omite "Meu nome é": "Boa tarde! Quero reservar um horário no Batalha no Rancho".
- **Origem do anúncio (casal, turma, família) sai da mensagem.** Continua gravada no lead (`origem`) e nos eventos; só o texto muda.
- **Layout:** primeira linha, linha em branco, "Dia: ...", "Somos N pessoas. Quais horários estão livres?" e, só se houver menores, "Temos menores de 14 anos: ...". Sem "Dia" (não escolhido) a linha some; sem pessoas, fica só "Quais horários estão livres?". "(a confirmar)" continua na linha do dia.
- Quebras de linha viajam na URL do `wa.me` (`%0A`) e aparecem na prévia do modal (`white-space: pre-line`) e na tela de obrigado.
- Sem valores em R$.
- **Fora de escopo:** fuso de Brasília, alterar o lead.

## Casos de uso
Felizes:
- CF-01 Modelo completo: saudação + nome + pedido; linha em branco; Dia; Somos N pessoas + pergunta; menores.
- CF-02 Saudação por faixa de hora: 04:59 noite, 05:00 dia, 11:59 dia, 12:00 tarde, 17:59 tarde, 18:00 noite.
- CF-03 Sem nome: "Boa tarde! Quero reservar um horário no Batalha no Rancho" (sem "Meu nome é").
- CF-04 Sem menores a linha de menores não aparece; com menores sem idade: "Temos menores de 14 anos."
- CF-05 Origem do anúncio não aparece na mensagem, mas o lead continua com `origem`.
- CF-06 Prévia do modal e URL do WhatsApp preservam as quebras de linha.
- CF-07 Dia a confirmar: "Dia: ter, 12/01 (a confirmar)."

Infelizes:
- CI-01 Nome só com espaços é tratado como vazio.
- CI-02 Sem dia escolhido, a linha "Dia" não aparece; sem pessoas só a pergunta.
- CI-03 "Mais de 10" pessoas não entra como número (continua bloqueado no envio).
- CI-04 Nenhuma frase antiga ("Oi! Vi o anúncio...", "Oi! Quero reservar") sobra no `src/`.

## Tarefas (fatiadas em TDD)
- [x] [CF-02] `whatsapp.js`: `saudacao(agora)` — Testes: `whatsapp.spec.js` (limites de hora)
- [x] [CF-01, CF-03, CF-04, CF-07, CI-01, CI-02, CI-03] `montarMensagem` com nome, saudação e linhas — Testes: `whatsapp.spec.js`
- [x] [CF-05, CF-06, CI-04] `ReservaSeletor.vue`: passa o nome e a hora, prévia com quebras de linha, origem só no lead — Testes: `seletor.spec.js`, `obrigado`/`views.spec.js` se afetado
- [x] Validação final: suíte, build, conferência 375px

## Verificação
- `npm run test:unit` verde, `npm run build` ok, prévia conferida em 375px e desktop.

## Rodada 2: setas na idade do mais novo
- O campo "Idade" ganhou setas para cima e para baixo (botões, funcionam no celular) e as setas do teclado. Vazio: seta para cima começa em 8 (idade mínima do jogo) e para baixo em 13; teto 14, piso 1. Testes: `seletor.spec.js` CF-20.

# Spec: horário de funcionamento (sexta a domingo, feriados e férias, 10h às 16h)
Data: 2026-12-20
Branch: `feat/horario-funcionamento`
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 1)

## Contexto
O Iago pediu que o site informe o funcionamento de **sexta, sábado, domingo, feriados e férias, das 10h às 16h**.
Hoje o site diz "sábados, domingos e feriados, das 9h às 17h". "Férias" é qualquer férias, e o texto não diz "escolares".
O horário não é só texto: `src/lib/datas.js` calcula os 6 botões de dia do modal de reserva (só sábado, domingo e feriado)
e usa o horário de fechamento para tirar "hoje" da lista.

## Fluxo do usuário
1. O visitante vê o novo horário no rodapé, na home, em "Incluído e regras", em "Reservar" (incluindo o FAQ) e nas descrições do Google.
2. Ao abrir o modal de reserva, os 6 botões incluem as sextas.
3. Na quinta à noite, o "próximo jogo" é a sexta. Na sexta depois das 16h, "hoje" não é oferecido.
4. A mensagem do WhatsApp sai com o dia escolhido, como antes.

## Decisões de design (entrevista de 2026-12-20)
- **Sexta entra nos botões do modal.**
- **Férias só no texto.** Nenhuma lista de períodos de férias nos botões. O campo "Outra data" será o ajuste 8 do plano.
- **Texto padrão:** "Sexta a domingo, feriados e férias, 10h às 16h", ajustando a preposição conforme a frase ("Abrimos de sexta a domingo, feriados e férias, das 10h às 16h").
- **Blog atualizado nesta branch**, apenas trechos sobre o Batalha. Horários de outros lugares (Horto Florestal etc.) não mudam.
- **Fora de escopo:** componente único de horário (ajuste 9), campo "Outra data" (ajuste 8), documentos históricos em `docs/`.
- **1º de janeiro é o único dia do ano em que o Batalha não abre** (informado depois da entrevista): entra em `diasFechados` para 2027 e 2028 e nunca aparece no modal.
- **Emoji no card do feriado:** testado e descartado (não ficou bom na prática). Nada foi mantido.
- Sem valores em R$ em nenhum texto.

## Casos de uso
Felizes:
- CF-01 `negocio.horario` é 10:00 a 16:00 e `diasTexto` usa o texto novo.
- CF-02 Na quinta, o próximo dia aberto é a sexta; sexta aparece com rótulo "sex, DD/MM".
- CF-03 Na sexta às 15h59, hoje ainda é oferecido; às 16h01, não.
- CF-04 Sexta-feira Santa continua marcada como feriado, com o nome.
- CF-05 Dados estruturados do Google: sexta, sábado e domingo, das 10:00 às 16:00.
- CF-06 Rodapé, home, regras, reservar (FAQ e corpo), BatalhaCard e descrições mostram o texto novo.
- CF-07 O modal oferece sexta entre os botões de dia.
- CF-08 Artigos do blog citam o horário novo nos trechos sobre o Batalha.

Infelizes:
- CI-01 Sexta em `diasFechados` é removida da lista.
- CI-02 Segunda a quinta sem feriado nunca aparecem.
- CI-03 Feriado em dia de semana (ex.: quinta) continua aparecendo.
- CI-04 Nenhuma ocorrência de "9h às 17h" ou "sábados, domingos e feriados" como horário do Batalha no `src/`.
- CI-05 O texto não contém "escolares".
- CI-06 Horários de outros lugares nos artigos (Horto Florestal) permanecem como estão.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] `negocio.js`: horário e texto dos dias — Testes: `negocio.spec.js` com 10:00/16:00 e texto novo
- [x] [CF-02, CF-03, CF-04, CI-01, CI-02, CI-03] `datas.js`: sexta como dia aberto e fechamento às 16h — Testes: `datas.spec.js` atualizado (quinta→sexta, 15h59/16h01, Sexta Santa, fechados, dias de semana comuns)
- [x] [CF-05] `useSeo.js`: openingHours com Friday, Saturday, Sunday — Testes: teste do JSON-LD
- [x] [CF-06, CF-07] Páginas e modal com texto novo — Testes: `views.spec.js`, `kit.spec.js`, `seletor.spec.js` atualizados (quinta à noite começa na sexta)
- [x] [CF-08, CI-06] Artigos do blog: trechos do Batalha — Testes: varredura que falha se o horário antigo do Batalha voltar e confere que o Horto Florestal não mudou
- [x] [CI-04, CI-05] Varredura final em `src/` — Testes: nenhum texto antigo nem "escolares"

## Verificação
- Suíte completa (`npm run test:unit`) verde e `npm run build` sem erros.
- Conferência visual em 375px e desktop (rodapé, home, modal com sexta).

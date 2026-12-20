# Spec: campo "Outra data" no modal de reserva
Data: 2026-12-20
Branch: `feat/reserva-outra-data`
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 8). Depende do ajuste 1 (mergeado, PR #12).

## Contexto
O modal oferece só os 6 próximos dias abertos (sex, sáb, dom e feriados). Quem está de férias, ou quer um dia
fora desses botões, não tem como escolher. O ajuste adiciona uma data livre sem tirar os botões.

## Fluxo do usuário
1. Abre o modal. Em "Qual dia?" vê os 6 botões e, no fim, o chip **"Outra data"**.
2. Marca "Outra data": aparece um campo de data nativo (`input type="date"`), com `min` = hoje e `max` = hoje + 12 meses.
3. Escolhe a data. Se for sex, sáb, dom ou feriado: segue normal. Se for seg a qui sem feriado: aparece um aviso
   "Esse dia não é de jogo normal. A equipe confirma pelo WhatsApp se dá para abrir." e a reserva continua permitida.
4. A mensagem do WhatsApp (prévia ao vivo) sai com `Dia: ter, 12/01 (a confirmar).` (ou `Dia: sex, 08/01.` se for dia aberto).
5. Marcar um dos 6 botões esconde o campo e limpa a data livre. Voltar para "Outra data" mostra o campo vazio.

## Decisões de design (entrevista de 2026-12-20)
- **Prazo:** de hoje até 12 meses à frente. Hoje só vale antes do fechamento (16h); depois disso, "hoje" é data passada.
- **Seg a qui sem feriado:** aceita, com aviso e "(a confirmar)" na mensagem.
- **Data em `diasFechados` (ex.: 01/01):** bloqueia com erro ("Nesse dia não abrimos. Escolha outra data."). Vale também para os botões.
- **Interface:** chip "Outra data" dentro do grupo "Qual dia?", que revela o campo. Estados: vazio (sem erro, botão desabilitado), passada, além de 12 meses, inválida/incompleta, fechada, a confirmar.
- **Alternância:** vale a última escolha; ao marcar um botão a data livre é apagada.
- **Lead:** mesma coluna `dia` (tipo `date`), sem migração. "A confirmar" fica visível no texto salvo em `mensagem`.
- **Mensagem:** mesmo formato dos botões; só acrescenta `(a confirmar)` quando o dia não é de abertura normal.
- Sem valores em R$. Sem componente novo genérico: reutiliza `BaseField` (type `date`) e `BaseAlert`.
- **Fora de escopo:** lista de férias, componente único de horário (ajuste 9), migração de banco.

## Casos de uso
Felizes:
- CF-01 O modal mostra o chip "Outra data" depois dos 6 botões; o campo de data só aparece ao marcá-lo.
- CF-02 Data livre numa sexta/sábado/domingo/feriado futuro: sem aviso, mensagem `Dia: sex, DD/MM.`, botão "Abrir WhatsApp" habilitado.
- CF-03 Data livre numa segunda a quinta sem feriado: aviso de confirmação, mensagem `Dia: ter, DD/MM (a confirmar).`, reserva permitida.
- CF-04 O lead salvo leva a data livre em `dia` (ISO) e `mensagem` com o "(a confirmar)" quando couber.
- CF-05 Os 6 botões continuam funcionando como antes (mensagem, lead, evento `seletor_concluido`).
- CF-06 Alternância: botão → outra data → botão; vale a última e a data livre é limpa ao voltar a um botão.
- CF-07 O campo de data tem `min` (hoje) e `max` (hoje + 12 meses) e rótulo associado; modal sem violações no axe.

Infelizes:
- CI-01 Marcou "Outra data" e não escolheu: sem erro berrante, botão desabilitado.
- CI-02 Data passada: erro "Escolha uma data a partir de hoje.", botão desabilitado.
- CI-03 "Hoje" depois das 16h: tratado como passado.
- CI-04 Data além de 12 meses: erro, botão desabilitado.
- CI-05 Data em `diasFechados` (01/01/2027): erro "Nesse dia não abrimos...", botão desabilitado.
- CI-06 Data inválida (ex.: 2026-02-30, texto): erro, botão desabilitado.

## Tarefas (fatiadas em TDD)
- [x] [CI-02, CI-03, CI-04, CI-05, CI-06, CF-02, CF-03] `datas.js`: `validarOutraData({ iso, hoje, feriados, fechados })` → `{ ok, erro, aConfirmar }` — Testes: `datas.spec.js` (data válida, passada, hoje após 16h, >12 meses, fechada, inválida, seg-qui, feriado em quinta)
- [x] [CF-02, CF-03] `whatsapp.js`/`montarMensagem`: parâmetro `aConfirmar` acrescenta " (a confirmar)" — Testes: `whatsapp.spec.js`
- [x] [CF-01, CF-07, CI-01] `ReservaSeletor.vue`: chip "Outra data" e campo de data com min/max — Testes: `seletor.spec.js`
- [x] [CF-02, CF-03, CF-04, CI-02…CI-06] Seletor: validação, aviso, mensagem e lead com data livre — Testes: `seletor.spec.js` (prévia, payload do fetch)
- [x] [CF-05, CF-06] Seletor: botões intactos e alternância botão↔data livre — Testes: `seletor.spec.js`
- [x] [CF-07] Acessibilidade (axe) do modal com o campo aberto — Testes: `seletor.spec.js` ou `kit.spec.js`
- [x] Varredura final: sem R$, README atualizado, `npm run build` ok, conferência 375px e desktop

## Verificação
- `npm run test:unit` verde e `npm run build` sem erros.
- Conferência visual em 375px e desktop (chip, campo, aviso, erro).

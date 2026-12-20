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
   "Dia fora do calendário de jogos, mas a gente pode abrir para você. Siga com a reserva e o time confirma pelo WhatsApp se é possível." e a reserva continua permitida.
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

---

# Rodada 2: calendário próprio em português (mesma branch)
Data: 2026-12-20

## Contexto
O `input type="date"` nativo mostra "dd/mm/yyyy" e nomes de mês/dia no idioma do aparelho (o código não controla isso), e ainda
aceita digitação, o que pode dar errado. O Iago/dono pediu: o seletor abre ao clicar em "Outra data", tudo em português,
"dd/mm/aaaa" no lugar de "dd/mm/yyyy" e nada para digitar.

## Fluxo do usuário
1. Clica no chip "Outra data": abre um **popup de calendário** (flutuante, sobre o modal) com o mês atual.
2. Cabeçalho "dezembro de 2026" com setas de mês anterior/seguinte; semana começa no domingo (dom, seg, ter, qua, qui, sex, sáb).
3. Dias passados, depois de 12 meses e dias fechados (01/01) ficam desabilitados. Seg a qui sem feriado são clicáveis e mostram o aviso "a confirmar".
4. Ao tocar num dia, o popup fecha e o chip passa a mostrar "Outra data: ter, 12/01/2027" (dd/mm/aaaa). Clicar de novo reabre no mês escolhido.
5. Esc ou clique fora fecha o popup (sem fechar o modal de reserva). Marcar um dos 6 botões limpa a data livre.

## Decisões de design
- **Componente novo `base/BaseCalendario.vue`** (genérico, sem regra de negócio): props `modelValue` (ISO), `min`, `max`, `desabilitar(iso)`; evento `update:modelValue`. Meses, dias e rótulos em pt-BR escritos no próprio componente (sem biblioteca, sem `Intl` dependente do aparelho).
- **Sem campo de texto nem `input type="date"`**. O chip é um botão (`aria-haspopup="dialog"`, `aria-expanded`); o popup é `role="dialog"` com grade `role="grid"` e foco no dia selecionado/primeiro disponível; setas do teclado movem o dia.
- Popup flutuante ancorado ao chip; no celular (375px) ocupa a largura do modal, sem estourar a tela.
- Regras de validação continuam em `validarOutraData` (`datas.js`); o calendário só impede o clique. Os erros de data passam a ser raros, mas as mensagens ficam como rede de segurança.
- Formato exibido: dd/mm/aaaa. Nenhum "yyyy" visível ao usuário em lugar algum do site.
- Lead, mensagem do WhatsApp e "(a confirmar)" não mudam.

## Casos de uso
Felizes:
- CF-08 Clicar em "Outra data" abre o calendário (sem `input type="date"` no modal).
- CF-09 Meses e dias da semana aparecem em português ("dezembro de 2026", dom…sáb); setas trocam o mês.
- CF-10 Escolher um dia fecha o popup e o chip mostra "Outra data: ter, 12/01/2027"; mensagem e lead usam a data.
- CF-11 Clicar de novo no chip reabre o calendário no mês da data escolhida.
- CF-12 Esc e clique fora fecham só o calendário (o modal continua aberto).
- CF-13 Teclado: setas movem o dia, Enter escolhe; axe sem violações com o popup aberto.
- CF-14 Escolher um dos 6 botões fecha o popup e limpa a data livre.

Infelizes:
- CI-07 Dias passados, "hoje" depois das 16h, depois de 12 meses e dias fechados estão desabilitados e não selecionam ao clicar.
- CI-08 Seta de mês anterior desabilitada no mês atual; seguinte desabilitada no último mês permitido.
- CI-09 Nenhum texto "yyyy" nem "dd/mm/yyyy" no `src/` e nenhum `type="date"`.
- CI-10 Seg a qui sem feriado selecionável mostra o aviso e "(a confirmar)" (regressão).

## Tarefas (fatiadas em TDD)
- [x] [CF-09, CI-07, CI-08] `BaseCalendario.vue`: grade, rótulos pt-BR, limites e dias desabilitados — Testes: `tests/calendario.spec.js`
- [x] [CF-13] `BaseCalendario.vue`: teclado, foco e acessibilidade (axe) — Testes: `tests/calendario.spec.js`
- [x] [CF-08, CF-10, CF-11, CF-12, CF-14, CI-10] `ReservaSeletor.vue`: chip abre o popup, escolha, reabertura, Esc/fora, alternância — Testes: `tests/seletor.spec.js` (substitui os testes que usavam `outra-data`)
- [x] [CI-09] Varredura: sem `type="date"` nem "yyyy" no `src/`; README — Testes: `tests/calendario.spec.js` (varredura)
- [x] Validação final: suíte, build, conferência 375px e desktop

---

# Rodada 3: idade do mais novo ao lado do "Sim" (mesma branch)
Data: 2026-12-20

- Ao marcar "Sim" em "Tem alguém com menos de 14 anos?", o campo da idade abre **ao lado** do "Sim" (mesma linha), não abaixo.
- O campo pede só a **idade do mais novo** (um número, rótulo acessível "Idade do mais novo"); se vierem várias idades, vale a menor.
- ~~Validação: obrigatório, mínimo 8 anos, menor que 14.~~ **Revisto:** a idade é opcional e nunca bloqueia nem mostra erro. Quem não puder jogar agora fica no contato (lead) e a equipe qualifica pelo WhatsApp / CRM. Sem idade: "Temos menores de 14 anos.". Mensagem do WhatsApp com idade: "Temos menores de 14 anos: o mais novo tem N anos."
- Lead: mesma coluna `idades`, sem migração.
- [x] Testes: `seletor.spec.js` (CF-15, CI-03) e `whatsapp.spec.js` (CF-03, CI-11). Conferido em 375px.
- **Campo compacto e numérico:** só dígitos, até 14 (acima disso descarta o último dígito), no máximo 2 caracteres, largura de 5rem, placeholder "Idade" (rótulo acessível "Idade do mais novo (opcional)"). Teste: `seletor.spec.js` CF-17.

---

# Rodada 4: máscara no WhatsApp (mesma branch)
- O campo "Seu WhatsApp, com DDD" tem máscara de telefone (DD) 9XXXX-XXXX (fixo: (DD) XXXX-XXXX): só dígitos, no máximo 11, colar com +55 tira o código do país. O lead continua gravando só os dígitos.
- Implementação: `mascararWhatsapp` em `src/lib/leads.js` e prop genérica `formatar` no `BaseField`. Testes: `leads.spec.js`, `base-field.spec.js`, `seletor.spec.js` (CF-18).
- Texto visível "do mais novo" à direita do input Idade (só com menores; decorativo, o rótulo acessível continua no label). Teste: `seletor.spec.js` CF-19.

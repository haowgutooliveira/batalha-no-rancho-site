# Spec: botão "Idade", asterisco nos obrigatórios, feriado na mensagem e "Mais de 10" sem bloqueio
Data: 2026-12-20

## Contexto
No seletor de reserva, o campo de idade do mais novo é pequeno e o placeholder "Idade" não fica legível. Além disso, o formulário não indica quais campos são obrigatórios.

## Fluxo do usuário
1. Marca "Sim" em "Tem alguém com menos de 14 anos?": aparece um **botão "Idade"** (no lugar do input).
2. Clica no botão: ele se transforma no input numérico (com as setas ▲▼), já com foco.
3. Se já houver idade preenchida, o input continua visível. Marcando "Não", tudo some e o botão volta no próximo "Sim".
4. Campos obrigatórios levam `*` (vermelho, `aria-hidden`) e há a nota "* Campo obrigatório".

## Decisões de design
- Idade continua **opcional** (sem `*`): nunca trava o envio.
- Obrigatórios com `*`: Qual dia?, Quantas pessoas vão jogar?, Seu nome, Seu WhatsApp e o aceite da privacidade.
- Input sem placeholder (o botão faz esse papel). Botão e input ocupam a mesma largura.
- `BaseField` e `BaseCheckbox` ganham a prop `obrigatorio` (asterisco + `aria-required`).

## Ajustes pedidos depois
- **Feriado na mensagem do WhatsApp:** `Dia: sex, 25/12 (Natal).` (com "a confirmar": `(Natal) (a confirmar)`). O botão "Qual dia?" continua `sex, 25/12 · Natal`.
- **"Mais de 10" não bloqueia nem mostra aviso:** não se perde lead. A mensagem diz "Somos mais de 10 pessoas." e o lead grava `pessoas = 10` (limite do banco, 2 a 10); o texto real fica em `mensagem`. Sem migração.

## Tarefas (fatiadas em TDD)
- [x] [CF-21] "Sim" mostra botão "Idade", sem input — Testes: botão existe, input não
- [x] [CF-22] Clicar no botão troca por input focado — Testes: input existe, botão some, foco no input
- [x] [CF-23] Idade já preenchida mantém o input; "Não" e "Sim" de novo volta ao botão se vazio
- [x] [CF-24] Asteriscos nos obrigatórios e nota explicativa; idade sem asterisco
- [x] [CF-25] `BaseField`/`BaseCheckbox` com `obrigatorio` — Testes: asterisco aria-hidden e aria-required
- [x] [CF-26] Feriado na mensagem — Testes: unitário de `montarMensagem` e integração no seletor (Natal via "Outra data")
- [x] [CF-27] Feriado + a confirmar na mesma linha
- [x] [CF-28] "Mais de 10" envia sem aviso; lead grava 10; mensagem diz "mais de 10 pessoas"
- [x] [CI-11] Dia comum não ganha parênteses

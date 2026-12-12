# Spec: Salvar leads do seletor no Supabase antes do WhatsApp
Data: 2026-12-12

## Contexto
Hoje o seletor de reserva (`src/components/ReservaSeletor.vue`) monta a mensagem e abre `wa.me` direto: nenhum lead fica registrado, só chega no WhatsApp do Iago. Queremos gravar cada lead (dados da reserva, contato, origem do anúncio e UTMs) no Supabase **antes** de abrir o WhatsApp, para medir campanhas e não depender só da conversa.

## Fluxo do usuário
1. A pessoa abre o seletor e escolhe dia, nº de pessoas e se há menores (como hoje).
2. No fim do formulário, preenche **Nome** e **WhatsApp** e marca o **aceite obrigatório** (LGPD).
3. Clica em "Abrir WhatsApp": o site abre uma aba em branco no próprio clique (evita o bloqueio de popup do Safari/iOS), grava o lead no Supabase e, só se gravar, redireciona a aba para o `wa.me` com a mensagem pronta e leva para `/obrigado`.
4. Se a gravação falhar: fecha a aba em branco, mostra `BaseAlert` de erro com "Tentar de novo" e o telefone do Iago; os dados digitados ficam preservados. Não há "abrir assim mesmo".
5. O atalho "Prefiro só abrir o WhatsApp" é **removido**: todo caminho até o WhatsApp passa pelo cadastro.

## Decisões de design (entrevista)
- **Projeto Supabase novo** ("Batalha no Rancho"), criado via MCP; confirmar custo (`get_cost`/`confirm_cost`) antes de criar.
- Tabela `public.leads`, com RLS: o papel `anon` só tem `INSERT` (sem `SELECT`/`UPDATE`/`DELETE`); leitura apenas pelo painel/`service_role`. Validação por `CHECK` no banco (tamanhos, `pessoas` entre 2 e 10, idades, aceite verdadeiro).
- Campos salvos: `nome`, `whatsapp` (só dígitos, com DDD), `dia` (date), `pessoas` (int), `tem_menor` (bool), `idades` (text), `origem` (casal/turma/familia/null), `mensagem` (texto enviado ao WhatsApp), `utm_source/medium/campaign/content/term`, `fbclid`, `pagina` (rota onde ocorreu), `consentimento_em` (timestamptz, obrigatório), `criado_em` (default now()).
- Sem dependência nova: `fetch` direto no endpoint PostgREST (`/rest/v1/leads`) com a chave pública (anon) em `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (variáveis de repositório no GitHub Actions; fora do repositório local).
- Timeout de 8 s na gravação; clique duplo ignorado enquanto salva (botão desabilitado, "Salvando…").
- LGPD: checkbox obrigatório de aceite; política de privacidade passa a citar a coleta de nome/telefone, a finalidade (reserva) e o Supabase como operador.
- UI: campos no fim do formulário, antes da prévia da mensagem. Nome/WhatsApp/aceite nascem como componente do kit (`base/BaseField.vue` e `base/BaseCheckbox.vue`, com teste, story/entrada no guia de componentes), compondo `BaseButton`/`BaseAlert`.
- Estados: loading no botão, erro com "Tentar de novo", erros inline por campo.
- Evento de rastreio `seletor_concluido` passa a disparar só depois do salvamento bem-sucedido.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Infra: projeto Supabase + tabela `leads` + RLS (anon só INSERT) via MCP, com migração versionada em `supabase/migrations/` — Testes: spec lê o SQL da migração e confirma RLS ligado, policy só de INSERT, CHECKs; no banco real, INSERT anon ok e SELECT anon devolve vazio/negado
- [x] [CF-02] `lib/leads.js`: `montarLead()` junta formulário + origem + UTMs + página + mensagem — Testes: payload com todos os campos, whatsapp só dígitos, UTMs lidos da query
- [x] [CF-03] `lib/leads.js`: `salvarLead()` faz POST ao PostgREST com cabeçalhos `apikey`/`Authorization`/`Prefer: return=minimal` — Testes (fetch mockado): URL, método, cabeçalhos e corpo corretos; resolve `{ok:true}` em 201
- [x] [CF-04] `validarReserva` valida nome, WhatsApp (DDD + 8/9 dígitos) e aceite — Testes: aceita válido; mensagens de erro por campo
- [x] [CF-05] Seletor: campos Nome, WhatsApp e checkbox exibidos; botão só habilita com tudo válido — Testes de componente
- [x] [CF-06] Seletor: clique abre aba em branco, salva e só então redireciona para o `wa.me` e vai para `/obrigado`; `seletor_concluido` dispara após salvar — Testes: ordem das chamadas (window.open antes do fetch; location depois), tracking após sucesso
- [x] [CF-07] Política de privacidade cita nome/telefone, finalidade e Supabase — Testes: texto presente
- [x] [CF-08] README e workflow de deploy documentam/injetam `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` — Testes: deploy.yml contém as duas variáveis
- [x] [CI-01] Falha de rede/500 no Supabase: não abre o WhatsApp, fecha a aba em branco, mostra `BaseAlert` com "Tentar de novo" e o telefone do Iago, preserva os campos — Testes: fetch rejeita / 500
- [x] [CI-02] Timeout (8 s) tratado como falha — Testes com timers falsos
- [x] [CI-03] Clique duplo/requests simultâneos: segunda chamada ignorada enquanto salva (um único INSERT) — Testes: dois cliques, fetch chamado uma vez
- [x] [CI-04] Campos inválidos (nome vazio, telefone curto, sem aceite) bloqueiam o envio e mostram erro inline — Testes
- [x] [CI-05] Popup bloqueado (`window.open` devolve null): salva mesmo assim e redireciona na mesma aba como último recurso, ou mostra o link do WhatsApp — Testes
- [x] [CI-06] Sem `VITE_SUPABASE_URL`/`ANON_KEY` configuradas: erro claro, não abre o WhatsApp, sem exceção não tratada — Testes
- [x] [CI-07] Atalho "Prefiro só abrir o WhatsApp" não existe mais — Testes: botão ausente
- [x] [CI-08] RLS: anon não consegue SELECT/UPDATE/DELETE; INSERT com `pessoas` fora de 2–10 ou sem consentimento é rejeitado pelo CHECK — Testes: SQL da migração + verificação manual via MCP (`execute_sql`/`get_advisors`)

- [x] [CF-09] Função `public.ping()` no banco (retorna `now()`, `SECURITY INVOKER` (não precisa de privilégio elevado), `EXECUTE` só para anon) na mesma migração — Testes: SQL da migração contém a função e o GRANT; no banco real, `POST /rest/v1/rpc/ping` com a chave anon devolve 200
- [x] [CF-10] Workflow `.github/workflows/supabase-ping.yml` com `schedule` (segunda e quinta) e `workflow_dispatch`, que chama `/rest/v1/rpc/ping` usando `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` — Testes: spec lê o YAML e confirma cron `0 12 * * 1,4`, `workflow_dispatch`, chamada ao `rpc/ping`, `curl --fail` e que nenhuma chave está escrita no arquivo
- [x] [CI-09] Ping com falha (não 2xx) faz o job falhar, para o GitHub avisar por e-mail — Testes: o YAML usa `--fail` (ou checa o status) e não ignora erro
- [x] [CI-10] Workflow não vaza segredos nem roda em PR de fork — Testes: só `schedule`/`workflow_dispatch`, sem `pull_request`; segredos vêm de `secrets`/`vars`

## Observações
- Ping: o plano gratuito do Supabase pausa o projeto após 7 dias sem atividade. Um cron estritamente semanal não deixa folga (o GitHub pode atrasar a execução), então o workflow roda **segunda e quinta** (`0 12 * * 1,4`), o que cumpre o "toda semana" com margem. O GitHub também desativa workflows agendados após 60 dias sem commits no repositório; se isso acontecer, é só reativar na aba Actions.
- Há uma alteração não commitada em `README.md` antes desta feature; ela será mantida e não faz parte desta spec.
- `.env.meta` já está no `.gitignore`; a chave anon do Supabase é pública por desenho, mas **nunca** colocar a `service_role` no repositório ou no front.

## Desvios da spec durante a implementação
- `validarContato` fica em `lib/leads.js` (separado de `validarReserva`, para não quebrar os testes e usos existentes).
- `public.ping()` ficou `SECURITY INVOKER` (o alerta de segurança do Supabase apontou o DEFINER; a função só devolve `now()`).
- Projeto Supabase criado: "Batalha no Rancho" (`hudfefgdxlaodlpdfhri`, região sa-east-1, custo US$ 0/mês). A chave usada no site é a legada `anon` (JWT), porque o código a envia também como `Authorization: Bearer`.

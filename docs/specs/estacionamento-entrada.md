# Spec: estacionamento e entrada
Data: 2026-12-20
Branch: `feat/ajustes` (decisão do dono: todos os ajustes na mesma branch, um PR só no fim)
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 5)

## Contexto
O texto "Estacionamento e entrada: Sem cobrança" e "Sem estacionamento ou entrada à parte" podem ser lidos
como "não tem estacionamento". Existe estacionamento, e ele não é cobrado.

## Decisões de design
- Texto padrão: **"Não cobramos estacionamento nem entrada"**.
- Vale para a tabela "O que está incluso", o card do Batalha e o painel da home.
- Blog, FAQ e "Como chegar" já dizem "não é cobrado" / "sem cobrança de estacionamento" e não mudam.
- Sem valor em R$.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Tabela "O que está incluso" diz "Não cobramos estacionamento nem entrada" — Testes: `tests/estacionamento.spec.js`
- [x] [CF-02] Card do Batalha e home dizem o mesmo — Testes: varredura de `src/`
- [x] [CI-01] Nenhum texto "Sem cobrança" solto nem "Sem estacionamento" — Testes: varredura de `src/`

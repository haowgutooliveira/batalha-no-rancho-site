# Spec: pressão igual para todos
Data: 2026-12-20
Branch: `feat/pescoceira` (decisão do dono: todos os ajustes na mesma branch, um PR só no fim)
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 4)

## Contexto
A equipe não ajusta a pressão por pessoa. Todos jogam na mesma pressão, já mais baixa que a normal.
Os textos diziam "pressão ajustada para menores", sugerindo regulagem por idade.

## Decisões de design
- Texto padrão: **"a pressão do marcador é mais baixa que a normal, igual para todos"**.
- Idade mínima (8 anos) e a orientação de informar a idade de cada participante ficam.
- Vale para site, FAQ, blog (trechos do Batalha) e SVGs do blog. Perguntas genéricas ao leitor sobre outros campos ("se o campo ajusta o marcador") não mudam.
- Sem valor em R$. Pendência: o Iago aprova o texto final (afirmação de segurança).

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Textos do site (dados, home, reservar, sobre, regras, card, segurança) dizem pressão mais baixa e igual para todos — Testes: `tests/pressao.spec.js`
- [x] [CF-02] Blog e SVGs do Batalha com o mesmo texto — Testes: varredura
- [x] [CI-01] Nenhum texto diz que a pressão é "ajustada" para menores — Testes: varredura de `src/` e `public/img/blog`

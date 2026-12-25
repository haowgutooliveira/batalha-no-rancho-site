# Spec: fechar no Natal (25/12)
Data: 2026-12-24

## Contexto
O paintball não abre no Natal. O site ainda oferecia 25/12 para agendar.

## Decisões
- Vale todo ano da lista (2026, 2027 e 2028), como o 01/01.
- Entra em `diasFechados` (`src/data/feriados.js`); o Natal continua na lista de feriados.
- Publicar assim que os testes passarem (aprovado em 2026-12-24).

## Tarefas
- [x] [CF-01] 25/12 não aparece nos dias oferecidos nem como próximo jogo (2026, 2027, 2028)
- [x] [CI-01] Data livre 25/12 é recusada com "Nesse dia não abrimos"
- [x] [CI-02] No calendário do seletor o 25/12 fica desabilitado

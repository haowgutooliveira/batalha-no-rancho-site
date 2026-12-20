# Spec: mapa-pino-correto (fix)
Data: 2026-12-20
Branch: `feat/ajustes` (decisão do dono: todos os ajustes na mesma branch, um PR só no fim)
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 7)

## Contexto
O mapa de "Como chegar" geocodifica o texto do endereço e cai ~480 m à frente, no restaurante
(`-22.6940332, -45.5034849`). O ponto oficial é a ficha "Batalha No Rancho" no Google Maps.

## O que mudou
- `src/data/negocio.js`: `mapas` passa a usar a ficha oficial (`-22.68984, -45.504604`,
  ftid `0x94cc8f31bab0341b:0x9761121052c56959`), em vez do texto do endereço.
  - `embed`: iframe centrado nas coordenadas da ficha (sem chave de API).
  - `google`: abre a ficha pelo `ftid` (rota direto ao lugar).
  - `waze`: navega pelas coordenadas (o texto do endereço também errava).
- Endereço escrito mantido como está.

## Verificação
- [x] [CF-01] coordenadas e ftid oficiais no `negocio.mapas` — `tests/mapa.spec.js`
- [x] [CF-02] Maps, Waze e embed apontam para a ficha — idem
- [x] [CI-01] nenhum link usa o texto do endereço nem o ponto antigo — idem
- [x] [CI-02] sem chave de API exposta — idem
- [ ] Conferência visual (celular e desktop) e clique em "Abrir no Maps" no celular: manual, pelo Iago/dono

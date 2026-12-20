# Spec: recarga de 50 tiros
Data: 2026-12-20
Branch: `feat/recarga-50-tiros`
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 2)

## Contexto
O Iago pediu que a recarga seja de **50 tiros**. Hoje o site diz "A recarga de 100 bolinhas é cobrada à parte"
(`IncluidoRegrasView` via `IncludedList.vue`, lendo `negocio.recarga.bolinhas`) e um artigo do blog fala em "recarga de bolinhas".

## Fluxo do usuário
1. Em "Incluído e regras", o item "Recarga (opcional)" diz: "Quer continuar atirando? A recarga de 50 tiros é cobrada à parte."
2. O artigo do blog sobre fugir da multidão cita a recarga com o mesmo termo e número.

## Decisões de design (entrevista de 2026-12-20)
- **Só a recarga vira "tiros".** "100 bolinhas" inclusas, FAQ, home, reservar e demais artigos não mudam.
- **Blog atualizado:** "a recarga de bolinhas é cobrada à parte" passa a "a recarga de 50 tiros é cobrada à parte" (só no artigo `como-fugir-da-multidao-em-campos-do-jordao`).
- **Dados:** `negocio.recarga` passa de `{ bolinhas: 100 }` para `{ tiros: 50 }`. Nenhum outro código lê `recarga.bolinhas` além de `IncludedList.vue`.
- Sem valor em R$ em nenhum texto.
- Fora de escopo: trocar "bolinhas" inclusas por "tiros", mexer em número de bolinhas incluídas.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Dados: `negocio.recarga` é `{ tiros: 50 }` e não existe `recarga.bolinhas` — Testes: `tests/negocio.spec.js` atualizado
- [x] [CF-02] Item "Recarga (opcional)" mostra "50 tiros" e "cobrada à parte", sem R$ — Testes: `tests/kit.spec.js`
- [x] [CF-03] Artigo do blog cita "recarga de 50 tiros" — Testes: `tests/blog.spec.js`
- [x] [CI-01] Nenhum texto do site diz "recarga de 100" nem "recarga de bolinhas"; "100 bolinhas" inclusas continuam — Testes: varredura em `src/` e nos artigos
- [x] [CI-02] Nenhum R$ no item da recarga nem no artigo — Testes: já cobertos em kit e blog, mantidos verdes

## Achado na busca global
Além do blog da multidão, 4 textos diziam "recarga de bolinhas" (3 artigos, `paintball-em-campos-do-jordao` e o FAQ de `ReservarView.vue`). Todos viraram "recarga de 50 tiros". "Valores e condições de recarga" (sem número) ficou como estava.

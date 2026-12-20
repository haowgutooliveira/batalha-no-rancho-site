# Spec: sapato fechado (fix)
Data: 2026-12-20
Branch: `feat/ajustes` (decisão do dono: todos os ajustes na mesma branch, um PR só no fim)
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 6)

## Contexto
O texto "Sapato fechado e roupa confortável que possa sujar. O macacão é fornecido. No frio, use camadas
por baixo dele." contradiz a operação: o cliente veste o macacão, e a equipe pede o mínimo de roupa por
baixo, porque o cliente passa calor.

## O que mudou
- `src/views/IncluidoRegrasView.vue`: card "O que vestir".
- `src/views/ReservarView.vue`: FAQ "Que roupa devo usar?".
- Texto novo nos dois: **"Venha como estiver. O macacão é a roupa certa para jogar com conforto, e o Batalha o fornece sem custo adicional. Só pedimos sapato fechado."** (tom premium: o público vai bem vestido; sem valor em R$)
- `src/content/blog/paintball-em-campos-do-jordao.md`: trechos de roupa alinhados (macacão é a roupa de jogo, sem camadas/agasalho por baixo).

## Fora de escopo
- Orientar "venha com pouca roupa por baixo": o Iago não pediu. Só entra se ele confirmar.
- Artigos do blog sobre outros temas (frio, Horto, aventura): conselho genérico, não mudam.
- `negocio.js` macacão "sem medo de sujar": descreve o macacão, não a roupa do cliente.

## Verificação
- [x] [CF-01] Card diz o texto novo — `tests/sapato-fechado.spec.js`
- [x] [CF-02] FAQ diz o texto novo — idem
- [x] [CI-01] Sem "roupa confortável que possa sujar" nem "camadas por baixo" nas páginas — idem
- [x] [CI-02] Sem "pouca roupa" inventado — idem

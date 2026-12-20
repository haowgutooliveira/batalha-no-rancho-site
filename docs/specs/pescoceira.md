# Spec: pescoceira
Data: 2026-12-20
Branch: `feat/pescoceira`
Plano geral: `Ajustes/PLANO-AJUSTES.md` (ajuste 3)

## Contexto
O Iago pediu que a **pescoceira** (protetor de pescoço, para não machucar) conste no equipamento incluso.
Ele escreveu "Percoceira" numa linha: é erro de digitação, o termo correto é **pescoceira**.

## Fluxo do usuário
1. Em "Incluído e regras", a lista "Está incluso" mostra o item **pescoceira: Protetor de pescoço para não machucar.**, logo após a máscara.
2. "Segurança" diz "Máscara, pescoceira, colete e macacão protegem você do início ao fim." (a frase da pressão fica como está).
3. As demais listas de equipamento (home, reservar, sobre, card, faixa) citam a pescoceira.

## Decisões de design (entrevista de 2026-12-20)
- **Todas as listas de equipamento do site** ganham a pescoceira (não só os 3 pontos do plano), para nenhuma lista ficar desatualizada.
- **Ordem:** bolinhas, máscara, pescoceira, colete, marcador, macacão.
- **Escrita:** "pescoceira" em minúscula nas listas, "Pescoceira" no início de frase. Nunca "percoceira".
- **Segurança:** só insere a pescoceira; a frase "Para os menores, a pressão do marcador é ajustada" **não muda** (é reescrita no ajuste 4, evitando conflito).
- **Blog:** só os trechos sobre o equipamento do Batalha. Trechos genéricos de paintball, de outros campos e perguntas ao leitor ("capacete", checklists) não mudam.
- Sem valor em R$. Fotos (`alt`) e legendas de imagem não mudam.
- Fora de escopo: reescrever pressão (ajuste 4), recarga, horário.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Dados: `negocio.inclui` e `negocio.beneficios` trazem pescoceira após a máscara, com o texto "Protetor de pescoço para não machucar." — Testes: `tests/negocio.spec.js`
- [x] [CF-02] "O que está incluso" e "Segurança" (IncludedList) mostram a pescoceira; frase da pressão intacta — Testes: `tests/kit.spec.js`
- [x] [CF-03] Listas de equipamento de Home, Reservar (sub, passos, FAQ, sobre), Sobre, BatalhaCard e faixa citam a pescoceira — Testes: `tests/views.spec.js` / `kit.spec.js`
- [x] [CF-04] Artigos do blog citam a pescoceira nos trechos do Batalha — Testes: `tests/blog.spec.js`
- [x] [CI-01] Nenhum "percoceira" no site (src, tests, blog) — Testes: varredura
- [x] [CI-02] Nenhuma lista de equipamento do Batalha ("máscara, colete..." sem pescoceira) sobra em `src/` — Testes: varredura
- [x] [CI-03] Sem R$ nos textos alterados — Testes: já cobertos, mantidos verdes

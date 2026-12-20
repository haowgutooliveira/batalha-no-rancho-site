# Spec: redesign visual da /sobre (feat)
Data: 2026-12-20
Branch: `feat/sobre-redesign` (criada a partir de `feat/home-redesign`, que já tem os depoimentos e o kit novo)

## Contexto
A /obrigado e a Home ganharam o redesign; a /sobre ainda está no visual antigo. Ela precisa do
mesmo nível, deixando claro que o Batalha é a melhor escolha em Campos do Jordão, e passa a
mostrar os 9 depoimentos reais do Google (`src/data/depoimentos.js`).

## Fluxo do visitante (/sobre)
1. Topo em tela cheia com a foto da chegada ao campo, véu escuro, h1, logo em creme e o texto atual; polaroid da selfie ao lado.
2. História: o parágrafo de destaque e o texto atuais, com 3 números grandes abaixo (4,8 ★ no Google, 1999, 2 mi m²).
3. **Novo:** parede de avaliações. "O melhor paintball de Campos do Jordão." em faixa larga e os outros 8 em 4 colunas.
4. "O campo e a turma": a galeria com zoom (como hoje), com visual polido.
5. "Segurança" no bloco amarelo, com ícone, e o botão de reserva.

## Decisões de design (entrevista de 2026-12-20)
- **Copy da /sobre não muda.** Textos novos só os já usados no site: "O que dizem quem já foi", a nota "★ 4,8 no Google (315 avaliações do Aventura no Rancho)" e as legendas dos números da /obrigado.
- **Depoimentos em parede de avaliações** (diferente da Home): destaque em faixa larga + 8 em 4 colunas (2 no tablet, 1 no celular).
- **Números grandes** com BaseNumero, reaproveitando as legendas da /obrigado.
- Faixas escuras com largura total (sem recuo lateral), como na Home.
- Sem cores ou fontes novas; animações desligadas com movimento reduzido.
- **Commits locais por fatia e push no fim, sem PR.**

## Componentes
- Reutilizados: BaseDepoimento, BaseNumero, BasePhoto, BasePolaroid, GaleriaFotos, ReserveButton. Nenhum componente novo.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Topo em tela cheia — Testes: `.sobre-topo` com a foto `passo-chegada` prioritária de fundo, h1, logo e polaroid
- [x] [CF-02] História com números — Testes: os 2 parágrafos atuais + 3 `.numero` (4,8 / 1999 / 2 mi m²)
- [x] [CF-03] Parede de avaliações — Testes: `[data-bloco="depoimentos"]` com 1 destaque ("O melhor paintball de Campos do Jordão.") e 8 cartões; nota 4,8 do Google
- [x] [CF-04] Galeria e segurança — Testes: galeria com zoom (teste atual) e bloco de segurança com o texto atual e o botão de reserva
- [x] [CI-01] Sem depoimentos cadastrados, o bloco some — Testes: `/sobre` entra em `depoimentos-vazio.spec.js`
- [x] [CI-02] Copy da /sobre intacta — Testes: h1, lead, os 2 parágrafos da história, "O campo e a turma" e o texto de segurança presentes
- [x] [CI-03] Regressão e acessibilidade — Testes: um h1, axe sem violações, sem R$, suíte inteira verde

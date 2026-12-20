# Spec: preview-share-sem-preco (fix)
Data: 2026-12-20

## Contexto
Ao compartilhar o link do site (WhatsApp, Instagram, etc.), o preview usa `public/og.png`, e essa imagem trazia a linha "R$ 90 por pessoa · tudo incluso". O site não divulga preço em lugar nenhum, então o preview contradizia a regra.

## O que mudou
- `public/og.png`: a linha do preço foi apagada. A logo, o nome e "Paintball em Campos do Jordão" ficam como estavam.
- `tests/og-preview.spec.js`: teste de regressão que lê os pixels do PNG e garante que não há texto laranja (a cor do preço) abaixo do subtítulo, e que a logo e o nome continuam lá.
- Quem já compartilhou o link pode continuar vendo o preview antigo: WhatsApp e Facebook guardam a imagem em cache. Para forçar a atualização, usar o Depurador de Compartilhamento do Facebook (Sharing Debugger).

## Verificação
- [x] Regressão: o teste falha com o `og.png` antigo e passa com o novo.

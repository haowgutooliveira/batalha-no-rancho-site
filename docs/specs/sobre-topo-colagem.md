# Spec: topo da /sobre em colagem (feat)
Data: 2026-12-20

## Contexto
O topo da /sobre tinha só a foto de fundo e uma polaroid, e ficou pobre perto da Home e da /obrigado. As fotos boas (chegada ao campo no fundo e a selfie do time) continuam; o que muda é a composição, usando mais do acervo do Iago e do Instagram.

## O que mudou
- Topo: selo "4,8 no Google", título, logo, texto atual e botão de reserva à esquerda; à direita, um mural com a selfie do time como polaroid principal, dois vídeos curtos em loop (time correndo na mata e criança equipada), as fotos "na trincheira" e "mira" e o selo "Ecoturismo desde 1999".
- Fita de fotos rolando na base do topo, que para com movimento reduzido.
- Mídias novas: 4 fotos (`trincheira`, `mira`, `base`, `bandeira`) e 2 loops mudos (`loop-corrida`, ~370 KB; `loop-familia`, ~310 KB), dentro do orçamento de 10 MB de vídeo do site, registrados em `scripts/otimizar-midia.py`.
- Sem mudança de copy: os textos novos são legendas manuscritas e rótulos curtos.

## Verificação
- [x] Testes existentes da /sobre (topo, h1, logo, polaroid, galeria, axe) seguem verdes.
- [x] Conferido no navegador em 1440 px e no celular (375 px), sem rolagem lateral.

# Spec: utm-persistir-na-visita (fix)
Data: 24/12/2026

## Contexto
Os anúncios de venda levam ao site com UTMs, mas o lead lia o endereço só no envio. Quem navegava
para outra página antes de reservar era gravado sem origem.

## O que mudou
`src/lib/utm.js` guarda `utm_*` e `fbclid` em `sessionStorage` na chegada; `ReservaSeletor.vue`
usa esses valores no lead. Vale o último link com UTMs; some ao fechar a aba.

## Verificação
- [x] Regressão: `seletor.spec.js` (CF-19), lead com UTMs depois de navegar
- [x] `utm.spec.js`: substituição, ausência e armazenamento bloqueado

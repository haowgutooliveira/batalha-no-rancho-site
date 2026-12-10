# Spec: Meta Pixel no site, blog e LPs
Data: 2026-12-10

## Contexto
O site já tem a infraestrutura do Pixel: `carregarTerceiros` (src/lib/tracking.js) injeta o `fbevents.js` só depois do aceite de cookies e lê `VITE_META_PIXEL_ID` (src/App.vue). O ID nunca foi configurado, então nada é carregado hoje. Falta: obter o ID do Pixel da conta de anúncios do Batalha no Rancho, configurá-lo no deploy e disparar eventos de conversão.

## Fluxo do usuário
1. Visitante abre qualquer rota (home, LPs, blog, artigos) e vê o aviso de cookies.
2. Se aceitar, o Pixel carrega e dispara `PageView` na carga e a cada troca de rota (site é SPA).
3. Ao clicar em Reservar (`reserva_iniciada`) dispara `Lead`; ao concluir o seletor (`seletor_concluido`) dispara evento de lead do seletor.
4. Se recusar, nada de terceiros carrega e nenhum evento é enviado.

## Decisões de design
- Sem conector pago: integração direta com a Marketing API do Meta (gratuita) por script local `scripts/meta-ads.mjs` (Node, fetch nativo, Graph API). Token e ID da conta em `.env.meta` (ignorado pelo git, nunca commitado nem colado no chat): `META_ACCESS_TOKEN`, `META_AD_ACCOUNT_ID`.
- Escopo da API nesta feature: SOMENTE LEITURA (listar pixels da conta e relatórios de insights). Criação de anúncios fica para outra feature.
- O ID do Pixel não é secreto. ID informado pelo usuário: 1195574716351683. O snippet colado NÃO vai direto no index.html: isso dispararia o Pixel antes do aceite de cookies (LGPD) e contradiria a política de privacidade; usamos o carregamento existente com consentimento.
- ID guardado como variável do GitHub Actions `VITE_META_PIXEL_ID`, repassada ao `npm run build` no workflow de deploy.
- Eventos de conversão: `Lead` em `reserva_iniciada`; `Lead` (com `content_name: 'seletor'`) em `seletor_concluido`. Só disparam se `fbq` existir (consentimento dado).
- PageView em trocas de rota após a primeira (a primeira já vem do init).
- Sem Conversions API (server-side) neste escopo.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] `track` também chama `fbq` para eventos mapeados quando `window.fbq` existe — Testes: `track('reserva_iniciada')` chama `fbq('track','Lead',...)`; `seletor_concluido` chama Lead com content_name seletor
- [x] [CF-02] PageView em navegação SPA — Testes: `page_view` após a 1ª rota chama `fbq('track','PageView')`; a carga inicial não duplica
- [x] [CF-03] (já existia em .github/workflows/deploy.yml) Workflow de deploy passa `VITE_META_PIXEL_ID` (vars) ao build — Testes: arquivo do workflow contém `VITE_META_PIXEL_ID: ${{ vars.VITE_META_PIXEL_ID }}`
- [x] [CF-04] Política de privacidade/README citam o Pixel configurado — Testes: README documenta a variável
- [x] [CI-01] Sem `fbq` (sem consentimento ou sem ID) `track` não quebra e só usa dataLayer — Testes: chamada sem `window.fbq` não lança
- [x] [CI-02] ID inválido (não numérico) não injeta script — Testes: `carregarTerceiros({pixelId:'abc"x'})` não carrega (evita injeção no inline)
- [x] [CF-05] Script lista os pixels da conta — Testes: `listarPixels` chama `GET /act_<id>/adspixels` com o token e devolve id e nome
- [x] [CF-06] Script gera relatório de insights — Testes: `relatorio({periodo,nivel})` chama `/act_<id>/insights` com campos gasto, impressões, cliques, CPC, leads e formata tabela
- [x] [CI-04] Sem `.env.meta`/token ou ID da conta — Testes: erro claro em pt-BR, sem chamada de rede
- [x] [CI-05] Erro da API (token expirado, permissão) — Testes: mensagem amigável sem vazar o token
- [x] [CI-06] `.env.meta` está no `.gitignore` — Testes: arquivo `.gitignore` contém a entrada
- [x] [CI-03] Consentimento recusado não dispara nada — Testes: `fbq` ausente e nenhum script

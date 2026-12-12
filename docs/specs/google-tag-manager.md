# Spec: Google Tag Manager no site
Data: 2026-12-11

## Contexto
Instalar o contêiner GTM-PXCBVSC2 no site (SPA Vue com vite-ssg). O trecho colado pelo usuário era um híbrido gtag/GTM (sem `gtm.start`), então usamos o snippet oficial do GTM.

## Fluxo do usuário
Visitante abre qualquer rota; o GTM carrega no `<head>` de todas as páginas, antes do aviso de cookies.

## Decisões de design
- Snippet oficial no `index.html` (head) + `<noscript>` iframe logo após `<body>`; entra em todas as rotas geradas pelo SSG.
- ID fixo no código: GTM-PXCBVSC2 (não é secreto).
- Carrega SEMPRE, sem esperar o consentimento (decisão do usuário, 2026-12-11). Isso difere do Pixel/GA4, que seguem gated pelo aceite. Risco LGPD assumido: gerenciar o consentimento dentro do GTM (Consent Mode) e revisar a política de privacidade.
- GA4 e Meta Pixel diretos no código ficam como estão; evitar duplicar essas tags dentro do GTM.
- `track()` já empurra eventos no `window.dataLayer`, que o GTM consome.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Head do index.html tem o snippet oficial do GTM-PXCBVSC2 — Testes: contém `googletagmanager.com/gtm.js`, `gtm.start`, `dataLayer` e o ID
- [x] [CF-02] `<noscript>` com iframe `ns.html?id=GTM-PXCBVSC2` logo após `<body>` — Testes: aparece depois de `<body>` e antes de `#app`
- [x] [CI-01] Snippet não depende de consentimento nem de variável de ambiente — Testes: ID literal no HTML, sem placeholders
- [x] [CI-02] Snippet não duplica `gtag('config')` (GA4 segue só no código) — Testes: index.html não contém `gtag(`
- [x] [CF-05] Política de privacidade informa que o GTM carrega em toda visita — Testes: texto cita o GTM e não afirma mais "nenhum script de terceiros"

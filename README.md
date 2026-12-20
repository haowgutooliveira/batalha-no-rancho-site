# Batalha no Rancho: site, blog e landing de reserva

Paintball na Fazenda Rancho Santo Antônio, Av. Pedro Paulo, 7997, Campos do Jordão.
Vue 3 + Vite, pré-renderizado (vite-ssg) e publicado no GitHub Pages.

## Rodar

```bash
npm install
npm run dev          # desenvolvimento
npm run test:unit    # testes
npm run build        # gera dist/ (HTML pré-renderizado, sitemap, robots, 404)
```

Atalho de terminal (derruba e sobe o site em http://localhost:4200): `site-batalha` · só derrubar: `site-batalha stop` · ver se está no ar: `site-batalha status`.

## Onde mexer

| O quê | Onde |
|---|---|
| Horário, idade, lotação, itens inclusos, WhatsApp (o valor do jogo não é divulgado no site) | `src/data/negocio.js` (fonte única) |
| Feriados e dias sem jogo | `src/data/feriados.js` |
| Vídeo da landing | `src/data/midia.js` (vazio = bloco oculto) |
| Depoimentos | `src/data/depoimentos.js` (vazio = bloco oculto) |
| Novo post do blog | `src/content/blog/<slug>.md` com frontmatter (`titulo`, `seoTitulo`, `resumo`, `pilar`, `data`, `slug`) |
| Vídeo dentro de um post | Parágrafo só com `[Assista: Título (Canal)](https://www.youtube.com/watch?v=ID)`; vira o player do YouTube direto no artigo |
| Cores e fontes | `src/assets/main.css` (variáveis em `:root`) |

## Publicação (GitHub Pages)

1. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
2. Todo push na `main` roda testes, build e deploy (`.github/workflows/deploy.yml`).
3. Endereço padrão: `https://haowgutooliveira.github.io/batalha-no-rancho-site/`.
4. Domínio próprio: crie as variáveis de repositório `VITE_BASE=/` e `VITE_SITE_URL=https://seudominio.com.br` e adicione o arquivo `public/CNAME`.

## Rastreio (opcional)

Defina as variáveis de repositório `VITE_META_PIXEL_ID` e `VITE_GA4_ID`. O Google Tag Manager (GTM-PXCBVSC2, fixo no `index.html`) carrega em toda visita; o Pixel e o GA4 só carregam depois que o visitante aceita os cookies. Eventos: `page_view`, `reserva_iniciada`, `seletor_concluido`, `obrigado_visto` (página /obrigado, sem dados pessoais).

O Pixel da Meta recebe `PageView` (a cada rota), `Lead` em `reserva_iniciada` (`content_name: reserva`) e `Lead` em `seletor_concluido` (`content_name: seletor`). O ID do Pixel é numérico; qualquer outro valor é ignorado.

## Leads (Supabase)

O seletor de reserva (6 botões de dia mais "Outra data", um calendário próprio em português com datas até 12 meses; seg a qui sem feriado vai como "a confirmar") grava cada lead na tabela `public.leads` do Supabase **antes** de abrir o WhatsApp (se não gravar, o WhatsApp não abre). O esquema está em `supabase/migrations/`. A chave pública (anon) só consegue inserir; a leitura é pelo painel do Supabase (Table Editor).

Defina as variáveis de repositório `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (Settings → Secrets and variables → Actions → Variables). Nunca coloque a chave `service_role` no site nem no repositório.

**Ping semanal:** o plano gratuito pausa o projeto após 7 dias sem uso. O workflow `.github/workflows/supabase-ping.yml` chama a função `public.ping()` toda segunda e quinta (e pode ser disparado à mão em Actions). Se o GitHub desativar o agendamento por falta de commits (60 dias), reative na aba Actions.

### Relatórios do Meta Ads (Marketing API, somente leitura)

Crie o arquivo `.env.meta` na raiz (já está no `.gitignore`) com `META_ACCESS_TOKEN` (token de usuário do sistema com `ads_read`) e `META_AD_ACCOUNT_ID` (`act_...`). Depois:

```bash
node scripts/meta-ads.mjs pixels
node scripts/meta-ads.mjs relatorio last_30d campaign
```

## Documentação

- [`docs/ux/plano-ux-ui-batalha-no-rancho.md`](docs/ux/plano-ux-ui-batalha-no-rancho.md): plano de UX/UI e auditoria.
- [`docs/specs/site-vue-github-pages.md`](docs/specs/site-vue-github-pages.md): spec de implementação.

## Fotos e vídeos

As imagens do site são geradas a partir das originais (que ficam fora do repositório) por `scripts/otimizar-midia.py`. Ele cria os WebP em `public/img`, os vídeos leves em `public/media` e o manifesto `src/data/fotos.js` (com o texto `alt` de cada foto). Para trocar ou incluir uma foto, edite a lista `FOTOS` do script e rode:

```bash
FFMPEG=/caminho/do/ffmpeg python3 scripts/otimizar-midia.py
```

Depois associe a foto às telas (artigos: `src/data/capas.js`). Os testes bloqueiam foto sem `alt`, foto fora do orçamento de peso e imagens marcadas como proibidas no script.

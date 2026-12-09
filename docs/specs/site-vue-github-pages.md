# Spec: site Batalha no Rancho (Vue 3 + GitHub Pages)
Data: 09/12/2026 · Branch: `feat/site-vue-github-pages` · Plano de origem: `docs/ux/plano-ux-ui-batalha-no-rancho.md`

## Contexto
Lotar a agenda de sáb, dom e feriados (9h–17h). Site institucional + blog + landing de reserva. A conversão é o clique em "Reservar pelo WhatsApp" com mensagem montada pelo site. Sem back-end.

## Decisões da entrevista
| Tema | Decisão |
|---|---|
| Publicação | Repositório **público** + GitHub Pages (Actions). `base` configurável por variável (`VITE_BASE`), padrão `/batalha-no-rancho-site/` |
| Stack | Vue 3 + Vite + Vue Router + **vite-ssg** (pré-render por rota), Vitest + Vue Test Utils + jsdom, `markdown-it` |
| Blog | 4 artigos HTML convertidos para Markdown com frontmatter (`titulo`, `resumo`, `pilar`, `data`, `slug`, `leitura`) em `src/content/blog/`. Novo post = novo arquivo |
| SEO | Cada rota vira HTML no build, com title, description, canonical, JSON-LD (LocalBusiness, FAQPage, Article, BreadcrumbList), `sitemap.xml`, `robots.txt`, `404.html` |
| Feriados | `src/data/feriados.js` (2026–2027, data + nome) + lista de dias extras/fechados editável |
| Rastreio | Eventos do plano disparam em `dataLayer`; Pixel e GA4 só carregam com IDs em `VITE_META_PIXEL_ID`/`VITE_GA4_ID` **e** consentimento. Banner com "Recusar" igual a "Aceitar" |
| Imagens | Sem foto falsa. Logo + paleta. Vídeo e depoimentos aparecem só quando `src/data/midia.js` e `depoimentos.js` tiverem itens |
| Visual | Rústico-militar: verde `#3A4A2C`, off-white `#F2F2F0`, preto `#111`; título em slab condensada embutida (`@fontsource`, sem CDN); botão de reserva em **laranja-tinta único**. Logo preta (horizontal) e ícone da máscara em SVG |
| Kit | `src/components/base/` com teste cada; página `/guia-de-componentes` (noindex, fora do sitemap) no lugar do Storybook |
| Dados do negócio | Fonte única `src/data/negocio.js` (preço, o que inclui, horários, idade, lotação, endereço, WhatsApp `5512996367882`, recarga). Troca para o número business = 1 linha |

## Rotas
`/` Home · `/reservar` Landing (sem menu, `?p=casal|turma|familia`) · `/obrigado` · `/preco-e-regras` · `/como-chegar` · `/sobre` · `/blog` · `/blog/:slug` · `/privacidade` · `/guia-de-componentes` (noindex) · 404.

## Pendências que não travam (ficam marcadas no conteúdo)
Número business; tempo de resposta do atendimento; chuva/frio; pagamento; como chegar sem carro; orientação pré-jogo; fotos/vídeo/depoimentos; feriado municipal; domínio. Onde faltar, a página diz "confirmado pelo WhatsApp" em vez de inventar.

## Repositório público: o que sai
Para não expor estratégia: remover do repo `content/planejamento/`, `content/landing/` (copy já migrada para componentes) e os `benchmark.md` dos artigos. Cópias continuam nas pastas locais do projeto. Fica `docs/ux` e `docs/specs`.

## Tarefas (fatias TDD, uma por vez: RED → GREEN → GATE → commit)
Infra
- [x] [IN-01] Scaffold Vue3+Vite+Router+vite-ssg+Vitest, `base` configurável, 404.html — Testes: `npm run test:unit` roda; build gera HTML por rota
- [x] [IN-02] Workflow GitHub Actions de deploy em Pages — Testes: build de CI verde

Lógica pura
- [x] [CF-01] `negocio.js`: preço, inclui, horário, capacidade — Testes: valores oficiais (R$ 90, 2–10 pessoas, 9h–17h, idade 8) e exemplos 2/4/8 = R$ 180/360/720
- [x] [CF-02] `datas.js`: próximos N dias abertos e "próximo jogo" — Testes: só sáb/dom/feriado; hoje quinta → sábado; hoje sábado 16h59 inclui hoje, 17h01 não; respeita dias fechados
- [x] [CF-03] `whatsapp.js`: monta texto e URL `wa.me` com encode — Testes: dia, pessoas, idades, origem (casal/turma/família/sem origem); acentos e `?` codificados
- [x] [CF-04] `useOrigem`: lê `?p=` e persiste na sessão — Testes: valores válidos persistem; ausente usa a sessão
- [x] [CF-05] `tracking.js`: dataLayer + consentimento + carga de Pixel/GA4 — Testes: evento entra no dataLayer; scripts só com ID e consentimento
- [x] [CF-06] Parser de blog (frontmatter + markdown) — Testes: lê metadados, converte tabela, ids de seção, tempo de leitura

Kit base (cada um com teste)
- [x] [CF-07] `BaseButton`, `ReserveButton` (texto único "Reservar pelo WhatsApp", `a`/`button` corretos, alvo ≥ 44px, foco visível) 
- [x] [CF-08] `BaseDetails` (FAQ), `PriceTable`, `ProofBar`, `StickyReserveBar`, `BaseAlert` (`role=status`), `SkipLink`, `ConsentBanner`, `VideoFacade`, `BatalhaCard` (alimentado por `negocio.js`)

Telas
- [x] [CF-09] `ReservaSeletor` (diálogo acessível: dia, pessoas, menores, prévia, "Prefiro só abrir o WhatsApp") — Testes: fluxo completo gera a URL esperada; foco preso no diálogo e devolvido ao fechar; Esc fecha
- [x] [CF-10] Landing `/reservar` com 9 blocos, variações `?p=`, selo "Próximo jogo", blocos opcionais — Testes: H1 por público; preço no topo; um só H1
- [x] [CF-11] `/obrigado` com passos e "Copiar mensagem"
- [x] [CF-12] Home, Preço e regras, Como chegar, Sobre, Privacidade, guia de componentes
- [x] [CF-13] Blog: hub com filtro por pilar, artigo (sumário, CTA meio/fim, relacionados, cartão do Batalha) e os 4 posts migrados — Testes: 4 posts listados; filtro por pilar; CTA presente; nenhum link `#` morto
- [x] [CF-14] SEO: head por rota, JSON-LD, sitemap, robots, canonical sem `?p=`
- [x] [CF-15] Auditoria de acessibilidade e performance (axe + checklist WCAG do plano, peso da landing)

Caminhos infelizes
- [x] [CI-01] Dia fechado/sexta nunca é oferecido; dia passado some
- [x] [CI-02] Pessoas fora de 2–10: "Mais de 10" mostra orientação para dividir em dois jogos; nunca gera mensagem inválida
- [x] [CI-03] "Tem menor" = Sim sem idades: bloqueia "Abrir WhatsApp" e explica o que falta (`aria-live`)
- [x] [CI-04] WhatsApp não abre/desktop: botão "Copiar mensagem" + número em texto
- [x] [CI-05] Clipboard indisponível: seleciona o texto para copiar manualmente
- [x] [CI-06] `?p=` inválido: cai na versão base sem erro
- [x] [CI-07] Consentimento recusado ou ausente: nenhum script de terceiros carrega
- [x] [CI-08] Slug de blog inexistente: página 404 com links úteis
- [x] [CI-09] Feriados vazios: lista só sáb/dom sem quebrar
- [x] [CI-10] Sem vídeo/depoimentos: blocos não renderizam (sem espaço vazio)
- [x] [CI-11] Sem IDs de rastreio: eventos vão ao dataLayer e nada externo carrega

## Critérios de aceite
- Todos os testes verdes; `npm run build` gera HTML pré-renderizado de todas as rotas.
- Landing: ≤ 200 KB de HTML+CSS+JS inicial, 0 erros críticos no axe, sem rolagem horizontal em 320 px.
- Teste dos 60 s do plano: preço, dia de abertura e como reservar visíveis sem rolar.

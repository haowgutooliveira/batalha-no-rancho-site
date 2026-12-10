# Spec: Redesign UI/UX (Claude Design)
Data: 2026-12-10

## Contexto
O Claude Design entregou um redesign do site (pasta `Assets/Redesign UI Batalha no Rancho`, protótipos `.dc.html`).
Objetivo: aplicar o novo visual e as melhorias de UX no site Vue sem quebrar SEO, acessibilidade, tracking nem os testes.
Não commitar até o usuário pedir.

## Decisões (entrevista)
- Escopo: todas as telas (Home, Preço e regras, Como chegar, Blog, Artigo, Sobre, Reservar, seletor de reserva) + header e footer. Privacidade, Obrigado e 404 herdam o tema global.
- Fotos: otimizar para WebP responsivo só as usadas pelo redesign (`scripts/otimizar-midia.py`), com `alt` e orçamento de peso.
- Tipografia: adotar Figtree (800 nos títulos) + Caveat (selos manuscritos), self-host via @fontsource (sem Google Fonts).
- Branch: `feat/redesign-ui`.

## Identidade do redesign (tokens)
- Fundo creme `#F6F1E7`, painel areia `#EDE5D4`, tinta `#1D2418`, verde `#2F3D26`, laranja ação `#E5602B` (hover `#D2501D`), amarelo `#F2C14E`.
- Raio 3px, títulos Figtree 800 com `letter-spacing:-.03em`, selos/legendas em Caveat, polaroids levemente rotacionados, faixa laranja inclinada (marquee).
- Header em pílula areia com navegação, botão escuro "Reservar pelo WhatsApp". Footer escuro arredondado.

## Restrições do repositório (inalteradas)
- Foto proibida (rosto de menor sem máscara, arte com texto) não entra: o redesign usa `iago/02`, `iago/64`, `iago/67` (= origens I-01, I-63, I-66, listadas em PROIBIDAS). Substituídas por fotos permitidas.
- Textos, preço, WhatsApp e tracking continuam vindo de `src/data/negocio.js`.
- Um único H1 por página; botão de reserva no topo/meio/fim; `alt` em toda imagem; movimento respeita `prefers-reduced-motion`.

## Tarefas (fatias)
- [x] [CF-01] Tokens, fontes e CSS global (cores, tipografia, botões, cartões) — Testes: kit.spec (BaseButton, BatalhaCard, etc.) continua verde
- [x] [CF-02] Header em pílula e footer escuro — Testes: Instagram no rodapé com rel=noopener; navegação com `aria-current`
- [x] [CF-03] Fotos novas otimizadas e registradas — Testes: midia.spec (alt, peso, proibidas)
- [x] [CF-04] Home: hero em colagem com polaroids e "Próximo jogo", faixa marquee, jogos em cartões altos, preço em painel, grade do campo, blog escuro, Como chegar amarelo — Testes: views-midia (hero `topo-time` eager/high, 3 links `reservar?p=`)
- [x] [CF-05] Preço e regras, Como chegar, Sobre — Testes: Maps/Waze, 8 anos, galeria com zoom, foto `chegar`/`equipamento`
- [x] [CF-06] Blog e Artigo — Testes: 4 cards com capa, filtro por pilar, sumário, 2 `.bcard`
- [x] [CF-07] Reservar (landing) e seletor — Testes: versões ?p=, `data-bloco`, `proximo-jogo`, sem `<nav>`
- [x] [CI-01] Acessibilidade — Testes: toda imagem com `alt`, foco visível, contraste do laranja com texto branco, reduced-motion
- [x] [CI-02] Build SSG e Storybook/guia de componentes sem erro

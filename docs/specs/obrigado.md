# Spec: página /obrigado (feat)
Data: 2026-12-20
Branch prevista: `feat/obrigado`
Auditoria: /auditoria-UX (Norman, NN/G, WCAG 2.2)

## Contexto
O lead preenche o seletor, o lead é gravado no Supabase e o WhatsApp do Iago abre já com a
mensagem pronta (aba nova); o site vai para /obrigado. Hoje a página narra o que o lead acabou
de ver ("falta só enviar", passos, copiar mensagem) e dá tarefa. Se ele não enviar, a equipe
faz o follow-up pelo WhatsApp do cliente (contato já está no Supabase). A venda acontece no
WhatsApp; a /obrigado só reforça a decisão.

## Decisões de design (entrevista de 2026-12-20)
- **Sem tarefa para o cliente:** saem "Copiar mensagem", a mensagem, o textarea manual e os passos. Sem "Já enviei", sem botão de reabrir.
- **Reforço emocional:** título de confirmação ("Reserva pedida" no tom da marca), tom de expectativa e pertencimento.
- **Mídia:** loop mudo do campo no topo (respeita prefers-reduced-motion), vídeo POV "Veja de dentro do jogo" (preload=none) e faixa de 4 a 6 fotos reais de gente jogando.
- **Prova social:** "★ 4,8 no Google (315 avaliações do Aventura no Rancho)"; bloco de depoimentos liga a `src/data/depoimentos.js` e some enquanto a lista estiver vazia. Nada de depoimento inventado.
- **Conteúdo útil:** o que acontece depois (resposta em horário comercial, sem sinal); prepare-se (sapato fechado, chegada); FAQ curto (chuva/remarcação, idade mínima, o que está incluso); compartilhar com o grupo (link discreto, opcional).
- **Endereço e mapa:** exatamente o ponto pinado em "Como chegar": usar só `negocio.mapas.google` / `.waze` / `.embed` e `negocio.endereco`; nunca geocodificar o texto do endereço nem criar link novo.
- **Sem valores em R$** (regra do projeto). `noindex` e sem menu/barra fixa continuam.
- **Rastreio:** evento `obrigado_visto` (sem dados pessoais).
- **Fora de escopo:** cores/tipografia novas, mudar o seletor, alterar o lead no Supabase.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Título e texto de confirmação sem narrar o envio — Testes: h1 de confirmação; sem "Copiar mensagem", sem textarea, sem lista de passos "Envie a mensagem"
- [x] [CF-02] Mídia: loop no topo, vídeo POV com preload=none, 4 a 6 fotos com alt — Testes: elementos presentes, fotos com alt não vazio
- [x] [CF-03] Prova social: nota Google; depoimentos aparecem se houver dados — Testes: nota visível; com mock de depoimentos renderiza figure/blockquote
- [x] [CF-04] O que acontece depois + prepare-se (sapato fechado) — Testes: textos presentes, sem R$
- [x] [CF-05] Mapa/rota com o pino oficial — Testes: hrefs iguais a negocio.mapas.google e .waze; nenhum link com texto do endereço
- [x] [CF-06] FAQ curto com BaseDetails — Testes: 3 perguntas, teclado via <details>
- [x] [CF-07] Compartilhar com o grupo (wa.me com texto sem dados do lead) — Testes: href wa.me/?text=, sem nome/telefone
- [x] [CF-08] Evento `obrigado_visto` — Testes: dataLayer recebe o evento
- [x] [CI-01] Acesso direto sem sessionStorage (ou storage bloqueado) renderiza igual — Testes: sem erro, mesma página
- [x] [CI-02] Sem valor em R$ nem marcadores internos — Testes: regex
- [x] [CI-03] Movimento reduzido: loop vira imagem estática — Testes: sem <video autoplay>
- [x] [CI-04] Acessibilidade: um h1, hierarquia h2, axe sem violações — Testes: axe-core

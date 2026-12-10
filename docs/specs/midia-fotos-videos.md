# Spec: Fotos e vídeos no site, blog e landing
Data: 2026-12-10

## Contexto
O site está "blocado e puro texto": nenhuma tela mostra o jogo. O visitante lê "mata de araucárias" e "5 contra 5", mas não vê. Objetivo: usar fotos e vídeos reais para (1) mostrar o que ele vai viver, (2) quebrar blocos de texto, (3) guiar até "Reservar pelo WhatsApp".

**Prioridade das fontes (decisão do usuário):**
1. `Fotos enviadas pelo Iago/` (marcadas **I-nn**, nº da ordem alfabética do arquivo)
2. `Fotos instagram/` só como apoio onde o Iago não cobre (marcadas **IG-nn**)

O Iago cobre bem: mata, campo, barricadas, crianças equipadas, grupos de longe, 1 vídeo longo (POV 2:14) e 2 curtos. Não cobre: casais, times com bandeiras de perto, grupo grande de perto. Essas lacunas vêm do Instagram.

## Decisões (entrevista)
- Vídeos hospedados no repositório (MP4 comprimido, `public/media/`), sem autoplay com som. Clipe curto mudo em loop só no topo da landing.
- Pode usar todas as fotos; **não usar** closes de rosto de menores sem máscara (I-01, I-63, I-66) nem imagens com texto do Instagram (IG-53, IG-68).
- Cachorro golden (IG-26) como mascote na página Sobre, sem afirmar nada sobre aceitar pets.
- Sem commit até o usuário pedir.

## Onde cada mídia entra
| Tela | Bloco | Mídia | Por quê (UX) |
|---|---|---|---|
| Home | Topo | I-43 (time na mata, 4:3) com overlay verde | Mostra o jogo antes do texto |
| Home | "Escolha o seu jogo" | Casal IG-59, Turma IG-48, Família I-04 | Reconhecimento: a pessoa se vê no cartão |
| Home | Preço e incluso | I-60 (três jogadores equipados) | Mostra o que está incluso |
| Home | Faixa "a mata" | I-46 / I-49 / I-51 | Cenário e barricadas |
| Home | Cartões do blog | capa por artigo (abaixo) | Hierarquia visual |
| Landing `/reservar` | Topo | I-43 + clipe mudo em loop (vídeo curto I-2); sem movimento se `prefers-reduced-motion` | Foco na conversão |
| Landing | Variante casal/turma/família | IG-59 / IG-48 / I-04 | Congruência com o anúncio |
| Landing | "Do portão ao fim do jogo" | 1 foto por passo: chegada I-42 (placa), equipamento I-60, times IG-71, batalha I-03 | Passo a passo visual |
| Landing | Vídeo | POV I-3 (2:14), clique para tocar, legenda "Veja de dentro do jogo" | Prova do que é o jogo |
| Landing | Sem surpresa na conta | I-02 | Quebra a tabela |
| Preço e regras | Topo | I-60 | Equipamento incluso |
| Como chegar | Topo | I-30 (pôr do sol) | Clima do lugar |
| Sobre | Topo + galeria (8 fotos, ampliar em `<dialog>`) | I-42, I-46, I-49, I-51, I-62, I-04, IG-71, IG-26 (mascote) | Prova social visual |
| Blog (lista e cartões) | Capa | roteiro I-38, aventura I-41, horto I-47, passeios I-57 | Cartões com imagem |
| Artigo | Capa 16:9 + cartão CTA lateral | mesma capa do cartão | Continuidade |
| Obrigado | Sem foto nova | — | Tela de transição, mantém leve |

## Regras técnicas
- Pipeline único gera WebP em 480/960/1600 px a partir das originais, copia para `public/img/`, e escreve o manifesto `src/data/fotos.js` (id, origem, alt, largura, altura). Originais não vão para o repositório.
- `BasePhoto`: `<picture>`/`srcset`, `width`/`height` obrigatórios (sem salto de layout), `alt` obrigatório, `loading="lazy"` (exceto o topo, `eager` + `fetchpriority="high"`).
- `BaseVideo`: poster, `preload="none"`, controles nativos, legenda; variante "loop mudo" só no topo da landing e desligada com movimento reduzido.
- Orçamento: foto do topo ≤ 150 KB no mobile; todas as fotos ≤ 400 KB; vídeos ≤ 10 MB no total.
- Contraste do texto sobre foto ≥ 4,5:1 (overlay). axe limpo em 375 px, sem rolagem horizontal.

## Tarefas (fatiadas em TDD)
- [ ] [CF-01] Pipeline e manifesto — Testes: todo item do manifesto tem `alt` não vazio, arquivos existem nos 3 tamanhos, dimensões batem, nenhuma origem na lista proibida (I-01, I-63, I-66, IG-53, IG-68)
- [ ] [CF-02] `BasePhoto` — Testes: gera srcset, tem width/height, alt renderizado, eager no topo e lazy nos demais
- [ ] [CF-03] `BaseVideo` — Testes: sem autoplay com som, `preload="none"`, poster, loop mudo só quando pedido, sem loop com `prefers-reduced-motion`
- [ ] [CF-04] Home (topo, cartões de jogo, preço, faixa mata) — Testes: imagens presentes com alt, link dos cartões preservado
- [ ] [CF-05] Landing (topo por variante, passos com foto, vídeo, preço) — Testes: variante casal/turma/família troca a foto; botão de reserva continua no topo; vídeo aparece
- [ ] [CF-06] Sobre (galeria com ampliar), Como chegar, Preço e regras — Testes: galeria abre e fecha com Esc e devolve o foco
- [ ] [CF-07] Blog (capas nos cartões e no artigo) — Testes: todo post tem capa válida; cartão mantém link e leitura
- [ ] [CI-01] Foto sem `alt` quebra o build/teste
- [ ] [CI-02] Arquivo de imagem ausente: componente não renderiza imagem quebrada (cai em bloco verde sem imagem)
- [ ] [CI-03] Movimento reduzido: sem autoplay nem loop
- [ ] [CI-04] Orçamento de peso estourado falha o teste
- [ ] [CI-05] axe sem violações e sem rolagem horizontal em 375 px nas 6 telas principais

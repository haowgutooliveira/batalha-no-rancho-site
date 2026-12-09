# Plano de UX/UI: site, blog e landing de reserva do Batalha no Rancho

> Versão 1 · 09/12/2026 · Fase 1 da auditoria (plano para aprovação). **Nenhuma linha de código foi escrita.**
> Base: copy da landing e os 4 artigos de blog, hoje em `src/content/blog/`, além do plano de conteúdos e do material de mercado da operação.
> Método: Don Norman (cognitivo) → NN/G (10 heurísticas) → WCAG 2.2 AA. Como ainda não existe interface, a auditoria avalia **a copy e os artigos como especificação de interface** e define o que o design precisa resolver antes do código.

---

## 1. Objetivo e métrica-mãe

**Objetivo do site:** lotar a agenda de sábados, domingos e feriados (9h–17h, até 8 jogos por dia, 2 a 10 pessoas por jogo) com reservas confirmadas.

**Ação de conversão única:** abrir o WhatsApp do Batalha com uma mensagem já preenchida (data, quantidade de pessoas, idades).

| Métrica | Definição | Onde medir |
|---|---|---|
| **Reserva iniciada** (macro) | Clique em qualquer botão "Reservar pelo WhatsApp" | Evento `reserva_iniciada` (Pixel + GA4) |
| **Reserva confirmada** (verdade) | Horário confirmado pelo Iago na planilha de agenda | Planilha (campo "como nos encontrou") |
| Taxa de conversão da landing | reservas iniciadas ÷ sessões | GA4 |
| Taxa de blog → reserva | cliques em CTA do blog ÷ sessões do blog | GA4 |
| Falta (no-show) | confirmados que não compareceram | Planilha |

A métrica que vale dinheiro é a **reserva confirmada**, não o clique. O site só enxerga o clique; a planilha fecha o ciclo.

---

## 2. Quem usa e o que quer fazer

| Perfil | Peso (dossiê) | Contexto | Tarefa principal | Medo que o site precisa desarmar |
|---|---|---|---|---|
| **Casal** | 53% | Viajando, 2 a 4 pessoas, procura "o que fazer" além do Capivari | Saber se cabe no roteiro e quanto custa | "Vai ser caro, perigoso ou infantil?" |
| **Família** | 30% | Com crianças (a partir de 8 anos), pai/mãe decide | Saber idade mínima, segurança e preço total | "Machuca meu filho? Tem conta surpresa?" |
| **Turma de amigos** | 11% | 4 a 10 pessoas, quer organizar | Saber lotação, valor por pessoa, como fechar o grupo | "E se a gente for em 7?" |

**Contexto de uso comum:** celular, de pé ou no carro, 4G irregular na serra, 77% chega de carro, 69% é primeira visita. Decisão rápida, muitas vezes na quinta ou sexta à noite.

**Consciência do avatar (dossiê):** não procura "paintball". Procura "o que fazer em Campos do Jordão". Por isso **o blog é a porta de entrada** e a landing é a porta de saída.

---

## 3. Arquitetura de informação

### 3.1 Mapa do site

```
/                         Home (porta institucional + descoberta)
├── /reservar             LANDING DE ANÚNCIO (sem menu, um objetivo)
│   └── /obrigado         Pós-clique (ver seção 6.5)
├── /preco-e-regras       Tudo que o cliente pergunta antes de reservar (preço, idade, o que inclui, chuva, como chegar)
├── /como-chegar          Endereço, mapa, estacionamento, sem carro
├── /blog                 Hub com 8 pilares
│   ├── /blog/[pilar]     Página de pilar (lista + resumo)
│   └── /blog/[slug]      Artigo
├── /sobre                Rancho, equipe (ecoturismo desde 1999), segurança
└── /privacidade          LGPD, cookies
```

**Regra de ouro:** só `/reservar` e `/obrigado` ficam sem navegação. As demais páginas têm navegação enxuta e **o botão de reserva sempre visível**.

### 3.2 Navegação principal (máx. 5 itens + botão)

`Como funciona` · `Preço e regras` · `Como chegar` · `Blog` · `Sobre` · **[Reservar pelo WhatsApp]**

- Ordem fixa em todas as páginas (WCAG 3.2.3).
- No celular: barra superior só com logo + botão de reserva; menu em "hambúrguer" com rótulo textual "Menu" (ícone sem rótulo é anti-padrão).
- Botão fixo no rodapé do celular (copy seção 11) em todas as páginas, **menos** no campo de formulário ou em foco (WCAG 2.4.11).

### 3.3 Taxonomia do blog (8 pilares do plano de temas)

| Pilar | Papel no funil | Exemplo de artigo já pronto |
|---|---|---|
| 1. Campos do Jordão além da paisagem | Descoberta (topo) | Roteiro Campos do Jordão; Passeios em Campos do Jordão |
| 2. Preço e transparência | Decisão (fundo) | (a produzir: "Quanto custa paintball em Campos do Jordão") |
| 3. Família e gerações | Decisão | — |
| 4. Casais | Decisão | — |
| 5. Amigos, aniversários e grupos | Decisão | — |
| 6. Medo, dor, segurança e mitos | Objeção | (a produzir: "Paintball dói?") |
| 7. O Rancho, as araucárias e a história | Confiança | O que fazer no Horto Florestal |
| 8. Calendário e temporada | Urgência real | Feriados e inverno de 2027 |

Os **4 artigos existentes** cobrem os pilares 1 e 7 e a transição para aventura. **Prioridade de produção seguinte:** pilares 2 e 6 (decisão e objeção), que convertem mais do que descoberta.

### 3.4 Glossário único (modelo conceitual e consistência)

O mesmo conceito tem o mesmo nome em todo o site. Termos hoje usados de forma variada na copy e nos artigos:

| Conceito | Termo oficial | Evitar |
|---|---|---|
| O equipamento que dispara | **marcador** (na 1ª menção: "marcador, a arma de paintball") | arma, pistola, rifle |
| Uma partida | **jogo** (cerca de 30 min) | batalha (só como nome da marca e título criativo), rodada, missão (missão = o objetivo do jogo) |
| As bolinhas de tinta | **bolinhas** | munição, tinta |
| Pedir um horário | **reservar** | agendar, marcar, comprar |
| Quem joga | **jogador** / **vocês** | cliente, usuário |
| O lugar | **Batalha no Rancho** (o campo) · **Rancho** (a fazenda) | complexo, parque (para não confundir com o Horto Florestal, que é outro lugar) |

---

## 4. Jornadas e fluxos de conversão

### 4.1 Fluxo A, tráfego pago (quinta a sábado à noite): *anúncio → /reservar → WhatsApp*

```
Anúncio (casal | turma | família) ──?p=…──► /reservar (H1 e botão trocam pelo público)
   └─► [Reservar pelo WhatsApp] ─► seletor de data/pessoas (opcional, 1 toque) ─► WhatsApp com texto pronto
```

Princípios: **um objetivo, sem menu, sem links para fora**. A página responde em ordem às 6 perguntas do avatar: *Que lugar é esse? É caro? Machuca? Funciona para mim? Como reservo? Posso confiar?*

### 4.2 Fluxo B, orgânico/Google (blog): *busca → artigo → CTA contextual → /reservar ou WhatsApp*

```
Google "roteiro Campos do Jordão" ─► Artigo ─► (1) caixa "Neste dia, tem aventura" no meio
                                           ├─► (2) CTA no fim do artigo
                                           └─► (3) barra fixa no celular
                          └─► /reservar?utm_source=blog&utm_content=[slug]
```

O artigo **nunca** tenta vender na 1ª tela: entrega o que a busca pediu. A venda aparece depois do primeiro terço, como "ideia para o seu dia", não como interrupção.

### 4.3 Fluxo C, retorno e indicação: *Instagram/bio → Home → /reservar*

Bio com link único para `/reservar?utm_source=instagram`. Home serve quem chega pelo nome da marca.

### 4.4 Mensagem de WhatsApp montada pelo site (decisão-chave de UX)

Sem agenda ao vivo, o maior atrito é a **ida e volta** ("quais horários?" → "para quantos?" → "tem criança?"). O site elimina isso com um **seletor mínimo opcional**, aberto ao tocar em "Reservar pelo WhatsApp":

| Campo | Controle | Restrição (prevenção de erro) |
|---|---|---|
| Dia | Lista dos **próximos 6 sábados, domingos e feriados** (não um calendário livre) | Impossível escolher dia fechado |
| Pessoas | Botões `2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10` + "Mais de 10" | Mínimo 2, máximo 10 por jogo |
| Tem menor de 14? | Sim/Não → se "Sim", campo "idades" | Mensagem já leva as idades |
| **[Abrir WhatsApp]** | Gera `wa.me/5512996367882?text=…` com os dados | — |

- **Pular** é sempre possível: link "Prefiro só abrir o WhatsApp".
- O texto final mostra uma **prévia** antes de abrir ("Sua mensagem: …"), para o usuário saber o que vai enviar.
- Sem armazenar nada em servidor (nenhum dado pessoal coletado pelo site; só a mensagem passa ao WhatsApp).
- Mostrar, perto do botão: **"Horário confirmado pelo WhatsApp. Sem sinal."**

---

## 5. Especificação das telas (wireframes em texto)

### 5.1 Landing `/reservar` (mobile-first, 360 px)

| # | Bloco | Conteúdo | Regra de UX |
|---|---|---|---|
| 0 | Barra superior | Logo (não clicável para fora) + selo "Aberto sáb, dom e feriados · 9h–17h" | Sem menu. Mostra o **próximo dia aberto** calculado (ex.: "Próximo jogo: sáb, 12/12"), pois quem acessa na quinta precisa saber que é no fim de semana |
| 1 | Topo | Etiqueta, **H1**, subtítulo, botão **Reservar pelo WhatsApp**, linha de apoio, faixa de prova (4 itens) | Tudo isso cabe na 1ª tela do celular. O preço (R$ 90, tudo incluso) aparece **aqui**, não só no meio |
| 2 | Vídeo | 30–45 s vertical, legenda, poster leve | **Sem autoplay com som.** Poster + play. Legendas embutidas. Não carregar o player antes do toque (facade) |
| 3 | Como funciona | 4 passos numerados + "Quando e quantos" | Lista ordenada, não carrossel |
| 4 | Preço e o que inclui | Tabela de 1 coluna: R$ 90 · o que inclui · duração · sem taxas · recarga R$ 30 opcional · exemplos 2/4/8 pessoas | Preço e recarga na **mesma tela**. Sem pacote nem desconto, dito claramente |
| 5 | Por que o Batalha | 3 diferenciais (mata de araucárias, equipe desde 1999, sem fila de parque) | Máx. 3 |
| 6 | Segurança | Equipamento incluso, orientação antes do jogo, idade mínima 8 anos, pressão ajustada para menores | Liga com a objeção "dói?" |
| 7 | Avaliações | Depoimentos reais com nome e autorização | Sem depoimento fabricado; se não houver, bloco não aparece |
| 8 | FAQ | 8 perguntas, `<details>` nativo | Abre uma por vez opcional, todas acessíveis por teclado |
| 9 | Chamada final | Título + botão + linha de apoio | Repete o CTA e o seletor |
| — | Rodapé mínimo | Endereço, CNPJ (quando houver), privacidade | Sem navegação para fora |
| Fixo | Botão no celular | "Reservar pelo WhatsApp" | Some ao abrir o seletor; não cobre campos em foco |

**Variações por público (`?p=`):** trocam **só** H1, subtítulo, texto do botão e a imagem do bloco 1. Sem parâmetro, vale a versão base. O parâmetro é persistido na sessão para o evento de reserva saber de onde veio (`origem=casal|turma|familia`).

### 5.2 Home `/`

Objetivo: orientar quem chega sem anúncio (marca, Instagram, indicação). Estrutura = versão curta da landing + 3 portas:

1. Topo com a mesma promessa e o botão de reserva.
2. "Escolha o seu jogo": três cartões **Casal · Turma · Família** (cada um leva à `/reservar` correspondente).
3. Faixa "O que está incluso / quanto custa".
4. Blog em destaque (3 artigos mais úteis para decisão).
5. Como chegar (mapa estático + botão de rotas).
6. Perguntas rápidas e CTA final.

### 5.3 Hub do blog `/blog`

- Título e uma frase de promessa ("Para quem quer ir além do Capivari").
- **Filtro por pilar** em chips com rótulo textual (8 pilares), mais busca simples por texto.
- Lista em cartões: título, resumo de 1 linha, tempo de leitura, pilar.
- Destaque fixo no topo: "Planejando a viagem?" → roteiro; "Já decidiu?" → `/reservar`.
- Sem paginação infinita; paginação numerada.

### 5.4 Artigo

Estrutura que os 4 artigos já têm (H1, H2/H3, FAQ, tabela, marcadores de mídia) ganha **molduras de leitura e conversão**:

| Elemento | Especificação |
|---|---|
| Cabeçalho | H1, data de atualização, tempo de leitura, autor/equipe, resumo em 3 linhas ("em resumo") para leitores com pressa e para citação por LLMs |
| Sumário | Colapsado no celular, **fixo na lateral** no desktop. Marca a seção atual |
| Corpo | Largura de 65–75 caracteres por linha, fonte ≥ 18 px, tabelas com rolagem controlada no celular |
| Vídeos | Facade (miniatura + play), `title` descritivo, legenda de contexto |
| **CTA 1 (meio)** | Caixa "Neste dia, tem aventura: paintball no Batalha. R$ 90 por pessoa, tudo incluso." + botão. Aparece depois de ~35% do texto |
| **CTA 2 (fim)** | Cartão final com preço, horário, idade mínima e botão |
| Relacionados | 3 artigos do mesmo pilar + 1 de decisão |
| Barra fixa (celular) | Mesma regra da landing |
| **Cartão do Batalha** | Componente único (preço, o que inclui, horário, idade). Os 4 artigos hoje repetem esse trecho em texto corrido; passa a ser um componente alimentado por uma única fonte de dados |

**Sem popup, sem exit-intent, sem interstitial** em celular (prejudica Google e frustra).

### 5.5 `/preco-e-regras`

Página de **referência rápida**, a mais consultada antes de reservar. Tabela única: preço, o que inclui, recarga, duração, idade mínima, lotação, horários, chuva/frio (**pendente**), pagamento (**pendente**), documento/menor (**pendente**). Cada linha tem âncora para linkar do WhatsApp do atendimento ("a resposta está em /preco-e-regras#idade").

### 5.6 `/como-chegar`

Endereço (Av. Pedro Paulo, 7997, no caminho do Horto Florestal), botões "Abrir no Google Maps" e "Abrir no Waze" (links diretos), foto da entrada/placa, estacionamento sem cobrança, **como chegar sem carro** (pendente), tempo a partir do Capivari/centro (pendente). 77% vem de carro: a placa e a foto da entrada reduzem a chance de errar o acesso.

### 5.7 `/obrigado` (após o clique)

O clique abre o WhatsApp, mas o usuário volta ao navegador sem saber se "deu certo". A página resolve o **Gulf of Evaluation**:

- "Mensagem pronta no WhatsApp. **Falta só enviar.**"
- 3 passos: Envie → Iago confirma o horário → Chegue 15 min antes (a confirmar).
- Se nada abrir: botão "Copiar mensagem" e número em texto.
- Vender o dia completo (tirolesa, cavalos, almoço) como sugestão secundária, sem competir com o passo principal.

Eventos de confirmação disparam aqui. Se o WhatsApp abrir em app e a página não for exibida, o evento `reserva_iniciada` já foi enviado no clique.

---

## 6. Sistema de componentes (lista para o design)

| Componente | Variações / estados | Observação de UX |
|---|---|---|
| **Botão de reserva** | primário (cor de ação única), secundário (contorno), fixo-mobile; estados: padrão, foco, pressionado, carregando, desabilitado | **Mesmo texto em todo o site**: "Reservar pelo WhatsApp". Variações por público só na landing (`?p=`). Alvo ≥ 44 × 44 px |
| Seletor de reserva | dia · pessoas · menores · prévia | Seção 4.4 |
| Cartão do Batalha | preço, inclui, horário, idade | Fonte única de dados |
| Tabela de preço | 1 coluna no celular | Sem rolagem horizontal |
| Faixa de prova | 4 itens | Só dados verificáveis |
| Acordeão de FAQ | `<details>/<summary>` | Nativo, acessível |
| Facade de vídeo | miniatura + play | Carrega o player só no toque |
| Depoimento | texto, nome, origem (Google/TripAdvisor/Instagram), data | Só com autorização |
| Aviso de status | sucesso, erro, info | `role="status"` / `aria-live` |
| Chip de pilar | selecionado/não | Rótulo textual |
| Sumário do artigo | colapsado, fixo, ativo | — |
| Banner de cookies | só ao medir | Recusar tão visível quanto aceitar (LGPD) |

---

## 7. Microcopy e conteúdo: decisões que o design precisa respeitar

1. **Botão:** trocar "Reservar meu horário" por **"Reservar pelo WhatsApp"**. A copy atual promete "meu horário", mas o clique leva a uma conversa, não a uma escolha de horário (promessa quebrada = desconfiança). O nome do canal no botão também é um signifier do que vai acontecer.
2. **"Aberto sáb, dom e feriados"** no topo de toda página de conversão. Quem clica na quinta à noite precisa saber que o jogo é no fim de semana.
3. **Preço no topo:** "R$ 90 por pessoa · tudo incluso para jogar" já na primeira tela.
4. **Frase de segurança padronizada** (usar igual em todos os canais): "A idade mínima é de 8 anos e, para os menores, a pressão do marcador é ajustada."
5. **Urgência só real:** sem contador. Se a agenda for controlada em tempo real no futuro, mostrar "restam N horários no sábado".
6. **Erros e vazios:** se o WhatsApp não abrir, oferecer copiar a mensagem e mostrar o número. Se o dia escolhido estiver fechado (feriado esquecido), a mensagem informa a regra, não "erro".
7. **Tom de voz:** a linguagem do cliente (dossiê), sem tom de guru nem sensacionalismo.

---

## 8. Rastreio, SEO técnico e performance (especificação, não implementação)

### 8.1 Eventos

| Evento | Quando | Parâmetros |
|---|---|---|
| `page_view` | carregamento | `pagina`, `origem` (`?p=`), UTM |
| `video_play` | toque no play | `percentual` |
| `faq_open` | abrir pergunta | `pergunta` |
| `reserva_iniciada` | clique em "Reservar pelo WhatsApp" | `origem`, `local_do_botao` (topo/fixo/final/blog), `slug` |
| `seletor_concluido` | gerar mensagem | `pessoas`, `tem_menor`, `dia` |
| `ctas_blog` | clique de CTA em artigo | `slug`, `posicao` (meio/fim/fixo) |

Pixel da Meta + API de Conversões e GA4. **UTM padronizado.** Consentimento antes de disparar (ver 9.5).

### 8.2 SEO e GEO

- Um `<h1>` por página; H2/H3 como já nos artigos; metas já escritas e dentro do limite.
- Dados estruturados: `LocalBusiness`/`SportsActivityLocation` (endereço, horário, preço), `FAQPage` (FAQ da landing e dos artigos), `Article` e `BreadcrumbList` no blog.
- `canonical` em `/reservar` sem o `?p=` (as variações não são páginas indexáveis separadas).
- Sitemap, `robots.txt` e páginas de pilar com texto próprio (não só lista de links).
- Resumo de 3 linhas no topo e FAQ em linguagem direta favorecem citação por LLMs.

### 8.3 Metas de performance (Core Web Vitals, 4G)

| Métrica | Meta |
|---|---|
| LCP | ≤ 2,5 s no celular com 4G |
| INP | ≤ 200 ms |
| CLS | ≤ 0,1 (reservar altura de imagem/vídeo/botão fixo) |
| Peso inicial da landing | ≤ 200 KB de HTML+CSS+JS, imagem do topo ≤ 100 KB (AVIF/WebP) |
| Fontes | sistema ou 1 família com `font-display: swap` |

---

## 9. Auditoria em três camadas (sobre a copy e os artigos como especificação)

> Severidades: CRÍTICO impede a tarefa principal · ALTO exclui ou frustra · MÉDIO degrada · BAIXO refina.

### 9.1 Score previsto

- **Don Norman (cognitivo):** *Problemático*, resolvível no design. A copy é forte, mas o canal de reserva ainda tem atrito (sem horário visível, sem confirmação de recebimento).
- **NN/G:** 6 de 10 heurísticas com risco já na especificação atual (H1, H2, H3, H4, H5, H9).
- **WCAG 2.2:** 5 critérios de nível A e 8 de nível AA a **garantir no desenho** (lista na seção 9.4).

### 9.2 Camada 1: Don Norman

**CRÍTICO. Feedback/Gulf of Evaluation: o clique no WhatsApp não tem retorno.**
**Onde:** botão principal → app WhatsApp. **Problema:** o usuário sai do site e não sabe se a mensagem foi enviada nem o que acontece depois. **Impacto:** abandona na tela do WhatsApp (mensagem pronta e não enviada). **Melhoria:** prévia da mensagem antes de abrir, `/obrigado` com "falta só enviar", botão "Copiar mensagem" e número em texto.

**CRÍTICO. Modelo conceitual: a página promete "meu horário", o sistema entrega uma conversa.**
**Onde:** botão "Reservar meu horário" (copy, seção 2). **Problema:** o usuário imagina escolher um horário; encontra um WhatsApp aberto, com perguntas. **Melhoria:** botão "Reservar pelo WhatsApp" + linha "Horário confirmado pelo WhatsApp. Sem sinal."

**ALTO. Constraints: o usuário pode pedir dia/quantidade inválidos.**
**Onde:** mensagem pré-preenchida com `[número]` e texto livre. **Problema:** a pessoa pode pedir sexta-feira ou 14 pessoas; só descobre no atendimento. **Melhoria:** seletor com apenas dias abertos e 2 a 10 pessoas; "Mais de 10" abre orientação (dividir em dois jogos).

**ALTO. Discoverability: preço aparece como detalhe, não como promessa.**
**Onde:** bloco 4 da landing (meio da página). **Problema:** o avatar tem como dor nº 1 o preço; a decisão acontece no topo. **Melhoria:** R$ 90 e "tudo incluso" no H1/subtítulo/faixa de prova e na barra fixa.

**ALTO. Mapeamento e estado do sistema: o dia aberto não é visível.**
**Onde:** topo da landing e do blog. **Problema:** o tráfego chega de quinta a sábado à noite, mas o jogo só ocorre em sáb, dom e feriados; sem aviso, o usuário pensa que é "hoje". **Melhoria:** selo "Próximo jogo: [data]" calculado.

**MÉDIO. Signifiers: o parâmetro `?p=` troca o H1 sem o usuário perceber.**
**Onde:** variações casal/turma/família. **Problema:** quem compartilha o link vê outra versão; quem volta sem o parâmetro vê a base e acha que mudou. **Melhoria:** persistir `?p=` na sessão e manter o resto da página idêntico.

**MÉDIO. Terminologia inconsistente** (arma/marcador, batalha/jogo/missão). **Melhoria:** glossário da seção 3.4 aplicado a copy e artigos.

**BAIXO. Slips:** botão de reserva fixo próximo a botões do navegador. **Melhoria:** altura mínima 48 px e margem inferior segura.

### 9.3 Camada 2: heurísticas NN/G

| # | Heurística | Achado | Melhoria |
|---|---|---|---|
| H1 | Visibilidade do status | Sem confirmação do clique; sem estado "carregando" ao abrir WhatsApp | Estado "Abrindo o WhatsApp…" e `/obrigado` |
| H2 | Correspondência com o mundo real | "Batalha", "missão", "marcador" são do paintball; turista usa "arma", "jogo" | Glossário; na 1ª menção explicar |
| H3 | Controle e liberdade | Seletor sem "voltar" e sem "pular" | "Prefiro só abrir o WhatsApp" e "Editar" na prévia |
| H4 | Consistência | CTA com 3 textos diferentes (copy, artigos, fixo) | Um texto de botão para todo o site |
| H5 | Prevenção de erros | Dia, quantidade e idade livres | Seletor com restrições |
| H6 | Reconhecimento | Preço/regras só dentro de FAQ longo | Tabela de `/preco-e-regras` e cartão do Batalha repetido |
| H7 | Flexibilidade | Quem é recorrente quer ir direto | Link "Falar direto no WhatsApp" sempre visível |
| H8 | Minimalismo | Landing com 9 blocos e FAQ longo | Blocos 5–7 enxutos; FAQ com 8 perguntas ordenadas por decisão |
| H9 | Recuperação de erros | WhatsApp não abre (sem app, desktop) | `wa.me` com fallback: copiar mensagem + número + QR no desktop |
| H10 | Ajuda | Dúvidas só no FAQ | `/preco-e-regras` + link "Ainda tem dúvida?" para o WhatsApp |

### 9.4 Camada 3: WCAG 2.2 (critérios para garantir no design e no código)

**Nível A**
- **1.1.1** `alt` descritivo nas fotos; `alt=""` em decorativas.
- **1.3.1** Estrutura semântica: um H1, hierarquia correta, listas reais, tabelas com `<th>`.
- **1.4.1** Não depender só de cor (links com sublinhado; estado do seletor com texto/ícone).
- **2.1.1 / 2.1.2** Todo o fluxo (incluindo o seletor) por teclado, sem armadilha.
- **4.1.2** Botões são `<button>`/`<a>`, nunca `<div>`; acordeão nativo.

**Nível AA**
- **1.4.3 / 1.4.11** Contraste: texto 4,5:1; botões e bordas de campos 3:1. **Atenção:** texto sobre foto da mata precisa de camada escura (scrim) ou caixa sólida.
- **1.4.4 / 1.4.10** Zoom 200% e reflow em 320 px sem rolagem horizontal (tabelas incluídas).
- **1.4.12** Espaçamento de texto ajustável sem quebrar.
- **2.4.7 / 2.4.11** Foco visível; **barra fixa não pode cobrir o campo em foco**.
- **2.5.8** Alvo mínimo 24 px (adotar 44 px).
- **3.2.3** Navegação na mesma ordem em todas as páginas.
- **4.1.3** Mensagens de status (prévia gerada, mensagem copiada) com `aria-live`.
- **2.4.1** Link "Pular para o conteúdo".
- Vídeo: legendas, sem autoplay com som, controles por teclado.

### 9.5 Privacidade e confiança

- Aviso de cookies só se houver Pixel/GA4. Recusar tão fácil quanto aceitar.
- Nenhum dado pessoal é salvo no site; o seletor só monta o texto do WhatsApp.
- Imagens de pessoas somente com autorização por escrito.
- Mostrar CNPJ e endereço no rodapé quando o negócio informar.

---

## 10. Decisões pendentes (não travam o plano, travam o conteúdo final)

| # | Decisão | Quem | Impacto no design |
|---|---|---|---|
| 1 | Número business do WhatsApp (hoje o link usa o número informado pela operação) | Iago | Trocar um único valor de configuração |
| 2 | Tempo de resposta do atendimento | Iago | Texto do `/obrigado` ("respondemos em até X min") |
| 3 | Lista de **feriados** do ano (para o seletor) | Marketing | Dados do seletor |
| 4 | Política de chuva/frio e remarcação | Iago | `/preco-e-regras` e FAQ |
| 5 | Formas de pagamento no local | Iago | Bloco de preço |
| 6 | Como chegar sem carro e tempos do Capivari/centro | Iago | `/como-chegar` |
| 7 | Quem conduz a orientação, o que explica | Iago | Bloco "Segurança" |
| 8 | Fotos, vídeo e depoimentos com autorização | Marketing | Hero, vídeo, avaliações |
| 9 | Domínio e e-mail | Marketing | Deploy, SEO, GA4 |
| 10 | Marca visual (logo, paleta, tipografia) | Design | Tokens visuais |

---

## 11. Escopo de implementação (depois da aprovação)

| # | Entrega | Esforço | Impacto |
|---|---|---|---|
| 1 | Design tokens + componentes base (botão, cartão, tabela, acordeão) | Médio | Alto |
| 2 | Landing `/reservar` com seletor e `?p=` | Alto | **Crítico** |
| 3 | `/obrigado` com fallback de cópia | Baixo | Alto |
| 4 | Template de artigo (CTA meio/fim, sumário, relacionados, cartão do Batalha) e migração dos 4 artigos | Médio | Alto |
| 5 | Home, `/preco-e-regras`, `/como-chegar`, `/sobre` | Médio | Médio |
| 6 | Hub do blog, filtro por pilar, 8 páginas de pilar | Médio | Médio |
| 7 | Rastreio (eventos, Pixel, GA4, UTM) e consentimento | Médio | Alto |
| 8 | SEO técnico (schema, sitemap, canonical) | Baixo | Alto |
| 9 | Testes de acessibilidade e performance | Baixo | Alto |

**Stack recomendada (a aprovar):** site estático, conteúdo em Markdown, sem servidor. Sugestão: **Astro** (conteúdo + componentes, rápido por padrão, bom para SEO) hospedado em Cloudflare Pages ou Netlify. Sem banco de dados e sem back-end no lançamento, já que a reserva acontece no WhatsApp.

**Fora do escopo desta fase:** identidade visual final (cores, tipografia, ilustração), agenda ao vivo, pagamento on-line, painel administrativo.

---

## 12. Como será depois das melhorias

O visitante que chega de um anúncio de casal na quinta à noite vê, na primeira tela, o que é, quanto custa, o que está incluso e quando abre ("Próximo jogo: sábado"). Toca em **Reservar pelo WhatsApp**, escolhe o dia entre os que realmente existem, informa quantas pessoas são e se há menores, confere a mensagem e envia. Já cai numa conversa com a data e o número de jogadores preenchidos, e uma página explica o que vai acontecer em seguida.

Quem chega pelo Google lê um guia útil, encontra no meio do texto uma sugestão discreta de aventura com preço e horário, e pode reservar sem sair do contexto. Quem tem dúvidas vai a uma única página de preço e regras. O atendimento do Iago recebe mensagens completas, e a planilha registra de onde cada reserva veio.

**Teste de aceite da fase de código:** 3 pessoas que nunca viram o site conseguem, em menos de 60 segundos no celular, dizer (1) quanto custa, (2) quando abre, (3) como reservar, e chegar à mensagem pronta no WhatsApp sem ajuda.

# DIRETRIZES v2 — FUNIL PREMIER FC (CONTEXTO + DIREÇÃO)

> **Este é o documento mestre / briefing pro Claude Code.** Ele amarra os outros três:
>
> - `FUNIL_ATUAL_PREMIER.md` — o que converte hoje (DNA a preservar)
> - `REFERENCIA_AISTATS.md` — concorrente, feedback pages condicionais
> - `REFERENCIA_THELIVEN.md` — referência-máxima de UX (loading-quiz, contador, formatos, diagnóstico)
>
> Leia os três antes de implementar. Este doc traz a SÍNTESE, os DIRECIONAMENTOS TRAVADOS pelo operador e o DESIGN SYSTEM extraído do código real das referências.

---

## 1. OBJETIVO DA v2

O funil atual do Premier converte ~400 vendas/dia, mas é **cru**: tem boa copy e boas big ideas, porém entrega em **blocões de texto longo** (passos 14, 15, 16 do atual) que o lead tem que ler em sequência — isso **derruba a retenção até o pitch**.

**Meta da v2:** manter o DNA que vende (perguntas, big ideas, oferta) e trocar a EMBALAGEM por uma UX moderna de quiz interativo — com **micro-feedback a cada resposta** e **partes explicativas digeríveis** (feedback/context pages curtas) no lugar dos textões. Mais mastigável, mais fluido, mesma mensagem.

**Princípio mestre da v2:**

> **Alma do Premier (perguntas, big ideas, oferta, tom apostador BR, prova nativa) + UX do Liven (loading-quiz, contador, formatos alternados, diagnóstico rico, personalização) + feedback pages condicionais da AIstats (curtas, tiram a culpa do lead, com micro-dado).**

---

## 2. DIRECIONAMENTOS TRAVADOS PELO OPERADOR (regras duras)

Estes pontos foram definidos explicitamente e **não são sugestão** — são restrição de projeto:

### 2.1 Base no funil original = perguntas e quantidade

- A v2 se baseia no funil ATUAL principalmente nas **perguntas feitas e na quantidade delas**. O quiz do Premier é **enxuto** (~7 perguntas), e isso é proposital — **NÃO inflar pra 26 como o Liven.** Manter a quantidade curta.
- **PODE** adicionar **feedback pages e context pages** entre/depois das perguntas se melhorar a experiência — mas sem transformar o quiz num questionário longo. Feedback page ≠ pergunta nova; é respiro explicativo curto.

### 2.2 Preservar as big ideas (com nova roupagem)

- Manter as **big ideas usadas nas páginas de reason why e de contexto pós-quiz** do funil atual. O conteúdo/argumento permanece; muda só a **forma de entrega** pra converter melhor (quebrar em beats digeríveis, aplicar os padrões de UX das refs).
- Big ideas a preservar (ver §5 pro detalhe): "não precisa entender de futebol", "o Premier não manda palpites, entrega previsões" (mecanismo + reason why), "você sustenta uma casa de apostas / aposta na esperança e não nos dados", "você investe no lugar errado / banca de 10 vira 284", future-pacing "controle da sua própria vida", diagnóstico do nível de acertos.

### 2.3 Oferta final = mantém o formato atual do Premier

- Página final mantém **a oferta atual: R$ 37,90, bundle único e vitalício** (compra única, sem assinatura).
- **NÃO** adotar o modelo de assinatura recorrente do Liven/AIstats.
- Depois que a versão final da UX estiver pronta, faremos novas versões com novas ofertas — **por agora, mantém como está.**
- ⚠️ Pendência: o funil ao vivo hoje exibe **R$ 37,00**; o operador instruiu **R$ 37,90**. Confirmar o valor correto antes de fechar a página de oferta. (ver §9)

### 2.4 Imagens = placeholders agora, arte depois

- A UX deve ser construída com **espaços de imagem demarcados (placeholders), sem arte final** — as artes são trabalho pós-UX.
- Toda tela que pede imagem deve ter um placeholder claro (`[IMG: descrição do que vai aqui — proporção]`) e entrar no **mapa de artes** (§7) pra produção depois.

### 2.5 Design system de alto nível, espelhando as referências

- Capturar e aplicar a estrutura de **design system e libs CSS** do Liven e da AIstats (documentado em §4), pra que a UX do Premier tenha **qualidade de design system, padrões consistentes e esquemas visuais de UI/UX de alto nível** — que casem com o que precisa ser comunicado.

### 2.6 Atualização de casa de aposta: EsportivaBet

- O funil atual cita **BETesporte**, mas está **desatualizado**. A casa que o Premier direciona hoje como **principal** é a **EsportivaBet** (esportivabet).
- Em toda menção/prova/print/fluxo, usar **EsportivaBet** como a casa recomendada. Não afeta muito a UX, mas precisa estar **claro e correto** em copy e em qualquer asset de prova.
- Alinha com o fluxo real do produto: ao apertar "adicionar" numa entrada, o app abre a casa recomendada (EsportivaBet) **dentro do próprio Premier**, com odd e bilhete já montados — o lead só põe o valor e confirma. **Nunca** sugerir "copiar e colar odd" ou "abrir outro app".

---

## 3. O QUE HERDAR DE CADA FONTE (síntese dos 3 breakdowns)

| Camada                                                            | De onde vem         | O que aplicar na v2                                           |
| ----------------------------------------------------------------- | ------------------- | ------------------------------------------------------------- |
| Perguntas + quantidade enxuta                                     | **Premier (atual)** | Manter o set curto de ~7 perguntas                            |
| Big ideas (mecanismo, agitação, future-pacing)                    | **Premier (atual)** | Preservar argumento, repaginar entrega                        |
| Oferta R$37,90 vitalícia, compra única                            | **Premier (atual)** | Manter como está                                              |
| Tom apostador BR + prova nativa (WhatsApp + bilhete EsportivaBet) | **Premier (atual)** | Manter a alma; subir só a produção visual                     |
| Feedback page condicional por resposta                            | **AIstats**         | Após perguntas-chave, tela curta de validação + 1 micro-dado  |
| "Tirar a culpa do lead" como reframe                              | **AIstats**         | "Não é falha sua, é falta de dado / a casa erra a conta"      |
| Diagnóstico com gráfico/medidor + cards das respostas             | **AIstats + Liven** | Resultado que devolve as respostas do lead com medidor visual |
| Raspadinha de desconto gamificada                                 | **AIstats**         | Opcional na entrada da oferta (testar)                        |
| Contador "X de N" + selo "Quiz de 3 min"                          | **Liven**           | Topo, expectativa clara de duração                            |
| Alternância de formato de resposta                                | **Liven**           | Radio / Likert polegar / multi-seleção pra quebrar monotonia  |
| Loading que vira quiz (modais durante o processamento)            | **Liven**           | Loading com micro-perguntas + prova rolando                   |
| Personalização nominal + projeção datada                          | **Liven**           | "[Nome], seu plano está pronto" + gráfico até data real       |
| Enquadramento emocional na entrada                                | **Liven**           | Beat curto "encare com sinceridade" antes do quiz             |
| Ícones 3D lúdicos + transições suaves                             | **Liven**           | Em toda opção; sensação de app, não de form                   |

---

## 4. DESIGN SYSTEM v2 (extraído do código real das referências)

> Tokens abaixo foram lidos diretamente do CSS das duas referências. Use como base pra montar o design system do Premier v2, **adaptando a paleta pra identidade verde do Premier**.

### 4.1 O que o Liven usa (theliven.com)

- **Tipografia:** `Inter` (família única; pesos 400 corpo / 600 títulos). Heading 28px, line-height ~1.2.
- **Fundo:** `#EEF2F5` (cinza-frio claro — NÃO branco puro).
- **Texto título:** `#1B2932` (slate escuro). **Texto secundário:** `#486D84` (azul-acinzentado).
- **CTA primário:** verde `#5CA701`, **border-radius 20px** (pílula), texto branco, sombra/brilho sutil da própria cor (`rgba(92,167,1,.4)`).
- **Cards:** `#F9FAFB`, **radius 12px**, **flat (sem sombra)**.
- **Sistema de tokens:** escala de cor completíssima em CSS vars (`--Violet-25…--Violet-1000`, `--VioletFaded-*`, `--VioletGrey-*`, transparências `--White-Transparent-*`). É a paleta-mãe da marca; o quiz aplica um tema verde/slate por cima.
- **Stack:** sem framework CSS pesado detectado — **design system próprio via CSS custom properties**. Widget Trustpilot pra reviews; Sentry; GTM.

### 4.2 O que a AIstats usa (aistats.fnlfx.com)

- **Tipografia:** `Montserrat` (títulos, peso 500, 24px) + `DM Sans` (corpo) + `Poppins` (apoio) — via **Google Fonts**.
- **Fundo:** `#F5FBFF` (azul-claro quase branco).
- **Texto título:** `#33335A` (índigo escuro). **Borda clara:** `#DBE8F5`.
- **Acento de marca:** **teal `#00B194`** (usado em CTA, nós de progresso, estados selecionados, gráficos).
- **Cards:** `#F5F6F8`, **radius 16px**.
- **Tokens:** `--app-font-sans/serif/monospace` + escala de espaçamento `--px` (calc-based) — assinatura de **utilitário moderno tipo Tailwind v4 / Uno**.
- **Stack:** **Stripe** (pagamento), PostHog (analytics), Google Fonts, pixels (FB/TikTok/Snap/Google Ads).

### 4.3 Linguagem visual comum (o "DNA de quiz-funnel que converte")

Os dois convergem nestes princípios — **adotar todos na v2**:

1. **Fundo claro e arejado** (off-white frio / azul-clarinho), nunca branco puro nem fundo pesado.
2. **Texto em navy/slate dessaturado**, não preto puro — mais suave, premium.
3. **UM acento vivo** reservado pra CTA + progresso + estado selecionado (verde/teal). Tudo o mais é neutro.
4. **Raios generosos (12–20px)** — soft, amigável.
5. **Botão primário em pílula** (radius ~20px), largura cheia, cor de acento, texto branco, leve brilho da cor.
6. **Cards flat ou quase-flat** (sombra sutil ou nenhuma), **alvos de toque grandes**.
7. **Sans geométrica limpa** (Inter, ou Montserrat+DM Sans).
8. **Single-column, mobile-first**, muito whitespace.
9. **Micro-feedback de seleção** — opção marcada ganha borda/check no acento + estado de hover.
10. **Transições suaves** entre telas (slide/fade).

### 4.4 Design System recomendado pro Premier v2 (proposta)

Adaptar o padrão acima mantendo a **identidade verde do Premier**:

```
/* TOKENS — Premier v2 (ajustar hex de marca com o operador) */
--pfc-bg:            #EEF3EE;   /* off-white levemente esverdeado (espelha o EEF2F5 do Liven) */
--pfc-surface:       #F8FAF8;   /* cards */
--pfc-ink:           #16261A;   /* texto título (slate esverdeado escuro) */
--pfc-ink-soft:      #5B6E60;   /* texto secundário */
--pfc-green-500:     #2E7D32;   /* acento/CTA — usar o verde de marca do Premier */
--pfc-green-600:     #25642A;   /* hover */
--pfc-green-50:      #E8F2E8;   /* fundos de destaque/feedback positivo */
--pfc-red-50:        #FBECEC;   /* caixas de alerta/dor (ex.: diagnóstico) */
--pfc-red-500:       #C0392B;
--pfc-amber-500:     #E0A106;   /* urgência/timer */
--pfc-border:        #DCE6DC;
--radius-card:       14px;
--radius-pill:       20px;
--shadow-soft:       0 1px 2px rgba(22,38,26,.06);
--font-head:         'Montserrat', system-ui, sans-serif;  /* ou Inter */
--font-body:         'DM Sans', system-ui, sans-serif;     /* ou Inter */
```

**Stack técnica sugerida** (pra alta qualidade de design system + velocidade no Claude Code): **Tailwind v4** (config CSS-first com os tokens acima como `@theme`) + componentes próprios. Fonts via Google Fonts (Montserrat + DM Sans) ou Inter self-hosted. Animações de transição com Framer Motion (ou CSS transitions). Stripe não se aplica (oferta é compra única no checkout atual do Premier). Mantém leve, mobile-first.

**Componentes base a criar (design system):**

- `ProgressBar` (linear ou nós, com contador "X de N")
- `OptionCard` (radio) — ícone 3D + label + estado selecionado (borda + check verde)
- `LikertScale` (5 polegares) — formato alternativo
- `MultiSelectList` + `ContinueButton` (fixo, habilita ao marcar)
- `FeedbackPage` (template: [IMG] + headline + 1-3 linhas + CTA)
- `StatCard` / `GaugeMeter` (diagnóstico)
- `ProjectionChart` (linha/barra com data)
- `ProofCard` (print WhatsApp / bilhete EsportivaBet)
- `OfferBlock` (timer + preço + garantia + CTA) — fiel ao atual
- `LoadingWithModals` (barra multi-etapa + modais de micro-pergunta)

---

## 5. BIG IDEAS A PRESERVAR (argumento mantido, roupagem nova)

Cada big idea do funil atual vira um ou mais **beats digeríveis** na v2 (feedback/context page curta no lugar do textão). O argumento não muda; a entrega sim.

| Big idea (atual)                                                                                   | Onde está hoje        | Roupagem v2 sugerida                                                                         |
| -------------------------------------------------------------------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------- |
| "Não precisa entender de futebol — 1 botão entrega a tip pronta"                                   | passo 8 (caixa verde) | Feedback page curta após a pergunta de conhecimento: headline + 1 linha + ✓                  |
| "O Premier não manda palpites, entrega previsões" (mecanismo: cruza dados de +50 sites / 50 jogos) | passo 9 (reason why)  | Context page com mini data-viz (estilo AIstats) + 3 bullets, sem textão                      |
| "Você sustenta uma casa de aposta / aposta na esperança, não nos dados"                            | passo 14 (agitação)   | Feedback page que **tira a culpa** (estilo AIstats): "não é falta de sorte, é falta de dado" |
| "Você investe no lugar errado / banca de 10 vira 284" + prova WhatsApp                             | passo 15              | Context page + `ProofCard` (print + bilhete **EsportivaBet**)                                |
| Future-pacing "chega em casa, contas... abre o Premier, executa... controle da própria vida"       | passo 16 (textão)     | Quebrar em 2-3 beats curtos OU manter como 1 página enxuta com [IMG]                         |
| Diagnóstico "Nível de acertos: Baixo" (gap)                                                        | passo 13              | `GaugeMeter` + `StatCard`s com as respostas do lead (estilo Liven)                           |
| Stack de oferta (bônus, antes/depois, escassez, garantia)                                          | passo 17              | `OfferBlock` fiel ao atual, repaginado no novo design system                                 |

⚠️ Ao reescrever a roupagem de qualquer beat, **seguir o system prompt de copy** (gancho forte, plural completo, tom apostador BR, valores realistas, desarmar objeção). A copy é repaginada, não inventada.

---

## 6. ARQUITETURA DA v2 — TELA A TELA (proposta)

Mantém o set enxuto de perguntas do Premier, intercalando feedback/context pages curtas. `[IMG: ...]` = placeholder de arte (produzir depois).

1. **Boas-vindas / promessa** — logo PREMIER FC + selo "Quiz de ~2 min" + headline da promessa + CTA "Quero usar o Premier". `[IMG: hero/fundo]`
2. **Idade** (pergunta) — faixas com `OptionCard`. `[IMG: avatares por faixa]`
3. **Já tentou ganhar dinheiro com futebol?** (pergunta)
4. **[FEEDBACK PAGE curta]** — validação + 1 micro-dado (estilo AIstats). `[IMG]`
5. **Já perdeu entrada boa por falta de tempo?** (pergunta) — dor de tempo
6. **Quanto tempo tem pra decidir?** (pergunta) — dor de tempo (2º ângulo)
7. **Em quais ligas você aposta?** (multi-seleção) — `[IMG: logos de ligas]`
8. **Já ficou frustrado por não ter os dados certos?** (pergunta)
9. **[CONTEXT PAGE — mecanismo]** "Não manda palpites, entrega previsões" + mini data-viz. `[IMG: gráfico/dados]`
10. **"Isso resolve pra você?"** (pergunta de validação) — mantém do atual
11. **[LOADING que vira quiz]** "Processando suas respostas" + barra multi-etapa + 1-2 modais de micro-pergunta + prova rolando. `[IMG: depoimentos]`
12. **[DIAGNÓSTICO]** Medidor "Nível de acertos: Baixo" + `StatCard`s com as respostas. `[IMG]`
13. **[FEEDBACK que tira a culpa]** "Não é falta de sorte, é falta de dado / a casa erra a conta" (estilo AIstats)
14. **[CONTEXT — agitação]** "Você aposta na esperança e não nos dados" (beat curto, não textão)
15. **[CONTEXT — reframe + prova]** "Banca de 10 vira 284" + `ProofCard` (print WhatsApp + bilhete **EsportivaBet**). `[IMG: print]`
16. **[CONTEXT — future-pacing]** "Controle da sua própria vida" (1 página enxuta). `[IMG]`
17. **(opcional) Raspadinha de desconto** — gamificação estilo AIstats (testar). `[IMG: card raspadinha]`
18. **[OFERTA]** `OfferBlock` fiel ao atual: antes/depois + timer + **R$ 37,90 bundle único vitalício** + garantia 30 dias + CTA "QUERO O PREMIER" + formas de pagamento. `[IMG: antes/depois, selo garantia]`

> Observação: a numeração é uma proposta de ordem. O Claude Code pode ajustar a posição dos beats de contexto, desde que **respeite §2** (quantidade enxuta de perguntas, big ideas preservadas, oferta mantida).

---

## 7. MAPA DE ARTES A PRODUZIR (placeholders → produção pós-UX)

Toda arte abaixo entra como `[IMG: ...]` na UX agora e é produzida depois. Lista pra briefar o time de design:

1. **Hero da abertura** — fundo/identidade Premier (vertical, mobile-first).
2. **Avatares por faixa de idade** — 18-24 / 25-34 / 35-44 / 45-54 / 55-64 / 65+ (estilo do atual: avatar segurando dinheiro, joinha; manter calor BR mas subir qualidade).
3. **Logos das ligas** — Brasileirão, Premier League, La Liga, Série A, Champions, Libertadores (estilo AIstats com logos reais).
4. **Ícones 3D das opções** — set lúdico pros `OptionCard` (estilo Liven).
5. **Imagens das feedback pages** — cenas reconhecíveis do lead (estilo realista Liven/AIstats) OU avatar Premier.
6. **Mini data-viz do mecanismo** — gráfico/diagrama "cruza +50 sites / 50 jogos".
7. **Medidor + gráfico do diagnóstico** — gauge "Nível de acertos" + projeção.
8. **Print de prova social** — conversa WhatsApp + **bilhete EsportivaBet** (atualizar do BETesporte antigo). Valores realistas (ex.: R$10 → R$284).
9. **Antes/depois da oferta** — "você sem o Premier" (abatido) vs "com o Premier" (comemorando).
10. **Selo de garantia 30 dias** + ícones de formas de pagamento.
11. **(se usar) Card da raspadinha** de desconto.
12. **Depoimentos do loading** — cards estilo Trustpilot (com disclosure se forem ilustrativos).

---

## 8. CORREÇÕES E ATUALIZAÇÕES (aplicar na v2)

1. **Nome da marca:** sempre **PREMIER FC** — nunca "Premiere" (o funil atual erra no passo da oferta). Sem E, sem acento.
2. **Casa de aposta:** **EsportivaBet** é a casa principal recomendada hoje. Substituir toda menção/prova a **BETesporte** (desatualizado) por **EsportivaBet**.
3. **Fluxo do produto na copy:** aposta acontece **dentro do app** (aperta "adicionar" → abre EsportivaBet dentro do Premier, odd e bilhete prontos → põe valor e confirma). **Nunca** "copiar e colar odd" nem "abrir outro app" (corrigir o "copiar e colar para lucrar" da abertura atual).
4. **Fontes de dados citadas:** o funil atual cita SofaScore/FootyStats/Radar Esportivo; o material do projeto cita "+50 sites / Flashscore / R10 Score". **Padronizar uma versão** com o operador antes de escrever o beat do mecanismo.
5. **Preço:** usar **R$ 37,90** (direção do operador) — confirmar contra o **R$ 37,00** que aparece no funil ao vivo hoje.

---

## 9. PENDÊNCIAS (confirmar com o operador antes/durante a build)

1. **Preço final:** R$ 37,90 (instruído) vs R$ 37,00 (no ar hoje) — qual vale?
2. **Hex exato da marca verde do Premier** — os tokens de §4.4 são proposta; pegar o verde oficial.
3. **Fontes de dados** a citar no mecanismo (padronizar — ver §8.4).
4. **Tipografia final:** Inter (1 família, simples) **ou** Montserrat+DM Sans (mais editorial). Recomendo testar ambas.
5. **Raspadinha (tela 17):** entra ou fica pra teste futuro?
6. **Valores de prova** (R$10→R$284, +97%, bônus, etc.): confirmar quais permanecem reais na v2.
7. **Banco completo de perguntas do Liven** e **slides de prova do carrossel** não foram transcritos verbatim (outro nicho / imagens) — voltar se precisar.
8. **Artes:** todas em placeholder; nenhuma produzida (decisão do operador — pós-UX).

---

## 10. COMO ENTREGAR PRO CLAUDE CODE

Coloque os 4 arquivos na raiz do projeto (ou numa pasta `/context`). Ordem de leitura sugerida pro Claude Code:

1. `DIRETRIZES_V2.md` (este — ponto de entrada)
2. `FUNIL_ATUAL_PREMIER.md`
3. `REFERENCIA_THELIVEN.md`
4. `REFERENCIA_AISTATS.md`

Primeira tarefa sugerida pro Claude Code: montar o **design system** (tokens §4.4 + componentes §4.4) e depois a **arquitetura tela a tela** (§6) com placeholders de imagem (§7), respeitando os direcionamentos travados (§2).

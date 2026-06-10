# REFERÊNCIA — AISTATS (quase-concorrente, mesmo nicho)

> Registro fiel do funil capturado via navegação real.
> URL base: https://aistats.fnlfx.com/football_analysis_strategy/
> Operador: AIstats Inc. (Wilmington, US) — funil internacionalizado/traduzido pro PT, moeda em "$" (não R$).
> Caminho de respostas usado: apostador 3-5 anos, perde dinheiro, quer renda mensal $500-$1.000, acumulador, escassez de tempo, tilt ocasional.
> Posicionamento no projeto: **UX/fluidez melhor que a do Premier, mas AINDA abaixo do nível-alvo da v2.** Serve como ponte; a referência máxima é o Theliven (próximo doc).

---

## POR QUE ESSA REF IMPORTA (resumo executivo)

O que a AIstats faz **melhor que o Premier** e a v2 deve absorver:

1. **Feedback pages condicionais por resposta.** A URL muda conforme a escolha (`/3-5y`, `/if_losing_money`, `/single_bets`) — cada feedback é específico pra resposta do lead. O Premier só tem 1 diagnóstico genérico no fim.
2. **Texto curtíssimo por tela.** Cada feedback page tem 1 headline + 2-3 linhas. Nada de blocão de leitura (problema declarado do Premier nos passos 14-16).
3. **Quiz seccionado com nomes.** "Seu Perfil → Seus Desafios → Seus Objetivos → Planejamento Estratégico" + barra de progresso em nós. Dá sensação de jornada estruturada, não de questionário infinito.
4. **Data viz leve a serviço da copy.** Gráficos simples (linha emocional vs sistemática, ligas baixas vs principais) + citações acadêmicas/fórum pra autoridade.
5. **Micro-interações premium.** Hover com borda verde nos cards, animação de slide entre telas, logos reais das ligas (não emoji), fotos realistas (não avatar cartoon).
6. **Raspadinha gamificada** pra revelar desconto (vs "80% off" estático do Premier).
7. **Loading sofisticado** com múltiplas barras em etapas + prova social rolando embaixo pra ocupar a espera.
8. **Oferta personalizada** que reinjeta as respostas do quiz (objetivo financeiro, faixa de rendimento) no paywall.

O que a AIstats faz **pior / que NÃO copiar**:

- Modelo de **assinatura recorrente disfarçada** ("$15,19 hoje, depois $38,95/mês a menos que cancele") — fricção e risco de chargeback; o Premier usa compra única, mais limpo pro lead C/D.
- Timer "00:00" (zerado/quebrado) — urgência furada.
- Feed de e-mails mascarados claramente fabricado e em massa — pode soar fake pro lead brasileiro mais desconfiado.
- Tom mais "internacional/traduzido", menos calor humano que o código nativo de apostador BR do Premier.

---

## ESTRUTURA GERAL

Quiz longo (24 telas de quiz/feedback) → geração de estratégia → email gate → raspadinha → paywall. Total ~28 telas.

**Padrão de ritmo:** a cada 2-4 perguntas, entra uma **feedback page** (validação + dado + autoridade). É o "respiro explicativo" entre blocos de pergunta — exatamente o que a v2 quer fazer melhor que o Premier.

**4 seções nomeadas** (aparecem no header + barra de nós no topo):

1. Seu Perfil
2. Seus Desafios
3. Seus Objetivos
4. Planejamento Estratégico

**UI constante:** fundo off-white/azul clarinho, header com nome da seção, barra de progresso em nós com check verde, seta de voltar, cards com hover de borda verde-água (cor de marca), botão "Continuar" verde (fixo nas telas de feedback).

---

## SEÇÃO 1 — SEU PERFIL

### Passo 1 — `competitions`

**Pergunta:** "Qual competição você costuma acompanhar?"
**Opções (radio, auto-avança):** 🌍 Principais ligas · 🏅 Torneios internacionais · 📍 Campeonatos locais · ❓ Ligas menores · 🎲 Qualquer liga
**Job:** abertura leve, sem fricção, já segmentando interesse. Começa pela identidade ("o que você acompanha") antes de tocar em dor.

### Passo 2 — `welcome-social-proof` (INTERSTITIAL)

**Visual:** logo AISTATS.
**Copy:** "Mais de 700.000 pessoas já escolheram AIstats!"
**Quote card:** "As batalhas mais cruciais do futebol moderno não são vencidas em campo – elas são decididas nos dados. A intuição leva você à liga; a análise o mantém no topo." — **James M., Analista de Dados da Premier League**
**Selos:** App Store ★★★★★ 4.8 · Google Play ★★★★½ 4.7
**CTA:** Continuar
**Job:** prova social + autoridade logo no 2º passo, antes de pedir mais esforço. Ancora credibilidade cedo.

### Passo 3 — `betting-experience`

**Pergunta:** "Há quanto tempo você aposta?"
**Opções:** 📖 Até 3 meses · 📘 3 meses – 1 ano · 📒 1 – 2 anos · 📚 3 - 5 anos · 🧠 Mais de 5 anos
**Job:** qualificar maturidade → alimenta a feedback page condicional seguinte.

### Passo 4 — `3-5y` (FEEDBACK PAGE CONDICIONAL) ⭐

**Visual:** foto realista (homem no sofá, celular na mão, jogo na TV).
**Headline:** "Você sobreviveu à curva de aprendizado 📘"
**Body:** "A maioria dos apostadores desiste até o segundo ano. Agora, trata-se de otimização. Você conquistou seu lugar. Vamos dar a você o poder de 800 mil partidas — para que você otimize, em vez de recomeçar."
**CTA:** Continuar
**Job:** valida o lead ("você sobreviveu/conquistou"), reframe a jornada (otimização > recomeço), ancora ativo (800 mil partidas). URL = resposta → feedback sob medida. **Modelo direto pra v2.**

### Passo 5 — `brought-to-betting`

**Pergunta:** "O que te trouxe para as apostas?"
**Opções:** 📺 Eu assisto futebol de qualquer forma — por que não ganhar dinheiro com isso? · 🤝 Meus amigos fazem isso e eu quis participar · 📘 Quis testar se meu conhecimento de futebol vale alguma coisa · 💰 Quis ganhar um dinheiro extra
**Job:** capturar motivação/identidade de entrada (alinha com "renda extra" do nosso ICP).

### Passo 6 — `leagues` (MULTI-SELECT)

**Pergunta:** "Em quais ligas você aposta?"
**Sub:** "Selecione todas as opções aplicáveis — nós personalizamos suas escolhas diárias"
**Opções (com LOGOS REAIS):** Premier League · La Liga · Bundesliga · Serie A · Ligue 1 · Liga dos Campeões · Liga Europa (algumas pré-marcadas)
**CTA:** Continuar (fixo)
**Job:** engajamento/investimento + personalização ("nós personalizamos suas escolhas diárias"). Logos reais elevam o nível de produção.

### Passo 7 — `social-lower-leagues` (FEEDBACK EDUCACIONAL + DATA VIZ) ⭐

**Visual:** gráfico de linha — "Apostas em ligas inferiores" (verde, sobe) vs "Apostas nas principais ligas" (cinza, flat). Eixo Y = Banca.
**Citação:** "Forrest, D., & Simmons, R. (2001) — 'Eficiência do mercado de apostas de futebol de associação' — Revista de Economia Aplicada"
**Headline:** "Quanto mais baixa a liga, maior o erro do bookmaker"
**Body:** "Com base na análise de AIstats de 500.000 partidas de futebol, os bookmakers cometem erros **82% mais frequentes nas ligas baixas**."
**CTA:** Continuar
**Job:** ensina uma tese (insight contraintuitivo) + autoridade via citação acadêmica + dado proprietário. Constrói o mecanismo aos poucos, não num blocão.

### Passo 8 — `how-decide-to-bet` (MULTI-SELECT — captura de vilões)

**Pergunta:** "Como você geralmente decide em que apostar agora?"
**Opções:** ⚖️ Sigo minha própria estratégia, usando dados públicos · 📱 Dicas de redes sociais ou canais do Telegram · 📊 Eu verifico as estatísticas da equipe, tabelas de forma e classificações · 🤝 Conselhos de amigos ou grupos de chat · 😬 Intuição — Eu sigo o que parece certo · 😩 Ainda não tenho um método definido
**Job:** mapeia os vilões (Telegram, estatística sozinho, amigos, intuição) na própria boca do lead — munição pras feedback pages.

### Passo 9 — `betting-budget`

**Pergunta:** "Qual é o seu orçamento mensal para apostas?"
**Opções:** 🔪 Menos de $50/mês · 💵 $50–$150/mês · 💰 $150–$400/mês · 🏛️ $400–$1.000/mês · 💥 Mais de $1.000/mês
**Job:** qualificar capacidade de gasto (ancoragem pro paywall). ⚠️ usa "$", não "R$".

---

## SEÇÃO 2 — SEUS DESAFIOS

### Passo 10 — `monthly-betting-profit`

**Pergunta:** "Qual é o seu resultado atual na apostas?"
**Opções:** 🤕 Estou perdendo dinheiro · 0️⃣ Equilibrado · 💳 Fazendo algum lucro ($100–$1,000/mês) · 💰 Lucro substancial ($1,000+/mês)
**Job:** medir dor financeira atual → alimenta feedback condicional.

### Passo 11 — `if_losing_money` (FEEDBACK CONDICIONAL) ⭐⭐

**Visual:** gráfico "Apostas Emocionais" (cinza, despenca) vs "Abordagem Sistemática" (verde, sobe até um troféu).
**Headline:** "Perder dinheiro é um padrão comum — não é uma falha pessoal"
**Body:** "Você faz parte dos 60%. A maioria das perdas nas apostas vem de reações emocionais e tomadas de decisão inconsistentes. A diferença entre perder e ganhar não é sorte — é ter acesso aos dados que os corretores não querem que você veja."
**CTA:** Continuar
**Job:** **tira a culpa do lead** ("não é falha pessoal", "você faz parte dos 60%") — reduz vergonha, gera confiança, reframe perda como problema sistêmico (falta de dado), não pessoal. Aponta o vilão "casa/bookmaker". Copy de altíssima qualidade emocional. **Padrão-ouro pra v2.**

### Passo 12 — `reason-not-making-profit` (MULTI-SELECT)

**Pergunta:** "Qual é a razão de você não estar lucrando?"
**Sub:** "Selecione todas as opções que se aplicam"
**Opções:** ✅ Não tenho uma estratégia clara · 🎯 Apostas aleatórias · 😠 Apostas emocionais/tilt · 🎛️ Gestão de bankroll ruim · ⚖️ Fico em dúvida antes de apostar · 🔨 Ainda não tenho certeza
**Job:** detalhar a causa-raiz da perda (auto-diagnóstico que aumenta sunk cost e prepara a solução).

### Passo 13 — `emotional-support` (FEEDBACK PAGE)

**Visual:** foto realista (homem estressado, mão na cabeça, jogo na TV).
**Headline:** "76% dos apostadores enfrentam exatamente esses desafios"
**Body:** "A maioria nem sequer os identifica. O fato de você ter feito isso já te coloca à frente."
**Bridge:** "Agora vamos mais fundo. Vamos personalizar seu plano para seu estilo específico — construído com base no que seus dados realmente mostram."
**CTA:** Continuar
**Job:** normaliza a dor (76%) + elogia o lead por ter identificado + faz a ponte pro próximo bloco. Foto realista carrega o peso emocional.

---

## SEÇÃO 3 — SEUS OBJETIVOS

### Passo 14 — `financial-goal`

**Pergunta:** "Qual é o seu principal objetivo financeiro?"
**Opções:** 📈 Construir renda mensal · 💰 Obter lucro pontual · 🔄 Recuperar perdas · 🚫 Parar de perder dinheiro
**Job:** definir objetivo → reinjetado no paywall ("Objetivo financeiro: Construir renda mensal").

### Passo 15 — `want-to-earn`

**Pergunta:** "Quanto você gostaria de ganhar com apostas mensalmente?"
**Opções:** 🔪 $100–$500 · 💵 $500–$1.000 · 💰 $1.000–$3.000 · 🏛️ $3.000–$5.000 · 💥 $5.000+/mês
**Job:** âncora de aspiração → reinjetado no paywall ("Objetivo de rendimento: $500–$1.000/mês").

### Passo 16 — `see-result`

**Pergunta:** "Quando você quer começar a ver resultados?"
**Opções:** 💰 Esta semana — preciso de resultados agora · 💵 Dentro do próximo mês · 💸 Nos próximos 2–3 meses · 🏛️ Estou jogando a longo prazo
**Job:** medir urgência (alimenta a pressão do paywall).

---

## SEÇÃO 4 — PLANEJAMENTO ESTRATÉGICO

### Passo 17 — `betting-format`

**Pergunta:** "Qual modo de aposta você prefere?"
**Opções:** 🎯 Apostas pré-jogo · 🔥 Apostas ao vivo · 🔄 Ambos

### Passo 18 — `bet-types-usually-use`

**Pergunta:** "Qual é o seu tipo de aposta principal?"
**Opções:** ✅ Apostas Simples · 🔗 Acumulador · 🎲 Aposta de Sistema · 📄 Ainda não tenho certeza — Estou explorando
**Job:** segmentar tipo de aposta → alimenta feedback condicional seguinte.

### Passo 19 — `single_bets` (FEEDBACK CONDICIONAL — Acumulador) ⭐⭐

**Headline:** "82% dos apostadores de acumulador estão no vermelho após 12 meses"
**Body:** "Não é que acumuladores não funcionem — é porque cada perna não é verificada individualmente."
**Visual:** comparativo de 2 bilhetes:

- **Before AIstats** — slip bet365, Wed 9 Apr 23:51, $84.00 @ 9.59, **LOST**. Pernas: Arsenal v Real Madrid, Bayern Munich v Inter Milan etc. Wager $84.00 → Return **$0.00**
- **After AIstats** — slip Sun 04 May 01:15, $50.00 @ 12.84, ganho. Pernas: Charlton Athletic vs Burton, Eintracht Braun. v Fortuna Düss. etc. Wager $50.00 → Return **$642.00**
  **Bridge:** "Vamos filtrar suas pernas juntos, antes de você construir."
  **CTA:** Continuar
  **Job:** ataca o ponto fraco do acumulador (não as pernas individuais) com prova before/after concreta. Posiciona o produto como o filtro que faltava. **Equivalente sofisticado do print de WhatsApp do Premier.**

### Passo 20 — `how-many-bets-placed`

**Pergunta:** "Quão ativo você é como apostador?"
**Opções:** ✅ 1–4 apostas/semana (Escolho meus momentos) · 🔄 5–10/semana (Parte da minha rotina) · 🎯 11–20/semana (Muito ativo) · 💥 20+/semana (Alto volume)

### Passo 21 — `bankroll-percent`

**Pergunta:** "Como você gerencia o tamanho das suas apostas?"
**Opções:** 💸 1–2% por aposta · 📊 3–10% · 🔥 10–20% · ⚠️ 20%+ · 🕶️ Eu realmente não acompanho isso
**Job:** toca em "gestão de banca" — o lead curte se sentir disciplinado (igual nosso ICP com "3% da banca").

### Passo 22 — `how-much-time-analysis`

**Pergunta:** "Quanto tempo você tem para pesquisar apostas?"
**Opções:** ⏳ Quase nenhum — Preciso de algo rápido · 🕐 Até 30 minutos por dia · ⏱️ 1–2 horas quando possível · 🧠 Estou disposto a me aprofundar quando importa
**Job:** instalar dor de escassez de tempo (igual nosso ICP).

### Passo 23 — `prone-to-tilt`

**Pergunta:** "Você tende a perder o controle ou perseguir perdas?"
**Opções:** 🧘 Nunca — Mantenho-me disciplinado · 😅 Às vezes — Tento controlar · 🤦 Mais do que gostaria de admitir

### Passo 24 — `bettink-talk` (FEEDBACK PAGE + DATA VIZ)

**Visual:** gráfico "Abordagem Sistemática" (verde, sobe) vs "Apostas Emocionais" (rosa, despenca). Eixo Y = Banca.
**Headline:** "68% admitiram: "Perdi o controle e tentei recuperar perdas""
**Citação:** "Fonte: Fórum de Apostas (2022)"
**Sub-headline:** "Para ganhar com frequência, você precisa apostar com frequência"
**Body:** "Controle suas emoções. Essa é a diferença entre oscilações aleatórias e lucro real a longo prazo."
**CTA:** Continuar
**Job:** fecha a seção de planejamento atacando o tilt com dado + autoridade. (Nota: a sub-headline "apostar com frequência" é ambígua/contraditória — não copiar literal.)

---

## GERAÇÃO + CAPTURA + OFERTA

### Passo 25 — `best_strateg` (LOADING SOFISTICADO) ⭐

**Visual:** spinner + "Estamos gerando sua estratégia de apostas pessoal"
**Barras de progresso em etapas:**

- "Conectado ao banco de dados histórico (1,5M partidas) ✓" — 100%
- "Detectando anomalias de valor nos mercados de futebol..." — 58%
- "Calibrando controles de risco e modelos de decisão..." — 0%
- "Gerando sua estratégia..." — 0%
  **Abaixo (preenchendo a espera):** "720,824+ pessoas já escolheram a AIstats!" + depoimento "Daniel, Football Fan ★★★★★ — Nem sou apostador, mas o AISTATS torna o acompanhamento dos jogos muito mais interessante. As estatísticas ao vivo (...) É limpo, rápido e realmente me ajuda a entender o fluxo do jogo. Adoro como atualiza em tempo real."
  **Job:** loading multi-etapas dá percepção de cálculo real e personalizado (muito superior ao "Carregando 73%" do Premier). Prova social rolando ocupa o tempo de espera e reduz abandono.

### Passo 26 — `email-screen` (EMAIL GATE)

**Copy topo:** "A apenas um passo..."
**Headline:** "Sua estratégia personalizada está pronta — para onde devemos enviá-la?"
**Campo:** input de e-mail (autopreenchido pelo navegador na captura).
**Nota de privacidade:** ícone de cadeado + "Respeitamos sua privacidade e estamos comprometidos a proteger seus dados pessoais. Seus dados serão processados de acordo com nossa Política de Privacidade."
**CTA:** "Quero Meu Plano"
**Job:** captura de lead no pico de valor percebido (estratégia "pronta"). Gate posicionado depois do esforço todo = alta taxa de preenchimento.

### Passo 27 — `scratch-coupon` (RASPADINHA GAMIFICADA) ⭐⭐

**Headline:** "Raspe para revelar seu desconto especial"
**Sub:** "Queremos que você inicie sua jornada com uma boa surpresa"
**Interação:** card verde "Raspe aqui" — o lead arrasta o dedo/cursor pra raspar e revela **"61% de desconto"**. Ao completar, avança automático pro paywall.
**Job:** gamificação que cria dopamina + sensação de prêmio conquistado (vs desconto entregue de graça). O desconto "ganho" tem mais valor percebido. **Grande ideia de UX pra v2.**

### Passo 28 — `paywall` (OFERTA FINAL)

**Barra fixa topo:** timer "00:00" + CTA "QUERO MEU PLANO!" (azul)
**Comparativo visual:**

- "AGORA" — foto homem com carteira vazia, expressão de derrota.
- "OBJETIVO" — foto homem comemorando, bolhas de crescimento +24% / +34% / +46% / +56% / +78%.
- Barras: "Habilidades de Análise de Partidas" Nível Médio → Nível Alto; "Status Financeiro" Nível Baixo → Nível Alto.
  **Faixa de promo:** "PROMO: STRATEGY_25 – Oferta termina em: 00:00" (vermelho)
  **Personalização (reinjeta o quiz):** "Objetivo financeiro: Construir renda mensal" · "Objetivo de rendimento: $500–$1.000/mês"
  **Planos (3 tiers, enquadrados por dia, com preço riscado):**
- PLANO DE 1 SEMANA — ~~$38.95~~ $6.93 → **$0,99 por dia**
- PLANO DE 4 SEMANAS (**Mais Popular**) — ~~$38.95~~ $15.19 → **$0,51 por dia**
- PLANO DE 12 SEMANAS — ~~$66.65~~ $25.99 → **$0,29 por dia**
  **Letra miúda:** "Aproveite sua oferta inicial da AIstats por $15,19 hoje, então $38,95 por mês depois, a menos que cancelado. Cancele a qualquer momento." → **assinatura recorrente.**
  **Seções de reforço (abaixo):**
- "O que você recebe com a Aistats" (5 bullets: comparação inteligente de desempenho · previsões com IA · sinais e notificações · análise detalhada dos jogos · apoio pré-jogo e em live)
- Mockups de 3 telas do app ("Dos sinais à vitória! — Chega de adivinhações...")
- Feed ao vivo "Clientes que se inscreveram hoje" (lista enorme de e-mails mascarados rolando)
- FAQ (frequência de atualização, métricas, personalização, adequado pra iniciantes)
- Rodapé: AIstats Inc., Little Falls Dr. 251, Wilmington US · support@aistats.pro · Política de Privacidade/Termos/Reembolso
  **Login social:** "Continuar com" (opções de SSO)
  **Job:** fechar com transformação visual (AGORA→OBJETIVO) + oferta personalizada + ancoragem por dia + prova social em massa + FAQ. Stack completo, mas em modelo de assinatura.

---

## TABELA — AISTATS vs PREMIER (o que herdar / o que evitar)

| Dimensão              | Premier (atual)                     | AIstats (ref)                        | Decisão p/ v2                                             |
| --------------------- | ----------------------------------- | ------------------------------------ | --------------------------------------------------------- |
| Texto por tela        | Blocões longos (passos 14-16)       | Curto, 1 headline + 2-3 linhas       | **Adotar o curto da AIstats**                             |
| Feedback pós-resposta | 1 diagnóstico genérico no fim       | Condicional por resposta (URL muda)  | **Adotar condicional, elevar qualidade**                  |
| Estrutura             | Linear, sem seções                  | 4 seções nomeadas + nós              | **Adotar seções**                                         |
| Visual                | Avatar cartoon CAM                  | Fotos reais + logos reais + data viz | **Misturar: manter calor BR, subir produção**             |
| Prova                 | Print WhatsApp + bilhete BETesporte | Before/after slips + feed de e-mails | **Manter print WhatsApp (mais nativo BR) + before/after** |
| Desconto              | "80% off" estático                  | Raspadinha gamificada (61%)          | **Adotar gamificação**                                    |
| Loading               | "Carregando 73%" simples            | Multi-etapas + prova social          | **Adotar multi-etapas**                                   |
| Oferta                | Compra única R$197→R$37             | Assinatura $38,95/mês disfarçada     | **Manter compra única do Premier**                        |
| Tom                   | Nativo apostador BR (forte)         | Traduzido/internacional (morno)      | **Manter tom BR do Premier**                              |
| Urgência              | Timer 05:00 funcional               | Timer 00:00 quebrado                 | **Manter timer funcional**                                |

---

## O QUE EXTRAIR DESSA REF PRA v2 (síntese pro Claude Code)

1. **Toda pergunta "pesada" é seguida de uma feedback page curta e condicional** — validação emocional + 1 dado + 1 visual. Esse é o motor de retenção que o Premier não tem.
2. **Tirar a culpa do lead** ("não é falha pessoal", "você faz parte dos 60/76%") como reframe recorrente.
3. **Seccionar o quiz** com nomes de jornada e barra de nós.
4. **Reinjetar respostas do quiz** na oferta final (personalização visível).
5. **Gamificar o desconto** (raspadinha) e **sofisticar o loading** (multi-etapas + prova).
6. **MAS** preservar o que o Premier faz melhor: tom nativo BR, compra única, prova via WhatsApp/BETesporte, urgência real.

## PENDÊNCIAS / NOTAS

1. Feed de "clientes que se inscreveram hoje" e citações (Forrest & Simmons; Fórum de Apostas 2022) são recursos de autoridade da AIstats — na v2, se usar citação, validar fonte ou usar prova própria (não inventar).
2. Não capturei print a print os 3 slides do carrossel de depoimentos do loading nem cada tela do FAQ aberto — dá pra voltar se precisar do conteúdo literal.
3. Valores em "$" são do funil internacional; pra v2 BR, converter pra realidade R$ do Premier.
4. Próximo doc: **Theliven** (outro nicho, quiz mais escalado do mundo) — referência máxima de UX e feedback pages.

# FUNIL ATUAL — PREMIER FC (v1)

> Registro fiel do funil em produção, capturado passo a passo via navegação real.
> URL: https://app.premierfcapp.com/ (título interno da página: "sav-2 (Em produção)")
> Caminho de respostas usado na captura: lead 31-39, apostador insatisfeito, escassez de tempo, "perco mais que ganho".
> Este documento é a BASE a ser preservada na v2. Copy verbatim transcrita do DOM. Onde digo "job", é a leitura de função psicológica do passo — não está escrito na tela.

---

## VISÃO GERAL DA ESTRUTURA

O funil é um **quiz de qualificação + diagnóstico + pitch** em ~17 telas. Macroestrutura:

1. **Abertura/promessa** (passo 1)
2. **Qualificação demográfica e de dor** (passos 2-7) — idade, histórico, dor de tempo, ligas, urgência, frustração
3. **Primeiro alívio + micro-validação** (passo 8) — desarma "não entendo de futebol"
4. **Mecanismo + reason why** (passo 9) — como a IA funciona
5. **Ancoragem de preço** (passo 10)
6. **Última qualificação de dor** (passo 11)
7. **Processamento fake** (passo 12) — loading "analisando suas respostas"
8. **Diagnóstico personalizado** (passo 13) — gráfico do gap
9. **Agitação + micro-compromisso** (passo 14)
10. **Reframe de investimento + prova social** (passo 15)
11. **Future-pacing emocional** (passo 16)
12. **Oferta + provas + checkout** (passo 17)

**Elementos de UI constantes:** barra de progresso verde no topo (avança a cada passo), seta de voltar no canto superior esquerdo, fundo branco com textura sutil de grade/perspectiva, avatar 3D estilo "boneco" vestindo jaqueta do Atlético-MG (CAM) que reaparece em vários passos com poses/idades diferentes.

**Tom geral:** oralidade brasileira de apostador, dor financeira real (boleto, contas), promessa de consistência (não jackpot), prova via print de WhatsApp + bilhete BETesporte.

---

## PASSO 1 — ABERTURA / PROMESSA

**Progresso:** ~3% (início)
**Visual:** logo "PREMIER FC APP" centralizado, sem avatar.
**Copy (verbatim):**

- Headline: "👋 Olá! Seja muito bem vindo ao Premier, sua IA especializada em análise esportiva."
- Sub: "Entrego palpites com **+97% de precisão** de forma rápida e objetiva. Você só precisa **copiar e colar** para lucrar!"
  **CTA:** `Quero usar o Premier`

**Job:** prometer resultado + facilidade em uma frase e gerar o primeiro micro-clique (compromisso baixo) pra puxar pro quiz.

> ⚠️ INCONSISTÊNCIA DE PRODUTO: a copy diz "copiar e colar para lucrar". O fluxo real do produto (descrito no projeto) é apostar DENTRO do app, sem copiar e colar. Decidir na v2 se mantém esse atrito de mensagem ou alinha com a tese de praticidade.

---

## PASSO 2 — IDADE

**Pergunta:** "Qual a sua idade?"
**Sub:** "Utilizamos essa informação apenas para personalizar sua experiência no Premier"
**Formato:** 4 cards com imagem (radio select, 1 escolha). Cada card tem um avatar 3D de homem com jaqueta do CAM, segurando maço de dinheiro e fazendo joinha — o avatar envelhece conforme a faixa:

- `18-24`
- `25-30`
- `31-39`
- `40+` (avatar com cabelo/barba grisalhos)

**Job:** segmentação demográfica + projeção identitária (o lead se vê no avatar feliz com dinheiro). Espelhamento por idade já no passo 2.

---

## PASSO 3 — HISTÓRICO DE TENTATIVA

**Visual:** avatar em pose pensativa (mão no queixo), com crachá/lanyard ("Feltros PT").
**Pergunta:** "Você já tentou ganhar dinheiro com futebol?"
**Opções (radio, com emoji):**

- 😬 Tentei uma vez
- 😰 Tentei algumas vezes
- 🙄 Nunca tentei

**Job:** ativar memória de tentativa/frustração passada e qualificar nível de experiência. Prepara o terreno pra dor.

---

## PASSO 4 — DOR DE TEMPO (entrada perdida)

**Visual:** avatar apontando para o relógio de pulso.
**Pergunta:** "Me conta: você já perdeu uma entrada boa porque não teve tempo de analisar o jogo antes de começar?"
**Opções (radio):**

- Sim, várias vezes
- Já aconteceu algumas vezes
- Raramente
- Não costumo perder por isso

**Job:** instalar a dor central de ESCASSEZ DE TEMPO (job-to-be-done do ICP). O avatar apontando o relógio reforça visualmente.

---

## PASSO 5 — LIGAS (multi-seleção)

**Visual:** avatar segurando dinheiro + joinha.
**Pergunta:** "Você costuma apostar em jogos de quais ligas?"
**Formato:** checkbox (múltipla escolha) + botão.
**Opções:**

- Brasileirão
- Premier/La Liga/Série A
- Champions/Libertadores
- Todas as Ligas
  **CTA:** `Continuar`

**Job:** aumentar engajamento/investimento (lead já escolhe "seus" times/ligas) e personalizar a percepção de que a IA vai analisar o que ELE aposta. Conecta com o passo 9 ("os 50 jogos anteriores dos times que você escolher").

---

## PASSO 6 — URGÊNCIA NA DECISÃO

**Pergunta:** "Quanto tempo você tem pra decidir uma entrada quando vê um jogo interessante começando?"
**Opções (radio, com emoji):**

- 🏃 Segundos (tô na rua)
- ⏳ Poucos minutos
- 🕐 Meia hora no máximo
- 🧘 Tenho tempo de sobra

**Job:** dramatizar a escassez de tempo de outro ângulo (velocidade da decisão). "Tô na rua" usa linguagem nativa. Quase todo lead do ICP escolhe segundos/poucos minutos → reforça que precisa de algo pronto.

---

## PASSO 7 — FRUSTRAÇÃO POR FALTA DE DADOS

**Pergunta:** "Você já ficou frustrado porque não tinha os dados certos na hora de uma entrada?"
**Opções (radio, com emoji):**

- 😡 Sim, isso me irrita muito
- 😭 Sim, já senti isso
- 😟 As vezes
- 😅 Não costumo sentir isso

**Job:** pico emocional de frustração antes do primeiro alívio. Ataca o vilão "dado bruto / decidir sozinho". Prepara a entrada do mecanismo.

---

## PASSO 8 — PRIMEIRO BEAT EXPLICATIVO + MICRO-VALIDAÇÃO ⭐

**Visual:** caixa verde de destaque (alívio).
**Caixa verde (verbatim):** "**Não precisa entender de futebol para usar o Premier.** Com apenas um botão o sistema já te entrega as entradas filtradas e a tip pronta."
**Pergunta:** "Isso resolve pra você?"
**Opções (radio):**

- Sim, ajudaria muito
- Parece bom
- Quero ver funcionar primeiro

**Job:** DESARMA a objeção "não entendo de futebol" e converte em força. Padrão de "explicação → micro-pergunta de validação" — **este é exatamente o padrão que a v2 quer amplificar** (micro-feedback após resposta). Modelo a replicar.

---

## PASSO 9 — MECANISMO + REASON WHY

**Headline (com fundo destacado/marca-texto):** "É por isso que nós garantimos uma assertividade **Absurda!**"
**Caixa azul (verbatim):**

- Título: "O Premier não manda palpites, ele entrega previsões."
- "Antes de te enviar qualquer tip, ele cruza dados do **SofaScore**, **FootyStats** e **Radar Esportivo**, analisando **os 50 jogos anteriores** dos times que você escolher."
- "💥 No final, sobra **apenas a tip que ele tem CERTEZA que vai bater.**"
- "📊 Inteligência de ponta."
- "🌍 Precisão de verdade."
- "💰 Resultado na sua mão."
  **CTA:** `Continuar`

**Job:** entregar MECANISMO (cruzamento de dados) + REASON WHY (50 jogos, fontes nomeadas) pra justificar a promessa de +97%. "Não manda palpites, entrega previsões" é a virada conceitual.

> ⚠️ NOTA DE CONSISTÊNCIA: o funil cita SofaScore/FootyStats/Radar Esportivo. O material do projeto cita "+50 sites" e Flashscore/R10 Score. Decidir qual versão padronizar na v2.

---

## PASSO 10 — ANCORAGEM DE PREÇO

**Visual:** avatar deitado na cama com máscara de dormir estampada com "$", segurando celular que mostra o app PREMIERFC com botão "Adicionar Tip".
**Pergunta:** "Quanto vale, por mês, acordar todo dia com todos os jogos da rodada analisados e as tips prontas?"
**Opções (radio):**

- "Pra um app que gera lucro instantâneo, pagaria sem pensar duas vezes mais de R$100,00."
- "Uns R$80,00 se realmente entregar o que promete, vale tranquilo esse valor."
- "Pagaria o mínimo pois no momento preciso economizar"

**Job:** ANCORAGEM. O próprio lead verbaliza um valor (80-100+), de modo que o preço final (R$37) pareça pechincha. Imagem vende o sonho do "lucro no automático/acordar com tudo pronto".

---

## PASSO 11 — MAIOR PROBLEMA (última qualificação)

**Pergunta:** "Qual o seu maior problema com apostas hoje?"
**Opções (radio):**

- Não tenho tempo pra analisar
- Não confio nas fontes
- Não entendo de estatísticas
- Perco mais que ganho

**Job:** capturar a dor-mãe pra reforço no diagnóstico seguinte. Cada opção mapeia uma das 4 objeções reais do ICP.

---

## PASSO 12 — PROCESSAMENTO (loading)

**Visual:** barra de loading animada.
**Copy:** "Carregando... 73%" / "Estamos processando suas respostas!"

**Job:** beat psicológico clássico de quiz — cria percepção de cálculo/personalização e aumenta valor percebido do diagnóstico que vem a seguir. Aumenta sunk cost.

---

## PASSO 13 — DIAGNÓSTICO PERSONALIZADO (gráfico)

**Título:** "📊 Nível de acertos: Baixo"
**Gráfico:** curva ascendente. Ponto "Suas Apostas" ancorado em **Iniciante (0)**; ponto "Objetivo" no topo em **Avançado (100)**. Eixo X: Iniciante / Intermediário / Avançado. Eixo Y: 0–100.
**Caixa vermelha (verbatim):** "🔴 **Seu nível de acertos está abaixo do que você precisa para poder lucrar de verdade...** Mas isso está prestes a mudar!"
**Caixa verde (verbatim):** "💰 Para alcançar os resultados que deseja, você deveria estar **no nível avançado, acertando de forma consistente e lucrando de verdade.**"
**CTA:** `Continuar`

**Job:** entregar o "resultado" do quiz como um GAP visual (onde você está × onde devia estar). Cria tensão que só o produto resolve. É o ponto de virada do quiz pro pitch.

---

## PASSO 14 — AGITAÇÃO + MICRO-COMPROMISSO

**Pill vermelha:** "IMPORTANTE!"
**Copy (verbatim):**

- "Você está sustentando uma casa de apostas e nem sabe disso..."
- "A verdade é simples:"
- "Você **aposta na esperança** e não nos **dados!**"
- "E esperança **não paga boleto.**"
- "Esperança **não multiplica banca.**"
- "Esperança **não ganha nada** — só alimenta o ego até vir o próximo **red.**"
- "Se você **não estiver disposto** a seguir **à risca** algo que pode **mudar sua vida,** nem o Premier— que é literalmente uma IA feita **pra te dar lucro** — vai conseguir te salvar."
  **CTA:** `VOU SEGUIR A RISCA E QUERO LUCRAR`

**Job:** agitar a dor (esperança vs dados) e extrair MICRO-COMPROMISSO verbal pelo texto do botão. O lead "assina embaixo" antes do pitch. Linguagem nativa forte (banca, red, boleto).

---

## PASSO 15 — REFRAME DE INVESTIMENTO + PROVA SOCIAL

**Headline:** "Você investe no lugar errado e nem percebe…"
**Copy (verbatim):**

- "Você tem coragem de colocar **500 reais** numa banca e apostar **no escuro**, sabendo que a chance de perder é enorme…"
- "Mas não tem coragem de investir em ferramentas que podem literalmente virar o jogo pra você."
- "Com o Premier, até uma banca de **10 reais** pode virar **284 reais no mesmo dia.**"
- "A vida é feita de escolhas:"
- "ou você continua queimando dinheiro, ou escolhe **finalmente lucrar.**"
  **Prova social (print de WhatsApp):**
- Mensagens: "Tmj papai" / "Bom dia guerreiro" / "Cara na primeira já deu bom" / "Acordei hj, fui olhar o aplicativo pra ver as boa de hj, já tava era com um green"
- Bilhete BETesporte: Cupom #117270916 — **Ganho** — Data 15/04/2025 13:24:29 — Jogos: 7 — Cotação: 28.45 — **R$ 10,00 → R$ 284,50** — Retorno R$ 284,50. Entradas visíveis: Aston Villa FC vs Paris Saint-Germain FC "MAIS DE 1.5" (1.75); Borussia Dortmund vs FC Barcelona "CASA" (1.8...).
  **CTA:** `Quero me tornar Lucrativo`

**Job:** reframe de "gasto" pra "investimento" + prova concreta (print real, valor realista R$10→R$284) que desarma a objeção de scam e de "não tenho dinheiro pra arriscar".

---

## PASSO 16 — FUTURE-PACING EMOCIONAL

**Headline:** "Quero que você sinta o que é ter o poder do Premier nas mãos."
**Copy (verbatim):**

- "Imagine o seguinte:"
- "Você chega em casa à noite, joga a mochila no sofá e encara a **pilha de contas** em cima da mesa. **Aluguel, luz, cartão, mercado** que ainda nem foi feito..."
- "E, ali, surge aquele sentimento ruim, de que por mais que **se mate de trabalhar**, parece que você está **travado**, preso a **contas e obrigações** que não param de chegar.."
- "A maioria das pessoas pararia aí, sem saída."
- "**Mas você não.**"
- "Você **abre o Premier**, aperta no botão adicionar tip, e já tem em **mãos** uma tip de **alta probabilidade**, construída com base em **dados reais, não em sorte.**"
- "**Você executa.**"
- "E naquele instante, entende que o verdadeiro poder não é ganhar — é **ter escolha**."
- "O Premier te dá exatamente isso: **Quando se tem o Premier,** você não só consegue garantir o seu conforto, mas o conforto de **quem você ama!**"
- "Porque no fim das contas, não se trata apenas de apostas."
- "Se trata de **ter o controle da sua própria vida**."
  **CTA:** `Continuar`

**Job:** future-pacing em primeira pessoa, ancorado em dor financeira real do ICP (contas, família). Liga produto a identidade/controle de vida, não só a aposta. É o pico emocional antes da oferta.

> NOTA DE FLUXO: aqui descreve corretamente "abre o Premier, aperta no botão adicionar tip" (alinhado à tese de praticidade). Contrasta com o "copiar e colar" do passo 1.

---

## PASSO 17 — OFERTA + PROVAS + CHECKOUT

**Bloco "premiação":**

- "🎉 VOCÊ FOI PREMIADO:"
- "Ative o **Premiere** e receba até **R$200,00 de bônus** para testar o aplicativo nas suas primeiras apostas!"

**Comparação antes/depois (dois cards):**

- "Este é você **sem** o Premier" → avatar chorando, slider vermelho → tag: "Apostas impulsivas, falta de controle e perda de banca"
- "Este é você **com** o Premier" → avatar comemorando, slider verde → tag: "Lucro constante, alavancagem segura, liberdade e conforto"

**Bloco de provas:**

- "Acredite em provas"
- "Veja quem já está lucrando com o **Premier todos os dias.**"
- Carrossel (3 slides) de prints de WhatsApp com prova social + domínio betesporte.bet.br aparecendo.

**Bloco de oferta/checkout:**

- Timer de escassez: "AS VAGAS EXPIRAM EM: 05:43" (countdown)
- "🔥 Última Chance: Pegue Seu Acesso Com **80% de Desconto!**"
- Produto: "Premier FC — De R$ 197,00 por **R$ 37,00**"
- CTA: `QUERO O PREMIER`
- Formas de pagamento: Visa, Mastercard, Amex, Diners, Elo, Boleto, Pix
- Garantia: "⚠️ ATENÇÃO! Se você entrar no Premier e não conseguir pelo menos **triplicar sua banca**... Vamos devolver **cada centavo** que você pagou. É **100% sem risco** para você! 💯"
- Selo: "🛡️ Garantia Total de 30 Dias" + badge "GARANTIA 30 DIAS"

**Job:** fechar com (1) bônus, (2) contraste visual dor×prazer, (3) prova social em volume, (4) escassez/urgência, (5) ancoragem de desconto (197→37), (6) reversão de risco (garantia/reembolso). Stack clássico de checkout de oferta.

> ⚠️ PENDÊNCIA DE MARCA: o título escreve "Premiere" (com E). A regra do projeto é PREMIER FC, sem E. Corrigir na v2.

---

## DNA A PRESERVAR NA v2 (o que faz converter)

1. **Quiz que instala dor antes de vender** — qualificação não é só segmentação, é agitação progressiva (tempo → dados → perda).
2. **Beat explicativo + micro-validação** (passo 8) — explicar e logo perguntar "isso resolve pra você?". É o coração da retenção que a v2 quer multiplicar.
3. **Mecanismo nomeado + reason why** (passo 9) — fontes específicas, "50 jogos", "não é palpite, é previsão".
4. **Auto-ancoragem de preço** (passo 10) — lead fala o valor antes de ver o preço.
5. **Loading + diagnóstico com gráfico** (passos 12-13) — personalização percebida + gap visual.
6. **Micro-compromisso no texto do botão** (passo 14).
7. **Prova realista** — R$10→R$284, print de WhatsApp, linguagem de apostador. Nada de "ganhei 10 mil em 1 dia".
8. **Future-pacing em dor financeira de família** (passo 16).
9. **Stack de fechamento completo** (passo 17).

## O QUE A v2 QUER MELHORAR (problema declarado pelo operador)

- Textos longos em passos isolados (passos 14, 15, 16 são blocões de leitura) **matam retenção até o pitch**.
- Objetivo v2: **quebrar copy longa em formato de quiz interativo**, com **micro-feedback a cada resposta** e **parte explicativa pós-resposta** mais digerível — mantendo a mensagem/copy validada, só mudando a EMBALAGEM (UX/UI moderna e mastigável).

## PENDÊNCIAS / DECISÕES PRA v2

1. "Premiere" (com E) no passo 17 → corrigir pra PREMIER FC.
2. "Copiar e colar" no passo 1 vs "aposta dentro do app" → alinhar mensagem com a tese de praticidade.
3. SofaScore/FootyStats/Radar Esportivo (funil) vs +50 sites/Flashscore/R10 (material do projeto) → padronizar fontes citadas.
4. Carrossel de provas do passo 17 não foi transcrito print a print (são imagens) — se precisar do conteúdo exato de cada slide, dá pra voltar e capturar.
5. Valores de prova (R$10→R$284, +97%, R$200 bônus, 197→37) são os que estão no ar hoje — confirmar se permanecem na v2.

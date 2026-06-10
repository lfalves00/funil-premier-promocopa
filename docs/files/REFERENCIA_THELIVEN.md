# REFERÊNCIA — THELIVEN / LIVEN (outro nicho: bem-estar/saúde mental)

> Registro do funil capturado via navegação real.
> URL base: https://quiz.theliven.com/pt/8322_orm5n/
> Operador: Chesmint Limited (Limassol, Cyprus) · pagamento via EBANX (localizado BR, preços em R$).
> Caminho usado: Masculino, 35-44, perfil com cansaço/sobrecarga/ansiedade/insegurança.
> **Nicho diferente (saúde mental/TCC), NÃO apostas.** Por isso este doc foca em **MECÂNICA DE UX, padrões de feedback page, ritmo e fluidez** — não na copy (que não se transfere). É a referência-MÁXIMA do projeto: o quiz de quiz-funnel mais escalado do mundo.

---

## POR QUE ESSA É A REFERÊNCIA-ALVO

O Liven resolve o problema central da v2 (reter o lead num quiz longo sem cansar) com uma caixa de ferramentas de UX que nem o Premier nem a AIstats têm:

1. **Promessa de brevidade no topo** ("Quiz de 3 minutos") + **contador "X / 26"** — o lead sempre sabe quanto falta. Reduz abandono.
2. **Formatos de resposta que alternam** — radio, escala Likert com polegares, multi-seleção, escala emoji. A variação física da interação quebra a monotonia que mata quizzes longos.
3. **Ícones 3D lúdicos em cada opção** — toda alternativa tem um emoji/ícone 3D animado. Leveza visual constante.
4. **Interstitials de autoridade e prova social intercalados** — Harvard/Oxford/Cambridge, especialista nomeado com foto, "2.5M pessoas", parede de microdepoimentos flutuantes.
5. **Loading que VIRA quiz** — durante o processamento, modais de micro-pergunta aparecem ("Você tem tendência a terminar o que começa?"). O lead nunca fica parado vendo barra carregar; ele continua respondendo. **Sacada de ouro.**
6. **Diagnóstico personalizado rico** — medidor (gauge) "Nível de efeitos negativos: Alto" + cards puxando as respostas do quiz + alerta dos sintomas.
7. **Projeções temporais datadas** — gráficos "Hoje → Após usar Liven" e "Junho → Agosto 2026" com a data real calculada.
8. **Personalização nominal** — usa o primeiro nome do lead na tela de plano pronto ("Guilherme, seu plano está pronto").
9. **Transições suaves** entre todas as telas (slide/fade), sensação de app nativo e não de formulário web.
10. **Honestidade que aumenta confiança** — disclaimers ("não substitui diagnóstico profissional", "gráfico meramente ilustrativo", "imagens e nomes são gerados para proteger a privacidade").

---

## FLUXO COMPLETO (com foco no que é transferível)

### ENTRADA

**Tela 1 — Split por gênero**
Logo + selo "🌱 Quiz de 3 minutos" + headline "Um plano personalizado de gerenciamento do bem-estar". Dois cards-foto grandes: **Masculino / Feminino** (com chevron). Legal embaixo.
→ _Transferível:_ abrir com escolha binária de baixa fricção que já compromete + selo de duração que promete brevidade.

**Tela 2 — Idade**
"Qual a sua idade?" + sub "Utilizamos a sua idade apenas para personalizar o seu plano". Faixas 18-24 / 25-34 / 35-44 / 45-54 / 55-64 / 65+.
→ _Nota:_ o Premier copiou quase ao pé da letra esse subtexto. Padrão validado.

**Tela 3 — Enquadramento emocional + disclaimer** ⭐
Imagem de mãos se encontrando. "Bem-vindo. Você está no lugar certo." + "Sugerimos que encare este questionário como um momento de **reflexão honesta**." + disclaimer responsável (não substitui tratamento).
→ _Transferível:_ setar o contrato emocional antes do quiz ("encare como reflexão honesta" = pede sinceridade = aumenta investimento). Disclaimer constrói confiança.

### QUIZ (contador 1→26)

A barra de progresso + contador "X / 26" aparece a partir daqui. Tipos de pergunta que se alternam:

**Formato A — Radio com ícone 3D** (Q1, Q4, Q5, Q6, Q11, Q12, Q13, Q14, Q15, Q17, Q18, Q25, Q26)
Exemplos: "Com que frequência você sente cansaço mesmo depois de descansar?" · "Você costuma deixar tudo para a última hora?" · "Com que frequência sente preocupação ou sobrecarga?" · "Quando foi a última vez que sentiu empolgação?". Cada opção com emoji 3D (⭐/❓/🚫). Auto-avança ao clicar.

**Formato B — Escala Likert com polegares** (Q7, Q8, Q9) ⭐
Afirmação no topo ("Acho difícil expressar emoções" / "Muitas vezes me sinto sobrecarregado") + 5 botões: ✗✗ Discordo totalmente → 👎 → ❓ → 👍 → 👍✨ Concordo totalmente.
→ _Transferível:_ mudar o MODO de responder no meio do quiz reduz fadiga. Likert visual é rápido e divertido.

**Formato C — Multi-seleção com "Continuar"** (Q16, Q19, Q20, Q22, Q24)
"Marque todas as opções que se aplicam". Ex.: "Há aspectos do seu bem-estar que gostaria de abordar?" (energia baixa, exaustão, pensamento excessivo...) · "Você tem algum hábito que gostaria de abandonar?" · "Quais aspectos gostaria de desenvolver com o plano?". Botão Continuar fixo, desabilitado até marcar.
→ _Transferível:_ multi-seleção pra coletar dores/objetivos que depois reaparecem na personalização.

### INTERSTITIALS INTERCALADOS (o respiro entre blocos)

**Autoridade acadêmica** — logos **HARVARD / OXFORD / CAMBRIDGE** + "A Liven foi desenvolvida com base em práticas psicológicas fundamentadas em evidências / décadas de pesquisas."
→ _Transferível:_ emprestar credibilidade de instituições/fontes reconhecidas (a AIstats faz o mesmo com citações). Pra v2: equivalente seria fonte de dados/estatística reconhecida.

**Mecanismo + especialista nomeado** ⭐ — ilustração do cérebro com triângulo da TCC (Pensamentos/Comportamento/Sentimentos) + card "✓ Revisado por especialista — Tara Passaretti, Profissional de saúde mental licenciado" (com foto) + tese do método.
→ _Transferível:_ apresentar o MECANISMO do produto com endosso humano nomeado e foto. Pra v2: "revisado por [analista]" / explicação do método da IA.

**Prova social em volume** — bolhas flutuantes com avatares + microdepoimentos ("Adorei como foi simples", "Abriu meus olhos", "Estou me sentindo esperançoso") + "Junte-se a mais de 2.500.000 pessoas".
→ _Transferível:_ parede de microprovas animada > bloco de texto de depoimento.

### MICRO-COMPROMISSO

**Meta diária** (tela 26) — "Estabeleça sua meta diária — quanto tempo gostaria de dedicar por dia?" 5 / 10 / 15 / 20 min/dia.
→ _Transferível:_ micro-compromisso estilo Duolingo. O lead "promete" um hábito antes de comprar.

### CAPTURA

**Email gate** — "Insira seu e-mail para acessar seu Resumo Pessoal" + nota de privacidade. (Campo vazio; gate no pico de valor percebido.)

**Nome** — "Qual o seu primeiro nome? Insira seu nome para receber seu plano."
→ _Transferível:_ capturar o nome pra personalizar a tela de resultado e o paywall.

### RESULTADO / DIAGNÓSTICO ⭐⭐

**Resumo do perfil** — tag "Nível de efeitos negativos: **Alto**" + foto (combinando com gênero) + **medidor (gauge)** apontando Médio→Alto numa escala Baixo/Normal/Médio/Alto ("Seu nível") + caixa de alerta vermelha com os sintomas + **cards puxando as respostas**: Dificuldade principal (Energia baixa) · Período desafiador (Alguns anos) · Gatilho (Sono) · Nível de energia (Baixa).
→ _Transferível:_ diagnóstico que MOSTRA as respostas do lead de volta, com medidor visual de gravidade. Muito mais rico que o gráfico simples do Premier.

**Projeção temporal datada** — gráfico de barras subindo de **JUNHO (vermelho) → AGOSTO (verde)** com marcador "Objetivo" + "esperamos que você melhore seu bem-estar até **agosto 2026**" + disclaimer "gráfico meramente ilustrativo".
→ _Transferível:_ projeção com DATA real calculada cria meta tangível.

### LOADING QUE VIRA QUIZ ⭐⭐⭐

**"Criando seu plano personalizado..."** com barra multi-etapas ("Objetivos ✓ → Áreas de crescimento ✓ → Escolhendo conteúdo → Conteúdo ✓"). Durante a espera:

- Depoimentos estilo **Trustpilot 5★** rodando (Brian Ross, Patrick Naughton...).
- **Modais de micro-pergunta interrompem o loading**: "Você tem tendência a terminar o que começa?" / "Você já conhece o hábito de registrar sentimentos em um diário?" / "Você quer aprender a criar hábitos saudáveis?" (Não/Sim).
  → _Transferível:_ **transformar tempo morto de loading em engajamento ativo.** O lead nunca fica só esperando — responde micro-perguntas que (a) mantêm atenção, (b) arrancam micro-compromissos, (c) preparam features do produto. Esse é provavelmente o maior aprendizado isolado pra v2.

**Plano pronto** — gráfico de linha "Seu nível de bem-estar" de "Hoje" (semana 1) a "Após usar Liven" (semana 4), **com o nome**: "Guilherme, Seu Plano pessoal... está pronto!".

### PAYWALL (`/checkout`)

- Barra fixa topo: logo + "OBTER MEU PLANO".
- **Comparativo Antes/Depois com fotos realistas:**
  - "Agora" — homem abatido: Energia Baixo · Bem-estar Fraco (barra vermelha) · Autoestima Baixo (slider vermelho).
  - "Seu objetivo" — homem feliz: Energia Alto · Bem-estar Forte (barras verdes) · Autoestima Alto (slider verde).
- "Seu plano personalizado está pronto!" + cards (Dificuldade principal: Energia baixa · Objetivo: Força de vontade).
- **Planos (3 tiers, preço por dia, em R$):**
  - TESTE DE 7 DIAS — R$ 39,20 — **R$ 5,60/dia**
  - PLANO DE 4 SEMANAS (**Mais popular**) — R$ 97,03 — **R$ 3,23/dia**
  - PLANO DE 12 SEMANAS — R$ 195,99 — **R$ 2,17/dia**
- **Assinatura recorrente:** "Ao clicar em OBTER MEU PLANO, você concorda com renovação automática... primeiro mês R$97,03, depois R$97,03/mês. Cancele pelo app ou e-mail."
- Lista "Nossos objetivos" (acorde energizado, livre-se da sobrecarga, etc.) + "Vencedora do Best Mobile App Award de 2025" + FAQ (4 perguntas que tratam objeções: "E se eu não tiver força de vontade?", "E se eu tiver muitas distrações?", "E se eu já tentei outras ferramentas?").
- Depoimentos completos (Brian Ross, Selactive, Patrick Naughton).
- **Disclosure honesto:** "Imagens, nomes e idades são gerados para proteger a privacidade de quem usa o app" (os antes/depois e depoimentos são fabricados/IA, declarado abertamente).
- Garantia de reembolso de 30 dias.
- Pagamento via EBANX. Empresa: Chesmint Limited, Cyprus.

---

## OS 10 PADRÕES DE UX PRA ROUBAR PRA v2 (priorizados)

1. **Loading que vira quiz** — modais de micro-pergunta + depoimentos rotativos durante o processamento. (maior impacto em retenção)
2. **Contador "X de N" + selo "Quiz de 3 min"** no topo — expectativa clara reduz abandono.
3. **Alternar formato de resposta** (radio / Likert polegar / multi-seleção / escala emoji) pra quebrar monotonia.
4. **Diagnóstico com medidor visual + cards que devolvem as respostas** do lead.
5. **Interstitials de autoridade** (instituições/método/especialista nomeado com foto) intercalados entre blocos de pergunta.
6. **Projeção temporal datada** (gráfico Hoje→data futura real).
7. **Personalização nominal** ("[Nome], seu plano está pronto").
8. **Micro-compromisso de meta** (estilo Duolingo) antes do pitch.
9. **Ícones 3D lúdicos** em toda opção + transições suaves (sensação de app, não de form).
10. **Enquadramento emocional na entrada** ("encare como reflexão honesta") + disclaimers honestos que constroem confiança.

## O QUE NÃO TRANSFERE / CUIDADO

- **Copy e tom** são de saúde mental/TCC — não usar literal pro nicho de aposta. O que se transfere é o ESQUELETO de UX, não as palavras.
- **Modelo de assinatura recorrente** (igual AIstats) — o Premier usa compra única, que é melhor pro lead C/D brasileiro. Manter compra única.
- **Fotos/depoimentos gerados por IA** — o Liven declara abertamente. Pro Premier, a prova nativa (print de WhatsApp + bilhete BETesporte real) é mais crível pro lead BR e deve ser mantida.
- O Liven é "limpo/clínico" no visual; o Premier precisa manter o **calor de apostador BR** (avatar, gírias). v2 = UX do Liven + alma do Premier.

## PENDÊNCIAS / NOTAS

1. Não transcrevi verbatim todas as 26 perguntas (algumas similares de sintoma); registrei os formatos e as representativas. Se precisar do banco completo de perguntas, dá pra voltar.
2. Preços em R$ são os servidos hoje na geo BR; servem de referência de ESTRUTURA (3 tiers, por dia, trial), não de valor pro Premier.
3. As 3 perguntas-modal do loading foram capturadas; pode haver outras dependendo do caminho de respostas.

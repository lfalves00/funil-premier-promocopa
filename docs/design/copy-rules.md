---
title: Regras de copy — funil PREMIER FC
priority: highest
applies_to: [headlines, subtitles, opções, feedback pages, CTAs, FAQ, qualquer texto visível]
---

# Regras de copy — funil PREMIER FC v3+

> Estas regras valem pra **qualquer texto visível ao lead**. Não valem para comentários de código ou textos internos da equipe.

## 1. ❌ Nada de em dash (`—`)

**Regra absoluta:** nenhum em dash em copy visível. Em qualquer headline, subtitle, opção, body, CTA, FAQ, label.

**Por quê:**

- Em dash é o sinal mais claro de texto gerado por IA. Leads com mais nível de consciência identificam na hora e a percepção de qualidade despenca.
- Vírgula, ponto, dois-pontos ou ponto-e-vírgula fazem o mesmo trabalho semântico.

**Substitutos:**
| Em vez de | Use |
|---|---|
| `Pra começar — qual a sua idade?` | `Pra começar, qual a sua idade?` |
| `Honestidade total — só você lê isso.` | `Honestidade total. Só você lê isso.` |
| `Simples — uma entrada por vez` | `Simples, uma entrada por vez` |
| `Acesso vitalício — compra única` | `Acesso vitalício · compra única` |

Caso o em dash sinalize **separador de metadado** (ex: nome · cidade, item · qualificador), trocar por **interpunto `·`**.

## 2. ✅ Tom

- Apostador brasileiro nativo. Gírias permitidas (banca, tip, red, green, tô na rua).
- 2ª pessoa do singular informal. Sem "você concorda?". Direto.
- Nada de "vamos juntos", "jornada", "transformação". Tom de boteco, não de coach.

## 3. ✅ Marca

- Sempre **PREMIER FC** (caixa alta, sem acento). Nunca "Premiere", nunca "premier fc".
- Casa parceira: sempre **EsportivaBet**. Nunca "BETesporte" (descontinuado).
- Aposta acontece **dentro do app**. Nunca "copiar e colar odd", nunca "abrir outro app".

## 4. ✅ Números

- "até 97% de precisão" (não "+97%").
- Preço sempre `R$ 37,90` (não `R$ 37` nem `R$37,90`).
- Bônus parceiro entra como **disclaimer**, não headline.
- Sem promessa de "triplicar banca".

## 5. ✅ Fontes citadas

Quando citar dado externo, atribuir a fonte BR reconhecida pelo lead via `DisclaimerCard`:

- **Datafolha** (pesquisa de opinião)
- **Folha de S.Paulo** (jornalismo)
- **UOL Apostas** (análise de mercado)
- **USP / UFMG** (acadêmico)
- **Globo Esporte / Lance! / Placar** (cobertura esportiva)

Tudo via `<DisclaimerCard source="..." year={...} context="..." kind="..." />`.

## 6. ✅ Subtitles

- Curtos. 1 linha máxima.
- Em pergunta multi-seleção: só `"Pode marcar mais de um."` / `"Pode marcar mais de uma."`
- Se não acrescentar nada, **não usar subtitle.** Cada palavra adicional precisa pagar o seu lugar.

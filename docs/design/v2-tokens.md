---
title: Design Tokens — Premier FC v2 (lock)
source: chat 2026-06-03
priority: highest
applies_to: [globals.css, layout.tsx, todos os componentes do funil]
---

# Design Tokens — Premier FC v2 (LIGHT MODE)

> **Tese:** o light mode da v2 é o **navy azulado nativo do Premier invertido**.
> Não puxar verde/cinza dos benchmarks (Liven/AIstats) — o azul é a assinatura do Premier.
> Fundo = navy clareado. Texto = navy escuro. Muted = slate azulado nativo. Verde de marca = único acento.

---

## Paleta

### Verdes de marca (acento — único acento do design)

| Token                | Hex       | Uso                                                     |
| -------------------- | --------- | ------------------------------------------------------- |
| `--pfc-green-cta`    | `#16A34A` | CTA / botão primário (calibrado pra contraste no claro) |
| `--pfc-green-accent` | `#22C55E` | Seleção / sucesso / destaque / borda do estado ativo    |
| `--pfc-green-neon`   | `#00C766` | Números / preço (neon adaptado, sem glow forte)         |

### Fundos (base AZUL — derivada do navy original `#19202E` / `#060D1E`)

| Token               | Hex       | Uso                                                |
| ------------------- | --------- | -------------------------------------------------- |
| `--pfc-bg`          | `#F1F5FA` | Fundo principal (off-white azulado, navy clareado) |
| `--pfc-surface`     | `#FFFFFF` | Cards / superfícies                                |
| `--pfc-surface-alt` | `#E7EEF6` | Fundo de seção alternado / card aninhado           |
| `--pfc-info`        | `#DCE6F2` | Caixa de info / destaque neutro                    |

### Texto (slate azulado — o `#94A3B8` nativo, escurecido pro claro)

| Token                   | Hex       | Uso                                                                            |
| ----------------------- | --------- | ------------------------------------------------------------------------------ |
| `--pfc-ink`             | `#0F1B2E` | Texto título (navy escuro, espelha o `#060D1E` em modo claro)                  |
| `--pfc-ink-body`        | `#33415A` | Texto corpo                                                                    |
| `--pfc-ink-muted`       | `#64748B` | Texto secundário / muted (slate-500, par direto do `#94A3B8` nativo)           |
| `--pfc-ink-placeholder` | `#94A3B8` | Placeholder / desabilitado (o próprio muted do dark vira placeholder no light) |

### Bordas e divisores

| Token                   | Hex                               | Uso                                           |
| ----------------------- | --------------------------------- | --------------------------------------------- |
| `--pfc-border`          | `#D5E0EE`                         | Borda padrão de card / input (azulada)        |
| `--pfc-border-selected` | `rgba(34, 197, 94, .40)`          | Borda da opção selecionada (acento verde 40%) |
| `--pfc-shadow-soft`     | `0 1px 2px rgba(15, 27, 46, .06)` | Sombra suave de card                          |

### Sinalização

| Token               | Hex       | Uso                                                    |
| ------------------- | --------- | ------------------------------------------------------ |
| `--pfc-amber`       | `#F0B429` | Dourado/âmbar pra urgência / timer (nativo do Premier) |
| `--pfc-positive-50` | `#E8F7EE` | Verde-50 (feedback positivo)                           |
| `--pfc-danger-50`   | `#FBECEC` | Vermelho-50 (caixa de dor / alerta)                    |
| `--pfc-danger-500`  | `#C0392B` | Vermelho-500 (texto / borda de alerta)                 |

---

## Tipografia

- **Família única:** `Inter` (via `next/font/google`).
- **Pesos:** 400 (corpo) e 600 (títulos).
- **Heading base:** 28px / line-height ~1.2 (mobile-first; escalar com clamp em desktop).
- **Body base:** 16px / line-height ~1.5.

---

## Geometria

- **Radius padrão (cards/inputs):** `14px`
- **Radius pílula (CTA):** `20px`
- **Espaçamento mobile:** 16px / 24px (gap entre seções)
- **Largura máxima de conteúdo:** ~480px no mobile, 560–640px no desktop
- **Layout:** single-column, mobile-first, muito whitespace

---

## Componentes-base (10) — do §4.4 do DIRETRIZES + raspadinha

| Componente            | Propósito                                     | Notas                                                                  |
| --------------------- | --------------------------------------------- | ---------------------------------------------------------------------- |
| `ProgressBar`         | Linear no topo + contador "X de N"            | Verde `#16A34A`, 4-6px de altura, sticky no topo                       |
| `OptionCard`          | Radio com ícone + label                       | Borda padrão `#D5E0EE` → selecionado borda verde 40% + check `#22C55E` |
| `LikertScale`         | 5 polegares (formato alternativo)             | Variação física pra quebrar monotonia                                  |
| `MultiSelectList`     | Checkbox + botão "Continuar" fixo             | Continuar habilita ao marcar ≥1                                        |
| `FeedbackPage`        | Template [IMG] + headline + 1-3 linhas + CTA  | Curtíssimo (padrão AIstats)                                            |
| `GaugeMeter`          | Medidor "Nível de acertos" Baixo→Alto         | Resultado/diagnóstico (estilo Liven)                                   |
| `ProjectionChart`     | Linha/barra Hoje→Data futura                  | Recharts, datada                                                       |
| `ProofCard`           | Print WhatsApp + bilhete EsportivaBet         | Placeholder de imagem agora                                            |
| `OfferBlock`          | Timer + antes/depois + preço + garantia + CTA | R$ 197 → **R$ 37,90** vitalício, bônus como disclaimer                 |
| `LoadingWithModals`   | Barra multi-etapa + modais de micro-pergunta  | Loading-que-vira-quiz (Liven)                                          |
| `ScratchCard` (extra) | Raspadinha gamificada de desconto             | Entra na v1, antes da oferta                                           |

---

## Regras de aplicação (lock)

1. **Único acento = verde de marca.** Tudo o mais é neutro azul.
2. **CTA primário** = pílula (`radius 20px`), verde `#16A34A`, texto branco, leve brilho da cor.
3. **Estado selecionado** = borda `#22C55E` 40% + check `#22C55E`.
4. **Cards** = `#FFFFFF`, `radius 14px`, sombra suave `0 1px 2px rgba(15,27,46,.06)` ou flat.
5. **Texto** = nunca preto puro. Título `#0F1B2E`, corpo `#33415A`, muted `#64748B`.
6. **Fundo** = `#F1F5FA`. Nunca branco puro como fundo da page.
7. **Imagens** = sempre `[IMG: descrição — proporção]` placeholder. Sem arte agora.
8. **Marca** = sempre **PREMIER FC** (nunca "Premiere"). Casa = sempre **EsportivaBet** (nunca BETesporte).

---

## Logos (em `public/brand/`)

| Arquivo               | Uso                                                               |
| --------------------- | ----------------------------------------------------------------- |
| `premier-logo.png`    | Logo horizontal "P FC" — usar no topo (passo 1, header constante) |
| `premier-favicon.png` | Favicon hexagonal — `app/icon.png` do Next                        |

---

## Decisões §9 — registro final

| Pendência §9      | Decisão                                                                                                | Travada em |
| ----------------- | ------------------------------------------------------------------------------------------------------ | ---------- |
| Preço final       | **R$ 37,90** (197 → 37,90)                                                                             | 2026-06-03 |
| Hex verde Premier | `#16A34A` CTA / `#22C55E` accent / `#00C766` neon (números)                                            | 2026-06-03 |
| Fontes de dados   | "+50 fontes incluindo SofaScore, Flashscore e Radar Esportivo"                                         | 2026-06-03 |
| Tipografia        | Inter (next/font, 400/600)                                                                             | 2026-06-03 |
| Raspadinha        | Entra na v1, antes da oferta                                                                           | 2026-06-03 |
| Captura de lead   | **Só email**, após diagnóstico                                                                         | 2026-06-03 |
| Provas/valores    | até 97% precisão / placeholders / bônus como disclaimer / sem "triplicar banca" / 30d garantia mantida | 2026-06-03 |

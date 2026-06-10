@AGENTS.md
@docs/README.md
@docs/files/DIRETRIZES_V2.md
@docs/design/copy-rules.md

# Sobre este projeto

Funil interativo / quiz v2 para o **PREMIER FC** (app de previsões esportivas).
Stack: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4 + shadcn/ui (radix-nova).
Estilo de funil: DTC interativo no padrão Liven + AIstats + Noom + Rise.

## Antes de codar qualquer coisa do funil

1. **`docs/files/DIRETRIZES_V2.md` é o documento mestre** — leia/respeite §2 (regras duras) e §6 (arquitetura tela a tela). Já está auto-incluído acima.
2. Os 3 references — `FUNIL_ATUAL_PREMIER.md`, `REFERENCIA_THELIVEN.md`, `REFERENCIA_AISTATS.md` — leia **just-in-time** ao implementar a parte correspondente (não tudo de uma vez).
3. **Pendências (§9 de DIRETRIZES) são bloqueantes** — antes de codar a tela afetada, perguntar:
   - Preço final R$37,90 vs R$37,00
   - Hex exato do verde Premier
   - Fontes de dados a citar
   - Tipografia (Inter vs Montserrat+DM Sans)
   - Raspadinha entra ou não
   - Valores de prova reais
4. **NUNCA** escrever "BETesporte" — sempre **EsportivaBet**. **NUNCA** "Premiere" — sempre **PREMIER FC**.
5. **Imagens:** sempre `[IMG: descrição — proporção]` como placeholder + entrar no mapa de artes (§7). Não gerar/inventar arte.
6. **Copy:** repaginar, não inventar. Preservar big ideas (§5) — só muda a forma de entrega.

## Convenções do código

- **Estado do quiz:** sempre via `useFunnelStore` (`src/store/funnel-store.ts`) — persist no localStorage.
- **Tracking:** sempre via `track()` de `src/lib/analytics.ts` — dispara em PostHog + Meta Pixel + TikTok + GTM em um só lugar.
- **Validação:** Zod para schemas, RHF para forms.
- **Animações:** Framer Motion (transições entre steps, micro-interactions).
- **Componentes UI:** preferir shadcn (`src/components/ui/`) antes de criar do zero.
- **Vars de ambiente:** acessar via `env` de `src/lib/env.ts` (nunca `process.env` direto no client).

# `docs/` — Briefing e direcionamentos do projeto

Esta pasta concentra tudo que vou ler **antes** de escrever código no funil Premier FC.
Sempre que você jogar um `.md` aqui, eu trato como parte do briefing oficial.

## Briefing oficial v2 (já em `docs/files/`)

| Arquivo                        | Papel                                                                                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `files/DIRETRIZES_V2.md`       | **MESTRE** — síntese, regras duras (§2), design system (§4), big ideas (§5), arquitetura tela a tela (§6), mapa de artes (§7), pendências (§9). |
| `files/FUNIL_ATUAL_PREMIER.md` | DNA a preservar — o que o funil atual converte hoje.                                                                                            |
| `files/REFERENCIA_THELIVEN.md` | UX-máxima de referência: loading-quiz, contador, formatos, diagnóstico.                                                                         |
| `files/REFERENCIA_AISTATS.md`  | Concorrente — feedback pages condicionais, raspadinha, diagnóstico com gauge.                                                                   |

**Ordem de leitura:** DIRETRIZES_V2 → ATUAL → LIVEN → AISTATS.

## Onde colocar coisas novas (se vier briefing adicional)

| Pasta                | O que vai aqui                                                                                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/briefing/`     | Contexto do produto, ICP, posicionamento, oferta, USP, dores, objeções, garantias, prova social, faixa de preço, copy de referência.                                 |
| `docs/quiz/`         | Roteiro do funil: perguntas, ordem, ramificações condicionais, tela de loading, tela de resultado, lógica de scoring.                                                |
| `docs/design/`       | Design tokens (cores, tipografia, espaçamentos), mood boards, referências visuais (Liven, AI Stats, Noom, Rise…), exemplos de animações desejadas.                   |
| `docs/skills/`       | Skills/instruções vindas de outros chats Claude, prompts de especialização (ex.: "atue como CRO especialista DTC"), padrões de copywriting, frameworks (AIDA, PAS…). |
| `docs/integrations/` | Specs de integrações: CRM, webhook de lead, CAPI Meta, schemas de payload, IDs de pixel.                                                                             |
| `docs/_inbox/`       | Quando estiver com pressa e não souber categorizar — joga aqui e depois eu organizo.                                                                                 |

## Convenções

- **Nome dos arquivos:** `kebab-case.md` (ex.: `oferta-premium.md`, `pergunta-04-perfil.md`).
- **Cada arquivo pode começar com frontmatter YAML** opcional para metadados:
  ```yaml
  ---
  title: Briefing oferta principal
  source: chat-claude-2026-06-02
  priority: high
  applies_to: [landing, quiz, result]
  ---
  ```
- **Markdown puro** — tabelas, listas, blocos de código, links. Sem nada exótico.
- **Imagens / assets visuais:** coloca em `docs/design/assets/` e referencia por path relativo.

## Como eu uso

Antes de implementar qualquer feature do funil, eu vou:

1. Ler tudo em `docs/briefing/` e `docs/quiz/` (fonte da verdade do conteúdo).
2. Aplicar tokens e referências de `docs/design/`.
3. Seguir as instruções de `docs/skills/` como guidelines de execução.
4. Conferir specs de integração em `docs/integrations/` antes de qualquer fetch/API.

Se algum doc contradisser outro, eu paro e te pergunto qual prevalece.

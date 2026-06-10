'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { ArrowRight, Clock, Target, Wallet, ShieldAlert } from 'lucide-react';
import { StepShell } from '@/components/funnel/step-shell';
import { GaugeMeter } from '@/components/funnel/gauge-meter';
import { PersonaCard } from '@/components/funnel/persona-card';
import { ContinueButton } from '@/components/funnel/continue-button';
import { useFunnelStore } from '@/store/funnel-store';
import { calculateScore, derivePersona, type PersonaId, type ScoreLevel } from '@/lib/score';
import {
  AGE_OPTIONS,
  FORMAT_OPTIONS,
  MAIN_PROBLEM_OPTIONS,
  STAKE_OPTIONS,
  TIME_OPTIONS,
} from '@/data/questions';
import { cn } from '@/lib/utils';

function findLabel<T extends { id: string; label: string }>(opts: T[], id?: string) {
  if (!id) return '...';
  return opts.find((o) => o.id === id)?.label ?? '...';
}

/** Headline curta + tom geral por nível. */
const LEVEL_HEADLINE: Record<ScoreLevel, string> = {
  baixo: 'Sua taxa de acerto hoje tá no vermelho.',
  medio: 'Sua taxa de acerto tá no fio da navalha.',
  alto: 'Sua taxa de acerto tá acima da média.',
};

/** Insight específico por persona. Cada um endereça a dor real e amarra na solução. */
const PERSONA_INSIGHT: Record<PersonaId, string> = {
  'no-vermelho':
    'Seu padrão é o mais comum: você perde, dobra a aposta na próxima pra recuperar, perde de novo. O PREMIER quebra esse ciclo porque a entrada vem decidida pelo dado, não pela vontade de virar.',
  emocional:
    'Quando o emocional sobe, o cálculo cai. Você decide quente, no impulso da partida. O PREMIER tira essa decisão da sua mão na hora certa, com bilhete já montado por dado cruzado.',
  cacador:
    'Você gosta de odd alta e múltipla, mas é onde a casa de aposta ganha mais. O PREMIER filtra perna por perna antes do bilhete fechar, pra você não perder uma 4ª seleção numa zebra.',
  'no-chute':
    'Tem anos de banca, mas decide na intuição. É o que mais derrete capital ao longo do tempo. O PREMIER substitui o chute por cruzamento de mais de 50 fontes, sem você ter que estudar.',
  iniciante:
    'Você ainda tá no começo, e isso é uma vantagem. A maioria leva 1 a 2 anos pra parar de perder banca, e a maioria desiste antes. O PREMIER te entrega o método pronto e queima essa curva.',
  multipla:
    'Múltipla é onde mais se acerta uma das pernas e leva red. O PREMIER avalia cada perna do bilhete e só monta quando os números fecham nas 3, 4 ou 5 seleções.',
  'ao-vivo':
    'Aposta ao vivo é decisão em segundos, e a casa de aposta sabe disso. O PREMIER atualiza a tip em tempo real durante o jogo, pra você não cair na linha errada quando a partida vira.',
  veterano:
    'Você já tem o instinto, e isso aparece nas respostas. O salto agora é otimização: pegar mais valor em jogos onde a casa erra a leitura. O PREMIER te entrega esses jogos.',
  disciplinado:
    'Sua gestão de banca é melhor que a da maioria. O que tá faltando é a leitura do jogo, e é exatamente isso que o PREMIER te entrega com o cruzamento de fontes.',
  casual:
    'Você aposta por diversão, mas sente que tá perdendo mais do que deveria. O PREMIER te dá a tip pronta antes do jogo, sem você precisar gastar tempo estudando estatística.',
};

/** Status do principal travamento, contextualizado pelo problema escolhido. */
const PROBLEM_NOTE: Record<string, string> = {
  time: 'O plano vai priorizar tip pronta pra você decidir em segundos.',
  sources: 'O plano vai priorizar cruzamento de fonte e leitura de jogo.',
  stats: 'O plano vai priorizar tip já mastigada, sem você ter que ler tabela.',
  losing: 'O plano vai priorizar redução de risco antes da recuperação de banca.',
};

export function DiagnosticStep() {
  const answers = useFunnelStore((s) => s.answers);
  const next = useFunnelStore((s) => s.next);

  const score = calculateScore(answers);
  const persona = derivePersona(answers);
  const headline = LEVEL_HEADLINE[score.level];
  const insight = PERSONA_INSIGHT[persona.id];
  const problemId = answers['q-main-problem'] as string | undefined;
  const problemNote = problemId ? PROBLEM_NOTE[problemId] : undefined;

  const dataCards = [
    {
      icon: Wallet,
      label: 'Idade',
      value: findLabel(AGE_OPTIONS, answers['q-age'] as string),
    },
    {
      icon: Target,
      label: 'Modalidade',
      value: findLabel(FORMAT_OPTIONS, answers['q-format'] as string),
    },
    {
      icon: Clock,
      label: 'Tempo pra decidir',
      value: findLabel(TIME_OPTIONS, answers['q-time'] as string),
    },
    {
      icon: ShieldAlert,
      label: 'Gestão de banca',
      value: findLabel(STAKE_OPTIONS, answers['q-stake'] as string),
    },
  ];

  return (
    <StepShell stepKey="diagnostic">
      {/* eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-2 text-center"
      >
        <span className="text-pfc-green-cta text-[11px] font-semibold tracking-[0.14em] uppercase">
          Seu diagnóstico personalizado
        </span>
        <h1 className="text-pfc-ink text-[26px] leading-[1.16] font-semibold tracking-tight">
          <Balancer>{headline}</Balancer>
        </h1>
      </motion.div>

      {/* persona */}
      <PersonaCard persona={persona} />

      {/* gauge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <GaugeMeter level={score.level} raw={score.raw} />
      </motion.div>

      {/* insight personalizado por persona */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.18 }}
        className={cn(
          'flex flex-col gap-2 rounded-[14px] border p-4',
          score.level === 'baixo'
            ? 'border-pfc-danger-500/30 bg-pfc-danger-50'
            : score.level === 'medio'
              ? 'border-pfc-amber/30 bg-[rgba(240,180,41,0.10)]'
              : 'border-pfc-green-cta/30 bg-pfc-positive-50',
        )}
      >
        <span className="text-pfc-ink-muted text-[10px] font-bold tracking-[0.14em] uppercase">
          A análise do PREMIER sobre você
        </span>
        <p className="text-pfc-ink-body text-[13.5px] leading-relaxed">{insight}</p>
      </motion.div>

      {/* cards das respostas */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.26 }}
        className="grid grid-cols-2 gap-2.5"
      >
        {dataCards.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex items-start gap-2.5 rounded-[12px] border p-3"
          >
            <Icon className="text-pfc-green-cta mt-0.5 h-4 w-4 shrink-0" />
            <div className="flex flex-col gap-0.5">
              <span className="text-pfc-ink-muted text-[10px] font-semibold tracking-wider uppercase">
                {label}
              </span>
              <span className="text-pfc-ink text-[12.5px] leading-tight font-semibold">
                {value}
              </span>
            </div>
          </div>
        ))}
      </motion.div>

      {/* main problem highlight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.34 }}
        className="bg-pfc-surface-alt flex flex-col gap-1 rounded-[12px] px-4 py-3"
      >
        <span className="text-pfc-ink-muted text-[10px] font-semibold tracking-wider uppercase">
          Sua maior dificuldade
        </span>
        <p className="text-pfc-ink text-[14px] font-semibold">
          {findLabel(MAIN_PROBLEM_OPTIONS, problemId)}
        </p>
        {problemNote && (
          <p className="text-pfc-ink-muted text-[11.5px] leading-snug">{problemNote}</p>
        )}
      </motion.div>

      {/* Spacer: garante que o último card não fica atrás da CTA fixa. */}
      <div aria-hidden className="h-20" />

      {/* CTA fixa no bottom do viewport, com fade pra suavizar a borda. */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.4 }}
        className="from-pfc-bg via-pfc-bg/95 fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-50% via-70% to-transparent pt-8 pb-[max(env(safe-area-inset-bottom),12px)]"
      >
        <div className="mx-auto max-w-md px-4">
          <ContinueButton onClick={next}>
            Ver meu plano personalizado <ArrowRight className="ml-2 h-4 w-4" />
          </ContinueButton>
        </div>
      </motion.div>
    </StepShell>
  );
}

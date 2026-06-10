'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { ArrowRight } from 'lucide-react';
import { StepShell } from '@/components/funnel/step-shell';
import { ContinueButton } from '@/components/funnel/continue-button';
import { useFunnelStore } from '@/store/funnel-store';

const BEATS = [
  {
    emoji: '🏠',
    title: 'Fim do mês chegando, conta no aperto.',
    body: 'Aluguel, luz, cartão. E a banca queimou no palpite errado da semana.',
  },
  {
    emoji: '📱',
    title: 'Você abre o PREMIER. A tip do dia já tá pronta.',
    body: 'Bilhete montado, entrada filtrada. O sistema cruzou tudo de madrugada. Você só confirma.',
  },
  {
    emoji: '✨',
    title: 'Fim do mês. Banca crescendo, casa em paz.',
    body: 'Não é virar rico. É o aluguel pago no dia e a banca subindo todo mês.',
  },
] as const;

export function FuturePacingStep() {
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="future-pacing">
      <motion.header
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-2.5"
      >
        <span className="text-pfc-green-cta text-[11px] font-semibold tracking-[0.14em] uppercase">
          Imagina assim
        </span>
        <h2 className="text-pfc-ink text-[26px] leading-[1.18] font-semibold tracking-tight">
          <Balancer>Quero que você sinta o que é ter o PREMIER na mão.</Balancer>
        </h2>
      </motion.header>

      <motion.ol
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-col gap-3"
      >
        {BEATS.map(({ emoji, title, body }, i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 + i * 0.1 }}
            className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex items-start gap-3 rounded-[16px] border p-4"
          >
            <span
              className="bg-pfc-positive-50 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
              aria-hidden
            >
              {emoji}
            </span>
            <div className="flex flex-col gap-1 pt-0.5">
              <p className="text-pfc-ink text-[15px] leading-snug font-semibold">{title}</p>
              <p className="text-pfc-ink-body text-[13px] leading-relaxed">{body}</p>
            </div>
          </motion.li>
        ))}
      </motion.ol>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="text-pfc-ink-body text-center text-[15px] font-medium"
      >
        Porque no fim, não é só aposta. É <strong className="text-pfc-ink">escolha</strong>.
      </motion.p>

      <ContinueButton onClick={next}>
        Quero o PREMIER <ArrowRight className="ml-2 h-4 w-4" />
      </ContinueButton>
    </StepShell>
  );
}

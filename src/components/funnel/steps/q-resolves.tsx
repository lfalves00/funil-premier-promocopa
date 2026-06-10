'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { X, Zap } from 'lucide-react';
import { StepShell } from '@/components/funnel/step-shell';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { RESOLVE_OPTIONS } from '@/data/questions';

const FRICTIONS = ['Ver a classificação', 'Analisar estatística de jogador', 'Grupo de Telegram'];

export function QResolvesStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-resolves']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-resolves', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-resolves">
      <header className="flex flex-col gap-4">
        <span className="text-pfc-green-cta text-[11px] font-semibold tracking-[0.14em] uppercase">
          {`Pergunta ${current} de ${total} · última`}
        </span>

        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-pfc-ink text-[24px] leading-[1.2] font-semibold tracking-tight"
        >
          <Balancer>Isso resolve o seu problema?</Balancer>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="border-pfc-green-cta/20 bg-pfc-positive-50 pfc-shadow-soft flex flex-col gap-3 rounded-[16px] border p-4"
        >
          <div className="flex items-start gap-2.5">
            <span className="bg-pfc-green-cta flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-white">
              <Zap className="h-4 w-4" fill="currentColor" strokeWidth={0} />
            </span>
            <p className="text-pfc-ink text-[15px] leading-snug font-semibold">
              Em 1 toque, a odd já vem pronta dentro do app.
            </p>
          </div>

          <div className="border-pfc-green-cta/15 flex flex-col gap-1.5 border-t pt-3">
            <span className="text-pfc-ink-muted text-[10px] font-semibold tracking-[0.14em] uppercase">
              Você não precisa mais de
            </span>
            <ul className="flex flex-col gap-1">
              {FRICTIONS.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.25 + i * 0.06 }}
                  className="text-pfc-ink-body flex items-center gap-2 text-[13.5px]"
                >
                  <span className="bg-pfc-danger-500/12 text-pfc-danger-500 flex h-4 w-4 shrink-0 items-center justify-center rounded-full">
                    <X className="h-2.5 w-2.5" strokeWidth={3.5} />
                  </span>
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </header>
      <SingleChoiceList options={RESOLVE_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

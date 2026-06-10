'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { AGE_OPTIONS } from '@/data/questions';
import { cn } from '@/lib/utils';

export function QAgeStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-age']);
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-age', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-age">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Pra começar, qual a sua idade?"
      />
      <ul className="grid grid-cols-2 gap-3">
        {AGE_OPTIONS.map((opt, i) => {
          const selected = value === opt.id;
          return (
            <motion.li
              key={opt.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.05 }}
            >
              <motion.button
                type="button"
                onClick={() => choose(opt.id)}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  'bg-pfc-surface group relative flex w-full flex-col overflow-hidden rounded-[16px] border transition-all',
                  'pfc-shadow-soft hover:border-pfc-green-accent/60',
                  selected
                    ? 'border-pfc-green-accent ring-pfc-green-accent/25 ring-2'
                    : 'border-pfc-border',
                )}
              >
                <div
                  className="relative aspect-square w-full overflow-hidden"
                  style={{
                    background:
                      'radial-gradient(110% 90% at 50% 100%, var(--pfc-green-cta, #1e7a36) 0%, #0d2a17 70%, #08180e 100%)',
                  }}
                >
                  <Image
                    src={opt.avatarSrc}
                    alt={opt.label}
                    fill
                    sizes="(min-width: 480px) 200px, 45vw"
                    className="object-contain object-bottom"
                  />
                </div>
                <div className="flex items-center gap-2.5 px-3 py-3">
                  <span
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                      selected
                        ? 'border-pfc-green-accent bg-pfc-green-accent'
                        : 'border-pfc-border bg-white',
                    )}
                  >
                    {selected && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                  </span>
                  <span className="text-pfc-ink text-[15px] font-semibold">{opt.label}</span>
                </div>
              </motion.button>
            </motion.li>
          );
        })}
      </ul>
    </StepShell>
  );
}

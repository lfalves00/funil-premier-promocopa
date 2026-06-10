'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { trackLoaded } from '@/lib/faTracker';
import { STEPS, type StepId } from '@/data/questions';

interface StepShellProps {
  stepKey: string;
  children: React.ReactNode;
  className?: string;
  align?: 'top' | 'center';
  hideWatermark?: boolean;
}

/**
 * Wrapper de cada step com transição slide+fade controlada por AnimatePresence
 * no `quiz/page.tsx`. Mantém layout consistente e mobile-first. Inclui um
 * watermark sutil do favicon do PREMIER pra branding minimalista.
 */
export function StepShell({
  stepKey,
  children,
  className,
  align = 'top',
  hideWatermark = false,
}: StepShellProps) {
  // Centraliza o trackLoaded de TODAS as 28 telas do funil aqui:
  // como cada step renderiza dentro do StepShell passando stepKey={step.id},
  // um único useEffect aqui cobre tudo. Lookup do metadata no catálogo STEPS.
  useEffect(() => {
    const idx = STEPS.findIndex((s) => s.id === stepKey);
    if (idx === -1) return;
    const s = STEPS[idx];
    void trackLoaded({
      id: s.id,
      index: idx,
      nome: s.label,
      tipo: s.type,
    });
    // Tipa stepKey como string genérica (StepShell aceita qualquer chave),
    // mas o tracker só faz match com StepIds reais do catálogo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepKey as StepId]);

  return (
    <motion.section
      key={stepKey}
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -32 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 pb-8',
        align === 'center' ? 'justify-center' : 'pt-4',
        className,
      )}
    >
      {children}
      {!hideWatermark && (
        <div aria-hidden className="pointer-events-none fixed right-3 bottom-3 z-0 opacity-15">
          <Image src="/brand/premier-favicon.png" alt="" width={24} height={24} />
        </div>
      )}
    </motion.section>
  );
}

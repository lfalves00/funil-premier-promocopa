'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const ITEMS = [
  'Lucas R. (SP) entrou no PREMIER agora',
  'Marcos P. (RJ) bateu 4 entradas em sequência',
  'João V. (MG) abriu o diagnóstico ainda agora',
  'Diego A. (RS) acabou de pegar o desconto',
  'Carlos M. (BA) começou o plano hoje cedo',
  'Renato S. (PE) reativou a conta dele',
  'Patrick V. (PR) recebeu a primeira tip',
  'Fernando L. (CE) entrou no PREMIER agora',
] as const;

interface LiveTickerProps {
  className?: string;
}

export function LiveTicker({ className }: LiveTickerProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const i = setInterval(() => setIdx((n) => (n + 1) % ITEMS.length), 3200);
    return () => clearInterval(i);
  }, []);

  return (
    <div
      className={cn(
        'border-pfc-border bg-pfc-surface/70 flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md',
        className,
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="bg-pfc-green-cta absolute inset-0 animate-ping rounded-full opacity-60" />
        <span className="bg-pfc-green-cta relative h-2 w-2 rounded-full" />
      </span>
      <div className="relative h-4 flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={idx}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="text-pfc-ink-body absolute inset-0 truncate text-[11px] font-medium"
          >
            {ITEMS[idx]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

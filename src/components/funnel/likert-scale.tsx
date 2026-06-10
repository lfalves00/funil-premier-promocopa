'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const LEVELS = [
  { value: -2, emoji: '👎👎', label: 'Discordo totalmente' },
  { value: -1, emoji: '👎', label: 'Discordo' },
  { value: 0, emoji: '🤔', label: 'Neutro' },
  { value: 1, emoji: '👍', label: 'Concordo' },
  { value: 2, emoji: '👍✨', label: 'Concordo totalmente' },
] as const;

interface LikertScaleProps {
  value?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export function LikertScale({ value, onChange, className }: LikertScaleProps) {
  return (
    <div className={cn('w-full', className)}>
      <div className="grid grid-cols-5 gap-2">
        {LEVELS.map((level) => {
          const selected = value === level.value;
          return (
            <motion.button
              key={level.value}
              type="button"
              onClick={() => onChange?.(level.value)}
              whileTap={{ scale: 0.94 }}
              aria-label={level.label}
              className={cn(
                'pfc-shadow-soft flex aspect-square flex-col items-center justify-center rounded-[14px] border text-2xl transition-all',
                selected
                  ? 'border-pfc-green-accent bg-pfc-positive-50 ring-pfc-green-accent/30 ring-2'
                  : 'border-pfc-border bg-pfc-surface hover:border-pfc-green-accent/60',
              )}
            >
              <span aria-hidden>{level.emoji}</span>
            </motion.button>
          );
        })}
      </div>
      <div className="text-pfc-ink-muted mt-2 flex justify-between text-[10px] font-medium">
        <span>Discordo</span>
        <span>Concordo</span>
      </div>
    </div>
  );
}

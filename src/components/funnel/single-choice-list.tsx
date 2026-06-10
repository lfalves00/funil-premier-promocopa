'use client';

import { motion } from 'framer-motion';
import { OptionCard } from './option-card';
import { cn } from '@/lib/utils';

export interface SingleOption {
  id: string;
  label: string;
  emoji?: string;
  image?: string;
}

interface SingleChoiceListProps {
  options: SingleOption[];
  value?: string;
  onChange?: (next: string) => void;
  autoAdvance?: boolean;
  className?: string;
}

export function SingleChoiceList({
  options,
  value,
  onChange,
  autoAdvance = true,
  className,
}: SingleChoiceListProps) {
  return (
    <ul className={cn('flex w-full flex-col gap-2', className)}>
      {options.map((option, i) => (
        <motion.li
          key={option.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: i * 0.04 }}
        >
          <OptionCard
            label={option.label}
            emoji={option.emoji}
            image={option.image}
            imageAlt={option.label}
            selected={value === option.id}
            onClick={() => onChange?.(option.id)}
            variant={option.image ? 'with-image' : 'default'}
          />
        </motion.li>
      ))}
      {!autoAdvance && null}
    </ul>
  );
}

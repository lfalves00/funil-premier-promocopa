'use client';

import { motion } from 'framer-motion';
import { OptionCard } from './option-card';
import { ContinueButton } from './continue-button';
import { cn } from '@/lib/utils';

export interface MultiOption {
  id: string;
  label: string;
  emoji?: string;
  image?: string;
}

interface MultiSelectListProps {
  options: MultiOption[];
  values?: string[];
  onChange?: (next: string[]) => void;
  onContinue?: () => void;
  continueLabel?: string;
  minSelected?: number;
  className?: string;
}

export function MultiSelectList({
  options,
  values = [],
  onChange,
  onContinue,
  continueLabel = 'Continuar',
  minSelected = 1,
  className,
}: MultiSelectListProps) {
  const toggle = (id: string) => {
    const next = values.includes(id) ? values.filter((v) => v !== id) : [...values, id];
    onChange?.(next);
  };

  const canContinue = values.length >= minSelected;

  return (
    <div className={cn('flex w-full flex-col gap-3', className)}>
      <ul className="flex flex-col gap-2">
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
              selected={values.includes(option.id)}
              onClick={() => toggle(option.id)}
              variant={option.image ? 'with-image' : 'default'}
            />
          </motion.li>
        ))}
      </ul>
      <ContinueButton onClick={onContinue} disabled={!canContinue}>
        {continueLabel}
      </ContinueButton>
    </div>
  );
}

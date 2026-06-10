'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { cn } from '@/lib/utils';

interface QuestionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function QuestionHeader({ eyebrow, title, subtitle, className }: QuestionHeaderProps) {
  return (
    <header className={cn('flex flex-col gap-2.5', className)}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-pfc-green-cta text-[11px] font-semibold tracking-[0.14em] uppercase"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h1
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="text-pfc-ink text-[26px] leading-[1.18] font-semibold tracking-tight"
      >
        <Balancer>{title}</Balancer>
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-pfc-ink-body text-[15px] leading-[1.45]"
        >
          {subtitle}
        </motion.p>
      )}
    </header>
  );
}

'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  current: number;
  total: number;
  showCounter?: boolean;
  className?: string;
}

export function ProgressBar({ current, total, showCounter = true, className }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (current / total) * 100));

  return (
    <div className={cn('w-full', className)}>
      {showCounter && (
        <div className="text-pfc-ink-muted mb-2 flex items-center justify-center text-xs font-medium">
          <span>
            {current} <span className="opacity-60">de</span> {total}
          </span>
        </div>
      )}
      <div className="bg-pfc-surface-alt h-1.5 w-full overflow-hidden rounded-full">
        <motion.div
          className="bg-pfc-green-cta h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

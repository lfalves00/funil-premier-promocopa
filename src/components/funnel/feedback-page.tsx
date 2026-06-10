'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { ContinueButton } from './continue-button';
import { cn } from '@/lib/utils';

interface FeedbackPageProps {
  imagePlaceholder?: string;
  eyebrow?: string;
  headline: string;
  body?: React.ReactNode;
  source?: string;
  ctaLabel?: string;
  onContinue?: () => void;
  tone?: 'neutral' | 'positive' | 'warning';
  className?: string;
}

export function FeedbackPage({
  imagePlaceholder,
  eyebrow,
  headline,
  body,
  source,
  ctaLabel = 'Continuar',
  onContinue,
  tone = 'neutral',
  className,
}: FeedbackPageProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={cn('mx-auto flex w-full max-w-md flex-col gap-6 py-6', className)}
    >
      {imagePlaceholder && (
        <div
          className={cn(
            'flex aspect-[4/3] w-full items-center justify-center rounded-[14px] border',
            tone === 'positive'
              ? 'bg-pfc-positive-50 border-pfc-green-accent/30'
              : tone === 'warning'
                ? 'bg-pfc-danger-50 border-pfc-danger-500/30'
                : 'bg-pfc-info border-pfc-border',
          )}
        >
          <span className="text-pfc-ink-muted px-4 text-center text-xs font-medium">
            [IMG: {imagePlaceholder}]
          </span>
        </div>
      )}
      <div className="flex flex-col gap-3">
        {eyebrow && (
          <span className="text-pfc-green-cta text-xs font-semibold tracking-wider uppercase">
            {eyebrow}
          </span>
        )}
        <h2 className="text-pfc-ink text-2xl font-semibold">
          <Balancer>{headline}</Balancer>
        </h2>
        {body && <div className="text-pfc-ink-body text-base leading-relaxed">{body}</div>}
        {source && <p className="text-pfc-ink-muted text-xs italic">Fonte: {source}</p>}
      </div>
      <ContinueButton onClick={onContinue}>{ctaLabel}</ContinueButton>
    </motion.section>
  );
}

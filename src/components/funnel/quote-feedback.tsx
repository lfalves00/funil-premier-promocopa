'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { Quote } from 'lucide-react';
import { ContinueButton } from './continue-button';
import { DisclaimerCard, type DisclaimerData } from './disclaimer-card';
import { cn } from '@/lib/utils';

interface QuoteFeedbackProps {
  imagePlaceholder: string;
  visualSchema?: React.ReactNode;
  quote: string;
  body?: React.ReactNode;
  disclaimer: DisclaimerData;
  ctaLabel?: string;
  onContinue?: () => void;
  tone?: 'positive' | 'neutral';
}

export function QuoteFeedback({
  imagePlaceholder,
  visualSchema,
  quote,
  body,
  disclaimer,
  ctaLabel = 'Continuar',
  onContinue,
  tone = 'positive',
}: QuoteFeedbackProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 pb-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cn(
          'border-pfc-border relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px] border',
          tone === 'positive' ? 'bg-pfc-positive-50' : 'bg-pfc-info',
        )}
      >
        {visualSchema ?? (
          <div className="text-pfc-ink-muted px-6 text-center text-[11px] leading-tight font-medium">
            [IMG: {imagePlaceholder}]
          </div>
        )}
        <Quote
          className={cn(
            'absolute top-4 left-4 h-6 w-6 opacity-40',
            tone === 'positive' ? 'text-pfc-green-cta' : 'text-pfc-ink',
          )}
          fill="currentColor"
          strokeWidth={0}
        />
      </motion.div>

      <motion.blockquote
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12 }}
        className="text-pfc-ink text-center text-[26px] leading-[1.2] font-semibold tracking-tight"
      >
        <Balancer>{quote}</Balancer>
      </motion.blockquote>

      {body && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="text-pfc-ink-body mx-auto max-w-[400px] text-center text-[15px] leading-[1.55]"
        >
          {body}
        </motion.p>
      )}

      <DisclaimerCard {...disclaimer} />

      <ContinueButton onClick={onContinue}>{ctaLabel}</ContinueButton>
    </div>
  );
}

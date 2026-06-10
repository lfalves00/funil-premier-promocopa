'use client';

import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import Balancer from 'react-wrap-balancer';
import Image from 'next/image';
import { ContinueButton } from './continue-button';
import { DisclaimerCard, type DisclaimerData } from './disclaimer-card';
import { cn } from '@/lib/utils';

interface StatHeroFeedbackProps {
  /** Visual hero — emoji 3D, React node, ou usa o favicon Premier */
  glyph?: React.ReactNode;
  useBrandMotif?: boolean;
  /** Schema visual customizado opcional. Se fornecido, substitui o glyph. */
  visualSchema?: React.ReactNode;
  statValue: number;
  statSuffix?: string;
  statPrefix?: string;
  statDecimals?: number;
  statLabel: string;
  headline: string;
  body?: React.ReactNode;
  disclaimer: DisclaimerData;
  ctaLabel?: string;
  onContinue?: () => void;
  tone?: 'positive' | 'warning' | 'danger' | 'neutral';
}

const TONE_BG: Record<NonNullable<StatHeroFeedbackProps['tone']>, string> = {
  positive: 'bg-pfc-positive-50',
  warning: 'bg-[rgba(240,180,41,0.10)]',
  danger: 'bg-pfc-danger-50',
  neutral: 'bg-pfc-info',
};

const TONE_STAT: Record<NonNullable<StatHeroFeedbackProps['tone']>, string> = {
  positive: 'text-pfc-green-cta',
  warning: 'text-pfc-amber',
  danger: 'text-pfc-danger-500',
  neutral: 'text-pfc-ink',
};

export function StatHeroFeedback({
  glyph,
  useBrandMotif = false,
  visualSchema,
  statValue,
  statSuffix,
  statPrefix,
  statDecimals = 0,
  statLabel,
  headline,
  body,
  disclaimer,
  ctaLabel = 'Continuar',
  onContinue,
  tone = 'warning',
}: StatHeroFeedbackProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 pb-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cn(
          'relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px]',
          TONE_BG[tone],
        )}
      >
        {visualSchema ? (
          visualSchema
        ) : useBrandMotif ? (
          <motion.div
            initial={{ scale: 0.85, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, ease: 'backOut' }}
          >
            <Image
              src="/brand/premier-favicon.png"
              alt=""
              width={88}
              height={88}
              className="opacity-90"
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="text-[88px] leading-none"
          >
            {glyph}
          </motion.div>
        )}
      </motion.div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-col items-center gap-1 text-center"
      >
        <span
          className={cn(
            'text-[64px] leading-none font-semibold tracking-tight tabular-nums',
            TONE_STAT[tone],
          )}
        >
          {statPrefix}
          {inView ? (
            <CountUp
              end={statValue}
              duration={1.6}
              decimals={statDecimals}
              separator="."
              preserveValue
            />
          ) : (
            '0'
          )}
          {statSuffix}
        </span>
        <span className="text-pfc-ink-muted max-w-[300px] text-[13px] leading-snug font-medium">
          {statLabel}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="text-pfc-ink text-center text-[22px] leading-[1.22] font-semibold tracking-tight"
      >
        <Balancer>{headline}</Balancer>
      </motion.h2>

      {body && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          className="text-pfc-ink-body mx-auto max-w-[400px] text-center text-[14px] leading-[1.55]"
        >
          {body}
        </motion.div>
      )}

      <DisclaimerCard {...disclaimer} />

      <ContinueButton onClick={onContinue}>{ctaLabel}</ContinueButton>
    </div>
  );
}

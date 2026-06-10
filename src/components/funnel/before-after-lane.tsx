'use client';

import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import Balancer from 'react-wrap-balancer';
import { ArrowRight } from 'lucide-react';
import { Sparkline } from './sparkline';
import { ContinueButton } from './continue-button';
import { DisclaimerCard, type DisclaimerData } from './disclaimer-card';
import { cn } from '@/lib/utils';

interface Lane {
  title: string;
  statValue: number;
  statPrefix?: string;
  statSuffix?: string;
  statLabel: string;
  sparklineValues: number[];
}

interface BeforeAfterLaneProps {
  headline: string;
  body?: React.ReactNode;
  before: Lane;
  after: Lane;
  disclaimer: DisclaimerData;
  ctaLabel?: string;
  onContinue?: () => void;
}

export function BeforeAfterLane({
  headline,
  body,
  before,
  after,
  disclaimer,
  ctaLabel = 'Continuar',
  onContinue,
}: BeforeAfterLaneProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="mx-auto flex w-full max-w-md flex-col gap-6 pb-4">
      <motion.h2
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-pfc-ink text-center text-[24px] leading-[1.22] font-semibold tracking-tight"
      >
        <Balancer>{headline}</Balancer>
      </motion.h2>

      <div className="flex items-stretch gap-3">
        <LaneCard lane={before} tone="negative" inView={inView} delay={0.1} />
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 280, damping: 16 }}
          className="text-pfc-green-cta flex shrink-0 items-center justify-center"
        >
          <ArrowRight className="h-5 w-5" />
        </motion.div>
        <LaneCard lane={after} tone="positive" inView={inView} delay={0.18} />
      </div>

      {body && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.42 }}
          className="text-pfc-ink-body mx-auto max-w-[400px] text-center text-[14px] leading-[1.55]"
        >
          {body}
        </motion.p>
      )}

      <DisclaimerCard {...disclaimer} />

      <ContinueButton onClick={onContinue}>{ctaLabel}</ContinueButton>
    </div>
  );
}

function LaneCard({
  lane,
  tone,
  inView,
  delay,
}: {
  lane: Lane;
  tone: 'positive' | 'negative';
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className={cn(
        'flex flex-1 flex-col gap-3 rounded-[16px] border p-4',
        tone === 'positive'
          ? 'bg-pfc-positive-50 border-pfc-green-cta/20'
          : 'bg-pfc-danger-50 border-pfc-danger-500/20',
      )}
    >
      <span
        className={cn(
          'text-[10px] font-semibold tracking-wider uppercase',
          tone === 'positive' ? 'text-pfc-green-cta' : 'text-pfc-danger-500',
        )}
      >
        {lane.title}
      </span>
      <div className="flex flex-col gap-0.5">
        <span
          className={cn(
            'text-[32px] leading-none font-semibold tracking-tight tabular-nums',
            tone === 'positive' ? 'text-pfc-green-cta' : 'text-pfc-danger-500',
          )}
        >
          {lane.statPrefix}
          {inView ? (
            <CountUp end={lane.statValue} duration={1.5} preserveValue separator="." />
          ) : (
            '0'
          )}
          {lane.statSuffix}
        </span>
        <span className="text-pfc-ink-muted text-[11px] font-medium">{lane.statLabel}</span>
      </div>
      <Sparkline values={lane.sparklineValues} tone={tone} height={32} />
    </motion.div>
  );
}

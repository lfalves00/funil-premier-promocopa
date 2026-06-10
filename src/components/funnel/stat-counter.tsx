'use client';

import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

interface StatCounterProps {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  separator?: string;
  className?: string;
  tone?: 'neon' | 'cta' | 'ink';
}

export function StatCounter({
  value,
  label,
  prefix,
  suffix,
  decimals = 0,
  duration = 1.8,
  separator = '.',
  className,
  tone = 'neon',
}: StatCounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const toneClass = {
    neon: 'text-pfc-green-neon',
    cta: 'text-pfc-green-cta',
    ink: 'text-pfc-ink',
  }[tone];

  return (
    <div ref={ref} className={cn('flex flex-col items-center gap-1', className)}>
      <span className={cn('text-3xl font-semibold tracking-tight tabular-nums', toneClass)}>
        {prefix}
        {inView ? (
          <CountUp
            end={value}
            duration={duration}
            decimals={decimals}
            separator={separator}
            preserveValue
          />
        ) : (
          '0'
        )}
        {suffix}
      </span>
      <span className="text-pfc-ink-muted text-center text-[11px] leading-tight font-medium tracking-wide uppercase">
        {label}
      </span>
    </div>
  );
}

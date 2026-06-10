'use client';

import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Source {
  id: string;
  label: string;
  icon: string;
  roi: number;
  highlight?: boolean;
}

const SOURCES: Source[] = [
  { id: 'telegram', label: 'Telegram', icon: '📱', roi: -42 },
  { id: 'intuition', label: 'Intuição', icon: '🤞', roi: -28 },
  { id: 'friend', label: 'Amigo', icon: '👥', roi: -14 },
  { id: 'stats', label: 'Estatística', icon: '📊', roi: 6 },
  { id: 'premier', label: 'PREMIER', icon: '🏆', roi: 24, highlight: true },
];

const MAX_ABS = 50;

/**
 * Ranking divergente de ROI por método de decisão.
 * Eixo central, barras pílula crescendo pros lados, count-up sincronizado,
 * coroa pulando no fim do bar do PREMIER.
 */
export function MethodRoiSchema() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="flex h-full w-full flex-col gap-1.5 px-3.5 py-3">
      <header className="text-pfc-ink-muted mb-0.5 flex items-center justify-between text-[9px] font-semibold tracking-wider uppercase">
        <span>Lucro médio anual</span>
        <span className="flex items-center gap-2.5">
          <span className="flex items-center gap-1">
            <span className="bg-pfc-danger-500 inline-block h-1.5 w-1.5 rounded-full" />
            Perde
          </span>
          <span className="flex items-center gap-1">
            <span className="bg-pfc-green-cta inline-block h-1.5 w-1.5 rounded-full" />
            Lucra
          </span>
        </span>
      </header>
      <ul className="flex flex-1 flex-col justify-center gap-1">
        {SOURCES.map((src, i) => {
          const widthPct = (Math.abs(src.roi) / MAX_ABS) * 50;
          const isNeg = src.roi < 0;
          return (
            <motion.li
              key={src.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: inView ? 1 : 0, x: 0 }}
              transition={{ delay: i * 0.12, duration: 0.35 }}
              className={cn(
                'relative flex items-center gap-2 rounded-lg px-1.5 py-1.5',
                src.highlight && 'bg-pfc-positive-50 ring-pfc-green-cta/30 ring-1',
              )}
            >
              <span className="w-4 shrink-0 text-center text-base leading-none" aria-hidden>
                {src.icon}
              </span>
              <span
                className={cn(
                  'w-[58px] truncate text-[10.5px] leading-tight font-bold',
                  src.highlight ? 'text-pfc-green-cta' : 'text-pfc-ink-body',
                )}
              >
                {src.label}
              </span>
              <div className="relative h-3.5 flex-1">
                <div className="bg-pfc-border/60 absolute top-1/2 left-0 h-px w-full -translate-y-1/2" />
                <div className="bg-pfc-ink-muted/50 absolute top-0 left-1/2 h-3.5 w-px -translate-x-1/2" />
                <motion.div
                  className={cn(
                    'absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full',
                    isNeg ? 'bg-pfc-danger-500 right-1/2' : 'bg-pfc-green-cta left-1/2',
                  )}
                  initial={{ width: 0 }}
                  animate={{ width: inView ? `${widthPct}%` : 0 }}
                  transition={{
                    delay: 0.3 + i * 0.12,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                {src.highlight && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0, rotate: -20 }}
                    animate={
                      inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0 }
                    }
                    transition={{
                      delay: 1.05,
                      type: 'spring',
                      stiffness: 300,
                      damping: 14,
                    }}
                    className="text-pfc-green-cta absolute top-1/2 -translate-y-1/2"
                    style={{ left: `calc(50% + ${widthPct}% + 4px)` }}
                  >
                    <Crown className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                  </motion.div>
                )}
              </div>
              <span
                className={cn(
                  'w-[40px] text-right text-[11px] font-extrabold tabular-nums',
                  isNeg ? 'text-pfc-danger-500' : 'text-pfc-green-cta',
                )}
              >
                {inView ? (
                  <CountUp
                    start={0}
                    end={src.roi}
                    duration={0.95}
                    delay={0.3 + i * 0.12}
                    suffix="%"
                    prefix={isNeg ? '' : '+'}
                  />
                ) : (
                  '0%'
                )}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

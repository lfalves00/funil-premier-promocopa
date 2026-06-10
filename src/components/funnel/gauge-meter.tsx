'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import CountUp from 'react-countup';
import { ArrowDown, ArrowUp, Minus, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

type Level = 'baixo' | 'medio' | 'alto';

const PREMIER_AVG = 87;

const LEVEL_META: Record<
  Level,
  {
    label: string;
    color: string;
    colorSoft: string;
    status: string;
    statusBg: string;
    statusFg: string;
  }
> = {
  baixo: {
    label: 'Baixo',
    color: 'var(--pfc-danger-500)',
    colorSoft: 'var(--pfc-danger-50)',
    status: 'Crítico, requer correção',
    statusBg: 'rgba(192,57,43,0.12)',
    statusFg: 'var(--pfc-danger-500)',
  },
  medio: {
    label: 'Médio',
    color: 'var(--pfc-amber)',
    colorSoft: 'rgba(240,180,41,0.12)',
    status: 'Em construção, dá pra acelerar',
    statusBg: 'rgba(240,180,41,0.16)',
    statusFg: 'var(--pfc-amber)',
  },
  alto: {
    label: 'Alto',
    color: 'var(--pfc-green-cta)',
    colorSoft: 'var(--pfc-positive-50)',
    status: 'Sólido, momento de otimizar',
    statusBg: 'rgba(22,163,74,0.12)',
    statusFg: 'var(--pfc-green-cta)',
  },
};

interface GaugeMeterProps {
  level: Level;
  raw: number;
  title?: string;
  className?: string;
}

export function GaugeMeter({
  level,
  raw,
  title = 'Termômetro de acertos',
  className,
}: GaugeMeterProps) {
  const meta = LEVEL_META[level];
  const diff = Math.round(raw - PREMIER_AVG);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={cn(
        'border-pfc-border bg-pfc-surface pfc-shadow-card overflow-hidden rounded-[20px] border',
        className,
      )}
    >
      <header className="border-pfc-border bg-pfc-surface-alt/60 flex items-center gap-2.5 border-b px-4 py-3">
        <span className="bg-pfc-positive-50 border-pfc-green-cta/25 relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border">
          <Image
            src="/brand/black-favicon.png"
            alt=""
            width={64}
            height={64}
            className="h-full w-full scale-[1.9] object-contain"
          />
        </span>
        <div className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="text-pfc-ink text-[12px] font-bold tracking-[0.06em] uppercase">
            {title}
          </span>
          <span className="text-pfc-ink-muted text-[10px] font-medium">
            Análise PREMIER · 7 fatores avaliados
          </span>
        </div>
        <span className="text-pfc-green-cta inline-flex shrink-0 items-center gap-1 text-[9.5px] font-bold tracking-[0.14em] uppercase">
          <TrendingUp className="h-3 w-3" />
          Live
        </span>
      </header>

      <div
        className="relative flex flex-col gap-5 px-5 pt-5 pb-5"
        style={{
          background: `linear-gradient(180deg, ${meta.colorSoft} 0%, var(--pfc-surface) 70%)`,
        }}
      >
        <GaugeArc raw={raw} color={meta.color} levelLabel={meta.label} />

        <div className="border-pfc-border bg-pfc-surface flex flex-col gap-2.5 rounded-[14px] border p-3.5">
          <ComparisonRow icon="📍" label="Sua média" value={raw} color={meta.color} highlight />
          <ComparisonRow
            icon="⭐"
            label="Média usuário PREMIER"
            value={PREMIER_AVG}
            color="var(--pfc-green-cta)"
          />

          <div className="border-pfc-border mt-1 flex items-center justify-between border-t pt-2.5">
            <span className="text-pfc-ink-muted text-[10px] font-bold tracking-[0.14em] uppercase">
              Diferença
            </span>
            <div className="flex items-center gap-1">
              {diff < 0 ? (
                <ArrowDown className="text-pfc-danger-500 h-3.5 w-3.5" strokeWidth={3} />
              ) : diff > 0 ? (
                <ArrowUp className="text-pfc-green-cta h-3.5 w-3.5" strokeWidth={3} />
              ) : (
                <Minus className="text-pfc-ink-muted h-3.5 w-3.5" strokeWidth={3} />
              )}
              <span
                className="text-[15px] font-extrabold tabular-nums"
                style={{
                  color:
                    diff < 0
                      ? 'var(--pfc-danger-500)'
                      : diff > 0
                        ? 'var(--pfc-green-cta)'
                        : 'var(--pfc-ink-muted)',
                }}
              >
                {diff > 0 ? '+' : ''}
                {diff} pts
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10.5px] font-bold tracking-[0.1em] uppercase"
            style={{ backgroundColor: meta.statusBg, color: meta.statusFg }}
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: meta.statusFg }}
            />
            {meta.status}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────── arc gauge ───────────────────────────── */

function GaugeArc({ raw, color, levelLabel }: { raw: number; color: string; levelLabel: string }) {
  // viewBox 320x200. Center (160, 170). Radius 130.
  // Semicircle upper arc: from (30, 170) to (290, 170) via top.
  const ARC_LEN = Math.PI * 130; // ≈ 408
  const angleDeg = (raw / 100 - 0.5) * 180; // -90..+90
  const arcOffset = ARC_LEN - (raw / 100) * ARC_LEN;

  // ticks: 0, 25, 50, 75, 100
  const ticks = [0, 25, 50, 75, 100];

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <svg viewBox="0 0 320 200" className="block h-auto w-full">
        <defs>
          <linearGradient id="pfc-gauge-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--pfc-danger-500)" />
            <stop offset="48%" stopColor="var(--pfc-amber)" />
            <stop offset="100%" stopColor="var(--pfc-green-cta)" />
          </linearGradient>
          <filter id="pfc-needle-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" />
            <feOffset dx="0" dy="2.4" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.32" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="pfc-hub-grad" cx="0.5" cy="0.4" r="0.6">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* sutil "anel externo" decorativo */}
        <path
          d="M 14 170 A 146 146 0 0 1 306 170"
          stroke="var(--pfc-border)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.35"
        />

        {/* trilho do arco (background) */}
        <path
          d="M 30 170 A 130 130 0 0 1 290 170"
          stroke="var(--pfc-border)"
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* arco colorido (preenchido até o raw%) */}
        <motion.path
          d="M 30 170 A 130 130 0 0 1 290 170"
          stroke="url(#pfc-gauge-grad)"
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={ARC_LEN}
          initial={{ strokeDashoffset: ARC_LEN }}
          animate={{ strokeDashoffset: arcOffset }}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
        />

        {/* tick marks */}
        {ticks.map((pct) => {
          const a = Math.PI - (pct / 100) * Math.PI;
          const innerR = 108;
          const outerR = 122;
          const x1 = 160 + innerR * Math.cos(a);
          const y1 = 170 - innerR * Math.sin(a);
          const x2 = 160 + outerR * Math.cos(a);
          const y2 = 170 - outerR * Math.sin(a);
          const isMid = pct === 0 || pct === 50 || pct === 100;
          return (
            <line
              key={pct}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--pfc-ink)"
              strokeWidth={isMid ? 2 : 1.2}
              opacity={isMid ? 0.35 : 0.18}
              strokeLinecap="round"
            />
          );
        })}

        {/* needle */}
        <motion.g
          initial={{ rotate: -90 }}
          animate={{ rotate: angleDeg }}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
          style={{ transformOrigin: '160px 170px', transformBox: 'view-box' }}
        >
          <polygon
            points="160,52 153.5,170 166.5,170"
            fill={color}
            filter="url(#pfc-needle-shadow)"
          />
          <polygon points="158,170 162,170 161,180 159,180" fill={color} opacity="0.8" />
        </motion.g>

        {/* hub */}
        <circle cx="160" cy="170" r="14" fill="var(--pfc-ink)" />
        <circle cx="160" cy="170" r="12" fill={color} />
        <circle cx="160" cy="170" r="12" fill="url(#pfc-hub-grad)" />
        <circle cx="160" cy="170" r="4" fill="white" opacity="0.92" />

        {/* labels base */}
        <text
          x="30"
          y="195"
          textAnchor="start"
          className="text-[9.5px] font-bold tracking-[0.14em] uppercase"
          fill="var(--pfc-danger-500)"
          fontFamily="inherit"
        >
          Baixo
        </text>
        <text
          x="160"
          y="195"
          textAnchor="middle"
          className="text-[9.5px] font-bold tracking-[0.14em] uppercase"
          fill="var(--pfc-amber)"
          fontFamily="inherit"
        >
          Médio
        </text>
        <text
          x="290"
          y="195"
          textAnchor="end"
          className="text-[9.5px] font-bold tracking-[0.14em] uppercase"
          fill="var(--pfc-green-cta)"
          fontFamily="inherit"
        >
          Alto
        </text>
      </svg>

      {/* readout digital sob o gauge (sobrepondo a parte inferior do hub) */}
      <div className="pointer-events-none mt-1 flex flex-col items-center gap-0.5">
        <span className="text-[44px] leading-none font-extrabold tabular-nums" style={{ color }}>
          <CountUp end={Math.round(raw)} duration={1.4} delay={0.2} suffix="%" />
        </span>
        <span className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color }}>
          {levelLabel}
        </span>
      </div>
    </div>
  );
}

function ComparisonRow({
  icon,
  label,
  value,
  color,
  highlight,
}: {
  icon: string;
  label: string;
  value: number;
  color: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-[15px] leading-none" aria-hidden>
        {icon}
      </span>
      <span
        className={cn(
          'flex-1 truncate text-[11.5px] leading-tight',
          highlight ? 'text-pfc-ink font-bold' : 'text-pfc-ink-body font-semibold',
        )}
      >
        {label}
      </span>
      <div className="bg-pfc-border/40 h-2 w-[88px] overflow-hidden rounded-full">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.55 }}
        />
      </div>
      <span className="w-10 text-right text-[13px] font-extrabold tabular-nums" style={{ color }}>
        {value}%
      </span>
    </div>
  );
}

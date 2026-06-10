'use client';

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, ReferenceDot } from 'recharts';
import { cn } from '@/lib/utils';

interface ProjectionChartProps {
  fromLabel?: string;
  toLabel?: string;
  className?: string;
  data?: { label: string; value: number }[];
  ctaTarget?: string;
}

const DEFAULT_DATA = [
  { label: 'Hoje', value: 18 },
  { label: '+2 sem.', value: 32 },
  { label: '+4 sem.', value: 58 },
  { label: '+8 sem.', value: 78 },
  { label: 'Objetivo', value: 95 },
];

export function ProjectionChart({
  fromLabel = 'Hoje',
  toLabel = 'Com o PREMIER',
  data = DEFAULT_DATA,
  ctaTarget,
  className,
}: ProjectionChartProps) {
  return (
    <div
      className={cn(
        'pfc-shadow-card bg-pfc-surface border-pfc-border w-full rounded-[14px] border p-4',
        className,
      )}
    >
      <div className="text-pfc-ink-muted mb-2 flex items-center justify-between text-xs font-medium">
        <span>{fromLabel}</span>
        <span className="text-pfc-green-cta">{toLabel}</span>
      </div>
      <div className="h-44 w-full">
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: 'var(--pfc-ink-muted)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: 'var(--pfc-ink-muted)' }}
              axisLine={false}
              tickLine={false}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--pfc-green-cta)"
              strokeWidth={3}
              dot={{ r: 3, fill: 'var(--pfc-green-cta)', strokeWidth: 0 }}
              activeDot={{ r: 5 }}
              isAnimationActive
              animationDuration={900}
            />
            <ReferenceDot
              x="Objetivo"
              y={95}
              r={7}
              fill="var(--pfc-green-neon)"
              stroke="#fff"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {ctaTarget && (
        <p className="text-pfc-ink-muted mt-2 text-center text-[11px] italic">
          Projeção até {ctaTarget}. Meramente ilustrativa.
        </p>
      )}
    </div>
  );
}

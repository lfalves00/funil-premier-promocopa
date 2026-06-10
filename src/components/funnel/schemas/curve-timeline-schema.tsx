'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const STAGES = [
  { label: '0', pct: 100, x: 8 },
  { label: '6m', pct: 62, x: 30 },
  { label: '1a', pct: 38, x: 52 },
  { label: '2a', pct: 22, x: 74 },
  { label: '3a+', pct: 18, x: 96 },
] as const;

const RED = '#C0392B';

/**
 * Visual da curva de sobrevivência pro fb-curve. Linha caindo ao longo do tempo
 * com pontos animados em cada estágio (0, 6m, 1a, 2a, 3a+). O ponto destacado
 * é sempre vermelho (sinaliza zona de risco da curva, mesmo no veterano que
 * "passou" — o número remanescente é baixo).
 *
 * O label do % é posicionado fora da linha pra não competir com a leitura.
 */
export function CurveTimelineSchema({
  highlightStage = 4,
  /** Mantido por compat. Ignorado: sempre vermelho. */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  tone,
}: {
  highlightStage?: number;
  tone?: 'positive' | 'danger';
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const pointsArr = STAGES.map((s) => `${s.x},${100 - s.pct * 0.9}`);
  const path = `M ${pointsArr.join(' L ')}`;

  // Posicionamento do label: sai pro canto superior-esquerdo (último estágio)
  // ou superior-direito (demais), no espaço acima da curva descendente.
  const hl = STAGES[highlightStage];
  const hlX = hl.x;
  const hlY = 100 - hl.pct * 0.9;
  const isLast = highlightStage === STAGES.length - 1;
  const labelX = isLast ? hlX - 5 : hlX + 5;
  const labelY = isLast ? hlY - 5 : hlY - 8;
  const labelAnchor: 'start' | 'end' = isLast ? 'end' : 'start';

  return (
    <div ref={ref} className="relative h-full w-full px-6 py-5">
      <div className="text-pfc-ink-muted mb-1 flex items-center justify-between text-[9px] font-semibold tracking-wider uppercase">
        <span>Apostadores BR</span>
        <span>% que continuam apostando</span>
      </div>
      <svg viewBox="0 0 110 100" className="h-[88%] w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="curve-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A34A" stopOpacity={0.32} />
            <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
          </linearGradient>
        </defs>
        {/* área */}
        <motion.path
          d={`${path} L 96,100 L 8,100 Z`}
          fill="url(#curve-grad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
        {/* linha */}
        <motion.path
          d={path}
          fill="none"
          stroke="#16A34A"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        {/* pontos por estágio */}
        {STAGES.map((s, i) => {
          const cy = 100 - s.pct * 0.9;
          const isHighlight = i === highlightStage;
          return (
            <motion.g
              key={s.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0 }}
              transition={{
                delay: 0.4 + i * 0.18,
                type: 'spring',
                stiffness: 260,
                damping: 16,
              }}
            >
              <circle
                cx={s.x}
                cy={cy}
                r={isHighlight ? 3.6 : 2}
                fill="#FFFFFF"
                stroke={isHighlight ? RED : '#16A34A'}
                strokeWidth={isHighlight ? 1.6 : 1}
              />
              {isHighlight && <circle cx={s.x} cy={cy} r={1.8} fill={RED} />}
              <text x={s.x} y={97} textAnchor="middle" fontSize="5" fill="#64748B" fontWeight="600">
                {s.label}
              </text>
            </motion.g>
          );
        })}
        {/* % do estágio destacado, posicionado FORA da linha */}
        <motion.text
          x={labelX}
          y={labelY}
          textAnchor={labelAnchor}
          fontSize="9"
          fontWeight="700"
          fill={RED}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 10 }}
          transition={{ delay: 1.2 }}
        >
          {hl.pct}%
        </motion.text>
      </svg>
    </div>
  );
}

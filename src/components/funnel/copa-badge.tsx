'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CopaBadgeProps {
  size?: number;
  className?: string;
}

/**
 * Badge "Copa 2026" original em SVG, evocando o universo de Copa do Mundo
 * + seleção brasileira (verde / amarelo / azul + bola + estrelas + 2026).
 *
 * NOTA: este é um asset original genérico. NÃO é a logo oficial da FIFA
 * (que é marca registrada). Substituir por logo oficial licenciada antes
 * do go-live se houver autorização/parceria.
 */
export function CopaBadge({ size = 88, className }: CopaBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, rotate: -18 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 14 }}
      className={cn('inline-flex shrink-0', className)}
      style={{ width: size, height: size }}
      aria-label="Copa 2026"
    >
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <defs>
          <linearGradient id="copa-grad-outer" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFC400" />
            <stop offset="100%" stopColor="#009C3B" />
          </linearGradient>
          <linearGradient id="copa-grad-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#009C3B" />
            <stop offset="50%" stopColor="#FFCE00" />
            <stop offset="100%" stopColor="#002776" />
          </linearGradient>
          <radialGradient id="copa-grad-ball" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E8EEF7" />
          </radialGradient>
        </defs>

        {/* anel externo gradient */}
        <circle cx="50" cy="50" r="46" fill="url(#copa-grad-outer)" />
        {/* miolo */}
        <circle cx="50" cy="50" r="40" fill="#002776" />

        {/* bola de futebol */}
        <g transform="translate(50 42)">
          <circle r="20" fill="url(#copa-grad-ball)" stroke="#0F1B2E" strokeWidth="1.3" />
          <polygon points="0,-9 8,-3 5,7 -5,7 -8,-3" fill="#0F1B2E" />
          <line x1="0" y1="-9" x2="0" y2="-20" stroke="#0F1B2E" strokeWidth="1" />
          <line x1="8" y1="-3" x2="18" y2="0" stroke="#0F1B2E" strokeWidth="1" />
          <line x1="5" y1="7" x2="13" y2="15" stroke="#0F1B2E" strokeWidth="1" />
          <line x1="-5" y1="7" x2="-13" y2="15" stroke="#0F1B2E" strokeWidth="1" />
          <line x1="-8" y1="-3" x2="-18" y2="0" stroke="#0F1B2E" strokeWidth="1" />
        </g>

        {/* faixa com 2026 */}
        <rect x="14" y="70" width="72" height="14" rx="3" fill="url(#copa-grad-ribbon)" />
        <text
          x="50"
          y="80"
          textAnchor="middle"
          fontSize="9"
          fontWeight="900"
          fill="#FFFFFF"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="2"
        >
          2026
        </text>

        {/* 3 estrelas */}
        <g fill="#FFCE00">
          {[
            { cx: 30, cy: 22 },
            { cx: 50, cy: 16 },
            { cx: 70, cy: 22 },
          ].map((s, i) => (
            <polygon
              key={i}
              points="0,-3 0.9,-0.9 3,-0.9 1.2,0.6 1.8,2.7 0,1.5 -1.8,2.7 -1.2,0.6 -3,-0.9 -0.9,-0.9"
              transform={`translate(${s.cx} ${s.cy})`}
            />
          ))}
        </g>
      </svg>
    </motion.div>
  );
}

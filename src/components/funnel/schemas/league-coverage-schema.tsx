'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check } from 'lucide-react';

const LEAGUES = [
  { name: 'Brasileirão A', flag: '🇧🇷' },
  { name: 'Brasileirão B', flag: '🥈' },
  { name: 'Estaduais', flag: '🏟️' },
  { name: 'Copa do Brasil', flag: '🥇' },
  { name: 'Libertadores', flag: '🏆' },
  { name: 'Premier League', flag: '🦁' },
  { name: 'La Liga', flag: '🇪🇸' },
  { name: 'Champions', flag: '⭐' },
];

/**
 * Visual de cobertura de ligas pro fb-leagues novo.
 * Grid de ligas onde cada uma "ganha" um check verde animado,
 * reforçando a tese: PREMIER cobre as principais ligas, com profundidade.
 */
export function LeagueCoverageSchema() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="flex h-full w-full items-center justify-center px-4 py-4">
      <ul className="grid w-full max-w-[260px] grid-cols-2 gap-1.5">
        {LEAGUES.map((league, i) => (
          <motion.li
            key={league.name}
            initial={{ opacity: 0, scale: 0.9, y: 6 }}
            animate={{
              opacity: inView ? 1 : 0,
              scale: inView ? 1 : 0.9,
              y: inView ? 0 : 6,
            }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-1.5 rounded-[8px] border border-white/60 bg-white/80 px-2 py-1.5 backdrop-blur-sm"
          >
            <span className="text-[14px] leading-none">{league.flag}</span>
            <span className="text-pfc-ink flex-1 text-[10px] leading-tight font-semibold">
              {league.name}
            </span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: inView ? 1 : 0 }}
              transition={{
                delay: 0.3 + i * 0.06,
                type: 'spring',
                stiffness: 300,
                damping: 16,
              }}
              className="bg-pfc-green-cta flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white"
            >
              <Check className="h-2 w-2" strokeWidth={4} />
            </motion.span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

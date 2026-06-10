'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StatLogo {
  src: string;
  alt: string;
}

// Logos com cor visível em fundo claro. Removidas as que renderizam vazias
// no card (fundo/cor branca ou wordmark muito sparse): whoscored, footystats,
// understat, globo-esporte, 365scores, lance, trivela, api-futebol.
const ROWS: StatLogo[][] = [
  [
    { src: '/brand/stats/sofascore.webp', alt: 'SofaScore' },
    { src: '/brand/stats/flashscore.webp', alt: 'Flashscore' },
    { src: '/brand/stats/fbref.webp', alt: 'FBref' },
    { src: '/brand/stats/fotmob.webp', alt: 'FotMob' },
  ],
  [
    { src: '/brand/stats/oddspedia.webp', alt: 'Oddspedia' },
    { src: '/brand/stats/footstats.webp', alt: 'FootStats' },
    { src: '/brand/stats/soccerstats.webp', alt: 'SoccerStats' },
    { src: '/brand/stats/transfermarkt.webp', alt: 'Transfermarkt' },
  ],
  [
    { src: '/brand/stats/esporte-interativo.webp', alt: 'Esporte Interativo' },
    { src: '/brand/stats/academia-apostas.webp', alt: 'Academia das Apostas' },
    { src: '/brand/stats/srgoll.webp', alt: 'Sr. Goll' },
    { src: '/brand/stats/ufmg.webp', alt: 'UFMG Futebol' },
  ],
];

/**
 * Schema visual: grid 4 colunas × N linhas com logos reais das fontes
 * pulsando + linhas SVG descendo até o favicon do PREMIER no centro/baixo.
 * Representa o "cruzamento de dado de múltiplas fontes pra cada jogo".
 */
export function SourceCrossSchema() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div
      ref={ref}
      className="relative flex h-full w-full flex-col items-center justify-between px-4 py-3"
    >
      <div className="flex w-full flex-col gap-1.5">
        {ROWS.map((row, idx) => (
          <LogoRow key={idx} logos={row} inView={inView} rowDelay={idx * 0.25} />
        ))}
      </div>

      {/* linhas convergindo + dots animados */}
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="my-1 h-6 w-full" aria-hidden>
        <defs>
          <linearGradient id="cross-line-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" stopOpacity={0} />
            <stop offset="100%" stopColor="#22C55E" stopOpacity={0.7} />
          </linearGradient>
        </defs>
        {[20, 40, 60, 80].map((x, i) => (
          <g key={x}>
            <motion.line
              x1={x}
              y1={0}
              x2={50}
              y2={30}
              stroke="url(#cross-line-grad)"
              strokeWidth={0.4}
              strokeDasharray="1 1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: inView ? 1 : 0 }}
              transition={{ duration: 0.7, delay: 0.8 + i * 0.08 }}
            />
            <motion.circle
              cx={x}
              cy={0}
              r={0.9}
              fill="#16A34A"
              initial={{ opacity: 0 }}
              animate={inView ? { cx: 50, cy: 30, opacity: [0, 1, 0] } : {}}
              transition={{
                duration: 1.4,
                delay: 1.1 + i * 0.1,
                repeat: Infinity,
                repeatDelay: 1.6,
              }}
            />
          </g>
        ))}
      </svg>

      {/* PREMIER hex no centro */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.7 }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 260, damping: 16 }}
        className="relative"
      >
        <span className="bg-pfc-green-cta/20 absolute inset-0 animate-ping rounded-2xl" />
        <span className="bg-pfc-positive-50 border-pfc-green-cta/30 relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border shadow-[0_4px_14px_-6px_rgba(22,38,26,.35)]">
          <Image
            src="/brand/black-favicon.png"
            alt=""
            width={96}
            height={96}
            className="h-full w-full scale-[1.9] object-contain"
          />
        </span>
      </motion.div>
    </div>
  );
}

function LogoRow({
  logos,
  inView,
  rowDelay,
}: {
  logos: StatLogo[];
  inView: boolean;
  rowDelay: number;
}) {
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {logos.map((logo, i) => (
        <motion.div
          key={logo.src}
          initial={{ opacity: 0, y: -6 }}
          animate={{
            opacity: inView ? [0.55, 1, 0.55] : 0,
            y: 0,
          }}
          transition={{
            y: { delay: rowDelay + i * 0.08, duration: 0.3 },
            opacity: {
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: rowDelay + i * 0.18,
            },
          }}
          className="border-pfc-border/40 bg-pfc-surface/95 pfc-shadow-soft flex h-7 items-center justify-center overflow-hidden rounded-md border px-1.5"
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={60}
            height={20}
            className="h-full w-auto object-contain"
          />
        </motion.div>
      ))}
    </div>
  );
}

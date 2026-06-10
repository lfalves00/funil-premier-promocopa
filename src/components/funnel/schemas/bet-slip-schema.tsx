'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, X } from 'lucide-react';

const LEGS = [
  { label: 'Flamengo vs Palmeiras', mkt: 'Mais 2.5 gols', ok: true },
  { label: 'Real Madrid vs Sevilla', mkt: 'Vitória RM', ok: true },
  { label: 'Inter Milão vs Lazio', mkt: 'Ambas marcam', ok: true },
  { label: 'Liverpool vs Chelsea', mkt: 'Vitória LIV', ok: false },
];

/**
 * Bilhete animado pro fb-multiple. As pernas aparecem verde,
 * a última vira vermelha e o bilhete inteiro "cai" / fica opaco.
 */
export function BetSlipSchema() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="flex h-full w-full items-center justify-center px-4 py-4">
      <motion.div
        initial={{ opacity: 0, rotate: -4, y: 14 }}
        animate={{
          opacity: inView ? 1 : 0,
          rotate: inView ? 2 : -4,
          y: inView ? 0 : 14,
        }}
        transition={{ duration: 0.6, ease: 'backOut' }}
        className="relative w-[210px] origin-top rounded-[12px] border border-white/40 bg-white shadow-[0_8px_24px_rgba(15,27,46,0.18)]"
        style={{ aspectRatio: '0.66' }}
      >
        {/* header com logo EsportivaBet stylized */}
        <div className="border-pfc-border flex items-center justify-between border-b px-3 py-2">
          <span className="text-pfc-ink text-[8px] font-bold tracking-wider uppercase">
            Múltipla · 4 pernas
          </span>
          <span className="bg-pfc-amber/20 text-pfc-amber rounded-full px-1.5 py-0.5 text-[8px] font-bold">
            Odd 8.42
          </span>
        </div>
        {/* pernas */}
        <ul className="flex flex-col gap-1.5 p-2">
          {LEGS.map((leg, i) => (
            <motion.li
              key={leg.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{
                opacity: inView ? 1 : 0,
                x: inView ? 0 : -8,
              }}
              transition={{ delay: 0.3 + i * 0.18 }}
              className="flex items-center gap-1.5"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: inView ? 1 : 0 }}
                transition={{
                  delay: 0.5 + i * 0.18 + (leg.ok ? 0 : 0.3),
                  type: 'spring',
                }}
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full ${
                  leg.ok ? 'bg-pfc-green-cta' : 'bg-pfc-danger-500'
                } text-white`}
              >
                {leg.ok ? (
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                ) : (
                  <X className="h-2.5 w-2.5" strokeWidth={3.5} />
                )}
              </motion.span>
              <div className="flex flex-col">
                <span className="text-pfc-ink text-[8px] leading-tight font-semibold">
                  {leg.label}
                </span>
                <span className="text-pfc-ink-muted text-[7px] leading-tight">{leg.mkt}</span>
              </div>
            </motion.li>
          ))}
        </ul>
        {/* resultado */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 6 }}
          transition={{ delay: 1.5 }}
          className="bg-pfc-danger-50 border-pfc-danger-500/30 border-t px-3 py-2"
        >
          <span className="text-pfc-danger-500 text-[9px] font-bold tracking-wider uppercase">
            Perdido
          </span>
          <div className="flex items-baseline gap-1 text-[9px]">
            <span className="text-pfc-ink-muted">Apostou:</span>
            <span className="text-pfc-ink font-semibold">R$ 50</span>
            <span className="text-pfc-ink-muted ml-auto">Retorno:</span>
            <span className="text-pfc-danger-500 font-bold">R$ 0,00</span>
          </div>
        </motion.div>
        {/* "selo" caindo */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            opacity: inView ? 1 : 0,
            scale: inView ? 1 : 0,
            rotate: inView ? -16 : 0,
          }}
          transition={{ delay: 1.8, type: 'spring', stiffness: 220, damping: 14 }}
          className="border-pfc-danger-500 text-pfc-danger-500 absolute top-12 right-[-12px] rounded-md border-2 bg-white/95 px-2 py-0.5 text-[9px] font-extrabold tracking-wider uppercase"
          style={{ rotate: '-16deg' }}
        >
          1 perna ruim
        </motion.div>
      </motion.div>
    </div>
  );
}

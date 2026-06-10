'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { ArrowRight, Trophy } from 'lucide-react';
import { StepShell } from '@/components/funnel/step-shell';
import { MeshBg } from '@/components/funnel/mesh-bg';
import { ScratchCard } from '@/components/funnel/scratch-card';
import { ContinueButton } from '@/components/funnel/continue-button';
import { useFunnelStore } from '@/store/funnel-store';

/**
 * Página de raspadinha — tema Copa 2026.
 * Promete "até 98% OFF" como gancho. O número entregue na raspadinha
 * é uma chamada de marketing (97%) e a oferta seguinte aplica o
 * preço real da promo Copa.
 *
 * NOTA: os assets de Copa do Mundo aqui (CopaBadge, paleta verde/amarelo/
 * azul) são gerados via SVG inline e CSS, sem reproduzir logos oficiais
 * da FIFA. Substituir por assets licenciados antes do go-live se houver
 * parceria/autorização.
 */

const REAL_DISCOUNT = 97;

export function ScratchStep() {
  const markRevealedInStore = useFunnelStore((s) => s.setScratchRevealed);
  const next = useFunnelStore((s) => s.next);
  const [revealed, setRevealedLocal] = useState(false);

  return (
    <StepShell stepKey="scratch" align="top" hideWatermark>
      <MeshBg variant="brazil" />
      <FloatingBalls />

      {/* hero */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-3 pt-2"
      >
        <Image
          src="/brand/copa/logo-copa-2026.webp"
          alt="Copa do Mundo 2026"
          width={88}
          height={88}
          className="h-[88px] w-auto object-contain drop-shadow-lg"
          priority
        />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#009C3B]/12 px-3 py-1 text-[10.5px] font-bold tracking-[0.16em] text-[#009C3B] uppercase">
          <Trophy className="h-3 w-3" />
          Promoção Copa do Mundo 2026
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="text-pfc-ink text-center text-[26px] leading-[1.14] font-semibold tracking-tight"
      >
        <Balancer>
          Raspe e ganhe <span className="text-[#009C3B]">até 98% de desconto</span> no PREMIER.
        </Balancer>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.22, type: 'spring', stiffness: 220, damping: 22 }}
      >
        <ScratchCard
          theme="brazil"
          discountLabel={`${REAL_DISCOUNT}% de desconto`}
          subtitle=""
          surfaceLabel="RASPE PRA REVELAR ⚽"
          onRevealed={() => {
            setRevealedLocal(true);
            markRevealedInStore();
          }}
        />
      </motion.div>

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="flex w-full flex-col gap-3"
          >
            <div className="flex items-center gap-3 rounded-[14px] border border-[#009C3B]/20 bg-white/70 px-4 py-3 backdrop-blur-md">
              <Trophy className="h-5 w-5 shrink-0 text-[#FFCE00]" fill="currentColor" />
              <p className="text-pfc-ink text-[13px] leading-snug font-semibold">
                Boa! Seu desconto da Copa já tá guardado na próxima página.
              </p>
            </div>
            <ContinueButton onClick={next}>
              Ver a oferta com desconto <ArrowRight className="ml-2 h-4 w-4" />
            </ContinueButton>
          </motion.div>
        )}
      </AnimatePresence>
    </StepShell>
  );
}

/**
 * Bolas de futebol flutuando no fundo da página. Pura decoração,
 * dão "vida" ao tema Copa sem competir com a leitura.
 */
function FloatingBalls() {
  const balls = [
    { left: '8%', top: '15%', size: 22, dur: 8, delay: 0 },
    { left: '85%', top: '22%', size: 18, dur: 10, delay: 1.2 },
    { left: '12%', top: '70%', size: 16, dur: 9, delay: 2.4 },
    { left: '78%', top: '80%', size: 20, dur: 11, delay: 0.6 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {balls.map((b, i) => (
        <motion.div
          key={i}
          className="absolute opacity-25"
          style={{ left: b.left, top: b.top }}
          animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
          transition={{
            duration: b.dur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: b.delay,
          }}
        >
          <svg width={b.size} height={b.size} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="#FFFFFF" stroke="#0F1B2E" strokeWidth="1" />
            <polygon points="12,7 16,10 14,15 10,15 8,10" fill="#0F1B2E" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

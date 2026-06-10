'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { Layers, SlidersHorizontal, Zap } from 'lucide-react';
import { ContinueButton } from '@/components/funnel/continue-button';
import { PremierLogoStack } from '@/components/funnel/premier-logo-stack';
import { useFunnelStore } from '@/store/funnel-store';

const FLOW = [
  {
    n: '01',
    Icon: Layers,
    title: '+50 sites cruzados em tempo real.',
    sub: 'SofaScore, Flashscore, Radar Esportivo e outros 47 alimentam cada cálculo, antes do jogo começar.',
  },
  {
    n: '02',
    Icon: SlidersHorizontal,
    title: '800 mil jogos históricos no filtro.',
    sub: 'Forma, mando, lesões, clima, escalação confirmada. Cada cenário comparado com o que já aconteceu.',
  },
  {
    n: '03',
    Icon: Zap,
    title: 'Você abre o app. A odd já tá lá.',
    sub: 'Bilhete montado, entrada filtrada, dentro do app. Você só confirma.',
  },
] as const;

export function FbMechanismStep() {
  const next = useFunnelStore((s) => s.next);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 pt-4 pb-6">
      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-pfc-positive-50 relative flex flex-col items-center gap-3 overflow-hidden rounded-[22px] px-6 py-7"
      >
        {/* glow sutil verde de fundo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{
            background: 'radial-gradient(at 50% 0%, rgba(34,197,94,.18) 0px, transparent 60%)',
          }}
        />
        <motion.div
          initial={{ scale: 0.7, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.55, ease: 'backOut' }}
          className="drop-shadow-sm"
        >
          <PremierLogoStack size={220} />
        </motion.div>
        <h2 className="text-pfc-ink text-center text-[26px] leading-[1.14] font-semibold tracking-tight">
          <Balancer>
            Não é palpite.{' '}
            <span className="text-pfc-green-cta">É previsão calculada com +50 sites.</span>
          </Balancer>
        </h2>
      </motion.div>

      {/* Flow steps */}
      <ol className="relative flex flex-col gap-2.5">
        {FLOW.map((step, i) => (
          <motion.li
            key={step.n}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18 + i * 0.1, duration: 0.4 }}
            className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex items-start gap-3.5 rounded-[16px] border p-4"
          >
            <div className="relative">
              <div className="bg-pfc-positive-50 text-pfc-green-cta flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                <step.Icon className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <span className="bg-pfc-green-cta absolute -right-1 -bottom-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white tabular-nums">
                {step.n}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-1 pt-0.5">
              <p className="text-pfc-ink text-[14.5px] leading-snug font-semibold">{step.title}</p>
              <p className="text-pfc-ink-muted text-[12.5px] leading-relaxed">{step.sub}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      <ContinueButton onClick={next}>Faz sentido, continuar</ContinueButton>
    </div>
  );
}

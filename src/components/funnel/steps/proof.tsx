'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { StepShell } from '@/components/funnel/step-shell';
import { ProofCard } from '@/components/funnel/proof-card';
import { ContinueButton } from '@/components/funnel/continue-button';
import { useFunnelStore } from '@/store/funnel-store';

export function ProofStep() {
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="proof">
      <motion.header
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-2.5"
      >
        <span className="text-pfc-green-cta text-[11px] font-semibold tracking-[0.14em] uppercase">
          Prova real
        </span>
        <h2 className="text-pfc-ink text-[22px] leading-[1.2] font-semibold tracking-tight">
          R$ 140 viraram R$ 2.200 em 9 dias
          <br />
          seguindo as tips do PREMIER.
        </h2>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <ProofCard
          image="/brand/depo/depoimento.PNG"
          caption='"140 pra testar, sem fé nenhuma. Em 9 dias fechou em 2.200. Tem dias que tem alguns poucos red, mas no fim do mês a conta sempre fecha positiva."'
          amount={{ from: 'R$ 140,00', to: 'R$ 2.200,00' }}
          period="em 9 dias"
          author={{ name: 'Bruno M.', location: 'Recife', photo: '/brand/leads/lead-1.webp' }}
          source={null}
        />
      </motion.div>

      {/* Spacer: garante que o ProofCard não fica atrás da CTA fixa. */}
      <div aria-hidden className="h-20" />

      {/* CTA fixa no bottom do viewport, com fade pra suavizar a borda. */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.25 }}
        className="from-pfc-bg via-pfc-bg/95 fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-50% via-70% to-transparent pt-8 pb-[max(env(safe-area-inset-bottom),12px)]"
      >
        <div className="mx-auto max-w-md px-4">
          <ContinueButton onClick={next}>Continuar</ContinueButton>
        </div>
      </motion.div>
    </StepShell>
  );
}

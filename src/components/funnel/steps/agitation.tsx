'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { Flame } from 'lucide-react';
import { StepShell } from '@/components/funnel/step-shell';
import { MeshBg } from '@/components/funnel/mesh-bg';
import { ContinueButton } from '@/components/funnel/continue-button';
import { BettingHouseSchema } from '@/components/funnel/schemas';
import { useFunnelStore } from '@/store/funnel-store';

export function AgitationStep() {
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="agitation">
      <MeshBg variant="alert" />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-pfc-danger-500/10 text-pfc-danger-500 inline-flex w-fit items-center gap-1.5 self-start rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase"
      >
        <Flame className="h-3.5 w-3.5" />
        Pega essa real
      </motion.div>

      <BettingHouseSchema />

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06 }}
        className="text-pfc-ink text-[28px] leading-[1.14] font-semibold tracking-tight"
      >
        <Balancer>
          Você está <span className="text-pfc-danger-500">sustentando uma casa de aposta</span> e
          nem sabe disso.
        </Balancer>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.16 }}
        className="flex flex-col gap-2.5"
      >
        {[
          'Você aposta na esperança e não nos dados.',
          'Esperança não paga boleto.',
          'Esperança não multiplica banca.',
          'Esperança só alimenta o ego até vir o próximo red.',
        ].map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18 + i * 0.06 }}
            className="text-pfc-ink-body text-[17px] leading-[1.45] font-medium"
          >
            {line}
          </motion.p>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="flex flex-col gap-1"
      >
        <p className="text-pfc-ink text-[20px] leading-[1.25] font-bold">
          Você quer mudar isso de verdade?
        </p>
        <p className="text-pfc-ink text-[20px] leading-[1.25] font-bold">
          Continua que eu te mostro o caminho.
        </p>
      </motion.div>

      <ContinueButton onClick={next}>Quero seguir à risca e lucrar</ContinueButton>
    </StepShell>
  );
}

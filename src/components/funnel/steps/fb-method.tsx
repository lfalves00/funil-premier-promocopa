'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { StepShell } from '@/components/funnel/step-shell';
import { ContinueButton } from '@/components/funnel/continue-button';
import { MethodRoiSchema } from '@/components/funnel/schemas';
import { useFunnelStore } from '@/store/funnel-store';

export function FbMethodStep() {
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="fb-method">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="border-pfc-border bg-pfc-positive-50 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px] border"
        >
          <MethodRoiSchema />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="text-pfc-ink text-center text-[24px] leading-[1.2] font-semibold tracking-tight"
        >
          <Balancer>O problema nunca foi você. Era o método.</Balancer>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="text-pfc-ink-body mx-auto max-w-[360px] text-center text-[14px] leading-[1.5]"
        >
          Apostar com dados e a ferramenta certa, faz a sua banca crescer.
        </motion.p>

        <ContinueButton onClick={next}>Continuar</ContinueButton>
      </div>
    </StepShell>
  );
}

'use client';

import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import Balancer from 'react-wrap-balancer';
import { StepShell } from '@/components/funnel/step-shell';
import { ContinueButton } from '@/components/funnel/continue-button';
import { SourceCrossSchema } from '@/components/funnel/schemas';
import { useFunnelStore } from '@/store/funnel-store';

export function FbLeaguesStep() {
  const next = useFunnelStore((s) => s.next);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <StepShell stepKey="fb-leagues">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-pfc-positive-50 relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px]"
        >
          <SourceCrossSchema />
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="flex flex-col items-center gap-1 text-center"
        >
          <span className="text-pfc-green-cta text-[64px] leading-none font-semibold tracking-tight tabular-nums">
            {'+'}
            {inView ? <CountUp end={50} duration={1.6} preserveValue /> : '0'}
          </span>
          <span className="text-pfc-green-cta max-w-[300px] text-[15px] leading-snug font-semibold">
            Sites de estatísticas analisados
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="text-pfc-ink text-center text-[22px] leading-[1.22] font-semibold tracking-tight"
        >
          <Balancer>
            Cada liga que você acompanha é analisada por dezenas de sites ao mesmo tempo.
          </Balancer>
        </motion.h2>

        <ContinueButton onClick={next}>Continuar</ContinueButton>
      </div>
    </StepShell>
  );
}

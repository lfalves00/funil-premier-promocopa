'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuoteFeedback } from '@/components/funnel/quote-feedback';
import { TiltWaveSchema } from '@/components/funnel/schemas';
import { useFunnelStore } from '@/store/funnel-store';

export function FbTiltStep() {
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="fb-tilt">
      <QuoteFeedback
        imagePlaceholder=""
        visualSchema={<TiltWaveSchema />}
        quote="Quebrar a banca é consequência de apostar na emoção."
        body={
          <>
            68% dos apostadores brasileiros admitem que já perderam o controle e tentaram recuperar
            perdas.
          </>
        }
        disclaimer={{
          source: 'usp',
          year: 2026,
          context: 'Núcleo de Economia Comportamental, estudo sobre decisão sob risco',
          kind: 'academic',
        }}
        tone="positive"
        onContinue={next}
      />
    </StepShell>
  );
}

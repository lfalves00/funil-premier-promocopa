'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuoteFeedback } from '@/components/funnel/quote-feedback';
import { CurveTimelineSchema } from '@/components/funnel/schemas';
import { useFunnelStore } from '@/store/funnel-store';

export function FbCurveStep() {
  const answers = useFunnelStore((s) => s.answers);
  const next = useFunnelStore((s) => s.next);
  const bettingTime = answers['q-betting-time'] as string | undefined;

  const isVeteran = bettingTime === '3-5a' || bettingTime === '5+';

  const props = isVeteran
    ? {
        quote: 'Você já tem experiência. Falta a ferramenta certa.',
        body: <>7 em cada 10 apostadores brasileiros param antes do 2º ano.</>,
      }
    : {
        quote: 'Você tá na fase em que mais apostadores desistem.',
        body: (
          <>
            A diferença entre desistir e continuar é uma só: ter a ferramenta certa pra decidir com
            dado.
          </>
        ),
      };

  return (
    <StepShell stepKey="fb-curve">
      <QuoteFeedback
        imagePlaceholder=""
        visualSchema={
          <CurveTimelineSchema
            highlightStage={isVeteran ? 4 : 1}
            tone={isVeteran ? 'positive' : 'danger'}
          />
        }
        quote={props.quote}
        body={props.body}
        disclaimer={{
          source: 'datafolha',
          year: 2024,
          context: 'Estudo sobre comportamento de apostadores brasileiros',
          kind: 'survey',
        }}
        onContinue={next}
        tone="positive"
      />
    </StepShell>
  );
}

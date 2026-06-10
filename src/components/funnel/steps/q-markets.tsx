'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { MultiSelectList } from '@/components/funnel/multi-select-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { MARKETS_OPTIONS } from '@/data/questions';

export function QMarketsStep() {
  const { current, total } = useQuestionCounter();
  const raw = useFunnelStore((s) => s.answers['q-markets']);
  const values = Array.isArray(raw) ? (raw as string[]) : [];
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="q-markets">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Quais mercados você mais aposta?"
        subtitle="Pode marcar mais de um."
      />
      <MultiSelectList
        options={MARKETS_OPTIONS}
        values={values}
        onChange={(n) => setAnswer('q-markets', n)}
        onContinue={next}
      />
    </StepShell>
  );
}

'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { MultiSelectList } from '@/components/funnel/multi-select-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { HOW_DECIDE_OPTIONS } from '@/data/questions';

export function QHowDecideStep() {
  const { current, total } = useQuestionCounter();
  const raw = useFunnelStore((s) => s.answers['q-how-decide']);
  const values = Array.isArray(raw) ? (raw as string[]) : [];
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="q-how-decide">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Como você geralmente decide em que apostar?"
        subtitle="Pode marcar mais de um."
      />
      <MultiSelectList
        options={HOW_DECIDE_OPTIONS}
        values={values}
        onChange={(n) => setAnswer('q-how-decide', n)}
        onContinue={next}
      />
    </StepShell>
  );
}

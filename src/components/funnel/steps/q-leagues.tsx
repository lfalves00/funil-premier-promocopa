'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { MultiSelectList } from '@/components/funnel/multi-select-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { LEAGUE_OPTIONS } from '@/data/questions';

export function QLeaguesStep() {
  const { current, total } = useQuestionCounter();
  const raw = useFunnelStore((s) => s.answers['q-leagues']);
  const values = Array.isArray(raw) ? (raw as string[]) : [];
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell stepKey="q-leagues">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Em quais ligas/competições você costuma apostar?"
        subtitle="Pode marcar mais de uma."
      />
      <MultiSelectList
        options={LEAGUE_OPTIONS}
        values={values}
        onChange={(n) => setAnswer('q-leagues', n)}
        onContinue={next}
      />
    </StepShell>
  );
}

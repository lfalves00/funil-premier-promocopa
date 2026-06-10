'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { MISSED_OPTIONS } from '@/data/questions';

export function QMissedStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-missed']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-missed', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-missed">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Já perdeu uma entrada boa só porque não teve tempo de analisar?"
      />
      <SingleChoiceList options={MISSED_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

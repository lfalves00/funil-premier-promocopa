'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { STAKE_OPTIONS } from '@/data/questions';

export function QStakeStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-stake']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-stake', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-stake">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Quanto da sua banca você costuma arriscar por aposta?"
      />
      <SingleChoiceList options={STAKE_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

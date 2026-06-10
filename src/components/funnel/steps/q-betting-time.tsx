'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { BETTING_TIME_OPTIONS } from '@/data/questions';

export function QBettingTimeStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-betting-time']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-betting-time', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-betting-time">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Há quanto tempo você aposta em futebol?"
      />
      <SingleChoiceList options={BETTING_TIME_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

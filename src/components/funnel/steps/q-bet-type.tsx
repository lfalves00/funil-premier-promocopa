'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { BET_TYPE_OPTIONS } from '@/data/questions';

export function QBetTypeStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-bet-type']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-bet-type', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-bet-type">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Qual o seu tipo de aposta principal?"
      />
      <SingleChoiceList options={BET_TYPE_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

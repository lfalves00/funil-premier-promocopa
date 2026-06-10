'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { MOTIVATION_OPTIONS } from '@/data/questions';

export function QMotivationStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-motivation']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-motivation', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-motivation">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="O que te trouxe pro mundo das apostas?"
      />
      <SingleChoiceList options={MOTIVATION_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { TIME_OPTIONS } from '@/data/questions';

export function QTimeStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-time']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-time', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-time">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Quanto tempo você tem pra decidir quando vê o jogo começando?"
      />
      <SingleChoiceList options={TIME_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

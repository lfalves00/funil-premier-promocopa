'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { FORMAT_OPTIONS } from '@/data/questions';

export function QFormatStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-format']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-format', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-format">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Você prefere apostar pré-jogo ou ao vivo?"
      />
      <SingleChoiceList options={FORMAT_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

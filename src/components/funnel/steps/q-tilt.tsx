'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { TILT_OPTIONS } from '@/data/questions';

export function QTiltStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-tilt']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-tilt', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-tilt">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Você costuma perder o controle e tentar recuperar a perda?"
        subtitle="Honestidade total. Só você lê isso."
      />
      <SingleChoiceList options={TILT_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

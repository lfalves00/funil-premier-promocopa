'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { CURRENT_RESULT_OPTIONS } from '@/data/questions';

export function QCurrentResultStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-current-result']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-current-result', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-current-result">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="E hoje, qual o resultado real das suas apostas?"
        subtitle="Sinceridade aqui é o que vai te dar o diagnóstico certo."
      />
      <SingleChoiceList options={CURRENT_RESULT_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

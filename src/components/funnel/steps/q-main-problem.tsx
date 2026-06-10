'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { QuestionHeader } from '@/components/funnel/question-header';
import { SingleChoiceList } from '@/components/funnel/single-choice-list';
import { useFunnelStore, useQuestionCounter } from '@/store/funnel-store';
import { MAIN_PROBLEM_OPTIONS } from '@/data/questions';

export function QMainProblemStep() {
  const { current, total } = useQuestionCounter();
  const value = useFunnelStore((s) => s.answers['q-main-problem']) as string | undefined;
  const setAnswer = useFunnelStore((s) => s.setAnswer);
  const next = useFunnelStore((s) => s.next);

  const choose = (id: string) => {
    setAnswer('q-main-problem', id);
    setTimeout(() => next(), 280);
  };

  return (
    <StepShell stepKey="q-main-problem">
      <QuestionHeader
        eyebrow={`Pergunta ${current} de ${total}`}
        title="Qual o seu maior problema com apostas hoje?"
      />
      <SingleChoiceList options={MAIN_PROBLEM_OPTIONS} value={value} onChange={choose} />
    </StepShell>
  );
}

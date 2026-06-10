'use client';

import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useFunnelStore, useCurrentStep, useFunnelProgress } from '@/store/funnel-store';
import type { StepId } from '@/data/questions';
import { initFunnelAnalytics } from '@/lib/faTracker';
import { FunnelHeader } from '@/components/funnel/funnel-header';
import { MeshBg } from '@/components/funnel/mesh-bg';
import { PremierMarkTop } from '@/components/funnel/premier-mark-top';

// Section A
import { QAgeStep } from '@/components/funnel/steps/q-age';
import { QBettingTimeStep } from '@/components/funnel/steps/q-betting-time';
import { QMotivationStep } from '@/components/funnel/steps/q-motivation';
import { FbCurveStep } from '@/components/funnel/steps/fb-curve';
// Section B
import { QFormatStep } from '@/components/funnel/steps/q-format';
import { QBetTypeStep } from '@/components/funnel/steps/q-bet-type';
import { QMarketsStep } from '@/components/funnel/steps/q-markets';
import { QStakeStep } from '@/components/funnel/steps/q-stake';
import { QLeaguesStep } from '@/components/funnel/steps/q-leagues';
import { FbLeaguesStep } from '@/components/funnel/steps/fb-leagues';
// Section C
import { QHowDecideStep } from '@/components/funnel/steps/q-how-decide';
import { QTimeStep } from '@/components/funnel/steps/q-time';
import { QMissedStep } from '@/components/funnel/steps/q-missed';
import { FbMethodStep } from '@/components/funnel/steps/fb-method';
// Section D
import { QCurrentResultStep } from '@/components/funnel/steps/q-current-result';
import { QTiltStep } from '@/components/funnel/steps/q-tilt';
import { FbTiltStep } from '@/components/funnel/steps/fb-tilt';
// Section E
import { QMainProblemStep } from '@/components/funnel/steps/q-main-problem';
// Pré-loading
import { QResolvesStep } from '@/components/funnel/steps/q-resolves';
import { FbMechanismStep } from '@/components/funnel/steps/fb-mechanism';
// Pós-quiz
import { LoadingStep } from '@/components/funnel/steps/loading';
import { DiagnosticStep } from '@/components/funnel/steps/diagnostic';
import { EmailStep } from '@/components/funnel/steps/email';
import { AgitationStep } from '@/components/funnel/steps/agitation';
import { ProofStep } from '@/components/funnel/steps/proof';
import { FuturePacingStep } from '@/components/funnel/steps/future-pacing';
import { ScratchStep } from '@/components/funnel/steps/scratch';
// Variant Promo Copa: troca apenas o offer step pelo bundle recorrente
import { OfferCopaStep } from '@/components/funnel/steps/offer-copa';

const STEP_MAP: Record<StepId, React.ComponentType | null> = {
  welcome: null,
  'q-age': QAgeStep,
  'q-betting-time': QBettingTimeStep,
  'q-motivation': QMotivationStep,
  'fb-curve': FbCurveStep,
  'q-format': QFormatStep,
  'q-bet-type': QBetTypeStep,
  'q-markets': QMarketsStep,
  'q-stake': QStakeStep,
  'q-leagues': QLeaguesStep,
  'fb-leagues': FbLeaguesStep,
  'q-how-decide': QHowDecideStep,
  'q-time': QTimeStep,
  'q-missed': QMissedStep,
  'fb-method': FbMethodStep,
  'q-current-result': QCurrentResultStep,
  'q-tilt': QTiltStep,
  'fb-tilt': FbTiltStep,
  'q-main-problem': QMainProblemStep,
  'q-resolves': QResolvesStep,
  'fb-mechanism': FbMechanismStep,
  loading: LoadingStep,
  diagnostic: DiagnosticStep,
  email: EmailStep,
  agitation: AgitationStep,
  proof: ProofStep,
  'future-pacing': FuturePacingStep,
  scratch: ScratchStep,
  offer: OfferCopaStep,
};

export default function PromoCopaQuizPage() {
  const step = useCurrentStep();
  const { current, total } = useFunnelProgress();
  const start = useFunnelStore((s) => s.start);
  const prev = useFunnelStore((s) => s.prev);
  const goTo = useFunnelStore((s) => s.goTo);

  useEffect(() => {
    start();
    // Boot do Funnel Analytics (Supabase). Idempotente — flag interna
    // garante que upsert de sessão acontece 1x só por aba/sessão.
    void initFunnelAnalytics();
  }, [start]);

  useEffect(() => {
    if (step.id === 'welcome') goTo('q-age');
  }, [step.id, goTo]);

  // Garante que toda transição de passo comece do topo. Sem isso, se o lead
  // scrollou antes de avançar, o próximo passo abre na mesma posição vertical.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [step.id]);

  const Component = STEP_MAP[step.id];
  const showHeader = step.inProgress;
  // Pós-quiz: páginas que NÃO mostram o botão de voltar no header
  const POST_QUIZ_NO_BACK = new Set(['loading', 'diagnostic', 'offer']);
  const showPostQuizBack = !showHeader && !POST_QUIZ_NO_BACK.has(step.id);

  return (
    <div className="relative isolate flex min-h-[100dvh] flex-col">
      <MeshBg variant="soft" />
      {showHeader ? (
        <FunnelHeader current={current} total={total} onBack={prev} showBack={current > 1} />
      ) : (
        step.id !== 'offer' && <PremierMarkTop onBack={prev} showBack={showPostQuizBack} />
      )}
      <AnimatePresence mode="wait">
        {Component ? <Component key={step.id} /> : null}
      </AnimatePresence>
    </div>
  );
}

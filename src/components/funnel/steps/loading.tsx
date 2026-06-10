'use client';

import { StepShell } from '@/components/funnel/step-shell';
import { LoadingWithModals } from '@/components/funnel/loading-with-modals';
import { useFunnelStore } from '@/store/funnel-store';

export function LoadingStep() {
  const next = useFunnelStore((s) => s.next);
  const setAnswer = useFunnelStore((s) => s.setAnswer);

  return (
    <StepShell stepKey="loading" align="center">
      <LoadingWithModals
        steps={[
          {
            label: 'Cruzando suas respostas com o banco do PREMIER',
            durationMs: 4000,
          },
          {
            label: 'Conectando às 50+ fontes esportivas',
            durationMs: 4000,
          },
          {
            label: 'Calculando sua taxa de acerto histórica',
            durationMs: 4000,
          },
          {
            label: 'Montando seu plano personalizado',
            durationMs: 4000,
          },
        ]}
        modals={[
          {
            kind: 'intro',
            title: 'Seu plano tá sendo montado.',
            body: 'Te apresento as 2 funcionalidades principais do app enquanto isso. Leva 30 segundos.',
            ctaLabel: 'Pode mostrar',
            triggerAtOverallPct: 15,
          },
          {
            kind: 'feature',
            eyebrow: 'Funcionalidade 1',
            title: 'Tips Prontas',
            description:
              'A IA monta uma seleção de bilhetes prontos todo dia. Do mais seguro ao mais agressivo. Você escolhe o perfil e copia.',
            gifSrc: '/brand/loading/tips-ai.gif',
            gifLabel: 'Demo · Tips Prontas',
            ctaLabel: 'Continuar',
            triggerAtOverallPct: 30,
          },
          {
            kind: 'feature',
            eyebrow: 'Funcionalidade 2',
            title: 'TIPS AI',
            description:
              'Quando você quer um jogo específico, é só pedir. Diz o confronto e o retorno que busca, a IA cruza os dados e devolve a entrada pronta.',
            gifSrc: '/brand/loading/tips-pronta.gif',
            gifLabel: 'Demo · TIPS AI',
            ctaLabel: 'Entendi',
            triggerAtOverallPct: 60,
          },
        ]}
        onComplete={next}
        onAnswer={(idx, ans) => setAnswer(`loading-modal-${idx}` as never, ans)}
      />
    </StepShell>
  );
}

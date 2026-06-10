import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { STEPS, type StepId, getOptionMeta } from '@/data/questions';
import {
  shouldShowLeaguesFeedback,
  shouldShowMethodFeedback,
  shouldShowTiltFeedback,
} from '@/lib/score';
import { trackAnswered } from '@/lib/faTracker';
import type { FunnelAnswers } from '@/types/funnel';

/**
 * Helper centralizado: monta o objeto `step` no formato esperado pelo
 * faTracker (id/index/nome/tipo) a partir do catálogo STEPS.
 */
export function getStepMeta(stepId: StepId) {
  const idx = STEPS.findIndex((s) => s.id === stepId);
  if (idx === -1) return { id: stepId };
  const s = STEPS[idx];
  return { id: s.id, index: idx, nome: s.label, tipo: s.type };
}

interface FunnelState {
  currentStepId: StepId;
  answers: FunnelAnswers;
  email: string | null;
  scratchRevealed: boolean;
  startedAt: string | null;
  completedAt: string | null;
}

interface FunnelActions {
  setAnswer: (stepId: StepId, value: FunnelAnswers[string]) => void;
  setEmail: (email: string) => void;
  setScratchRevealed: () => void;
  next: () => void;
  prev: () => void;
  goTo: (stepId: StepId) => void;
  start: () => void;
  complete: () => void;
  reset: () => void;
}

const initialState: FunnelState = {
  currentStepId: 'welcome',
  answers: {},
  email: null,
  scratchRevealed: false,
  startedAt: null,
  completedAt: null,
};

const stepIdToIndex = (id: StepId) => STEPS.findIndex((s) => s.id === id);

const CONDITIONAL_CHECKERS: Partial<Record<StepId, (a: FunnelAnswers) => boolean>> = {
  'fb-leagues': shouldShowLeaguesFeedback,
  'fb-method': shouldShowMethodFeedback,
  'fb-tilt': shouldShowTiltFeedback,
  // Email gate fora do fluxo por enquanto. Mantemos o componente no
  // projeto pra reativar via mudança de flag (basta remover essa entrada).
  email: () => false,
  // Pergunta de tipo de aposta (simples/múltipla) também desativada
  // pra encolher o quiz pra 14 perguntas. Mesma lógica do email.
  'q-bet-type': () => false,
};

function shouldStepShow(id: StepId, answers: FunnelAnswers): boolean {
  const step = STEPS.find((s) => s.id === id);
  if (!step) return false;
  if (!step.conditional) return true;
  const checker = CONDITIONAL_CHECKERS[id];
  return checker ? checker(answers) : true;
}

function findNextVisible(currentIdx: number, answers: FunnelAnswers, direction: 1 | -1): number {
  let idx = currentIdx + direction;
  while (idx >= 0 && idx < STEPS.length) {
    if (shouldStepShow(STEPS[idx].id, answers)) return idx;
    idx += direction;
  }
  return currentIdx;
}

export const useFunnelStore = create<FunnelState & FunnelActions>()(
  persist(
    immer((set) => ({
      ...initialState,
      setAnswer: (stepId, value) =>
        set((state) => {
          state.answers[stepId] = value;
          // Fire-and-forget pro Supabase. Não dá await aqui (sync action).
          // Pra multi-choice (value=array), serializa ids como CSV no campo
          // `value` e usa o primeiro id como `option.id` (1:1 na fa_options).
          const step = getStepMeta(stepId);
          if (Array.isArray(value)) {
            const firstId = value[0];
            if (firstId) {
              const meta = getOptionMeta(stepId, firstId);
              void trackAnswered(step, meta ?? { id: firstId }, value.join(','));
            }
          } else if (typeof value === 'string' && value) {
            const meta = getOptionMeta(stepId, value);
            void trackAnswered(step, meta ?? { id: value });
          }
        }),
      setEmail: (email) =>
        set((state) => {
          state.email = email;
        }),
      setScratchRevealed: () =>
        set((state) => {
          state.scratchRevealed = true;
        }),
      next: () =>
        set((state) => {
          const idx = stepIdToIndex(state.currentStepId);
          const nextIdx = findNextVisible(idx, state.answers, 1);
          state.currentStepId = STEPS[nextIdx].id;
        }),
      prev: () =>
        set((state) => {
          const idx = stepIdToIndex(state.currentStepId);
          const prevIdx = findNextVisible(idx, state.answers, -1);
          state.currentStepId = STEPS[prevIdx].id;
        }),
      goTo: (stepId) =>
        set((state) => {
          state.currentStepId = stepId;
        }),
      start: () =>
        set((state) => {
          if (!state.startedAt) state.startedAt = new Date().toISOString();
        }),
      complete: () =>
        set((state) => {
          state.completedAt = new Date().toISOString();
        }),
      reset: () => set(() => ({ ...initialState })),
    })),
    {
      name: 'premier-funnel-v3',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

/**
 * Posição na barra. Considera só steps `inProgress`. Conditional steps que
 * não vão ser exibidos não contam (o denominador encolhe).
 */
export function useFunnelProgress() {
  const currentStepId = useFunnelStore((s) => s.currentStepId);
  const answers = useFunnelStore((s) => s.answers);
  const visible = STEPS.filter((s) => s.inProgress && shouldStepShow(s.id, answers));
  const total = visible.length;
  const idx = visible.findIndex((s) => s.id === currentStepId);
  const current = idx === -1 ? 0 : idx + 1;
  return { current, total };
}

export function useCurrentStep() {
  const currentStepId = useFunnelStore((s) => s.currentStepId);
  return STEPS.find((s) => s.id === currentStepId)!;
}

/**
 * Conta só perguntas (não feedbacks). Usado nos eyebrows tipo "Pergunta X de 17".
 */
export function useQuestionCounter() {
  const currentStepId = useFunnelStore((s) => s.currentStepId);
  const questionSteps = STEPS.filter(
    (s) => s.type === 'single-choice' || s.type === 'multi-choice',
  );
  const total = questionSteps.length;
  const idx = questionSteps.findIndex((s) => s.id === currentStepId);
  return { current: idx + 1, total, isQuestion: idx !== -1 };
}

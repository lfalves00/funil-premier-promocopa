'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import Image from 'next/image';
import { ArrowRight, ChevronRight, Film, Sparkles, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface LoadingStep {
  label: string;
  durationMs?: number;
}

export interface LoadingModalOption {
  label: string;
  emoji?: string;
}

export interface LoadingQuestionModal {
  kind?: 'question';
  question: string;
  subtitle?: string;
  options: LoadingModalOption[];
  afterStepIndex: number;
}

export interface LoadingFeatureModal {
  kind: 'feature';
  eyebrow: string;
  title: string;
  description: string;
  /** Path do GIF da feature (renderiza dentro do mockup de celular). */
  gifSrc?: string;
  /** Texto fallback exibido quando não há gifSrc. */
  gifLabel: string;
  bullets?: string[];
  ctaLabel?: string;
  /** Dispara quando o progresso geral cruzar essa porcentagem (0–100). */
  triggerAtOverallPct: number;
}

/** Mensagem curta que pausa a análise pra avisar o lead do tour de features. */
export interface LoadingIntroModal {
  kind: 'intro';
  title: string;
  body: string;
  ctaLabel?: string;
  /** Dispara quando o progresso geral cruzar essa porcentagem (0–100). */
  triggerAtOverallPct: number;
}

export type LoadingModal = LoadingQuestionModal | LoadingFeatureModal | LoadingIntroModal;

interface LoadingWithModalsProps {
  steps: LoadingStep[];
  modals?: LoadingModal[];
  /** @deprecated Sem efeito — bloco de depoimentos removido pra simplificar a UX. */
  testimonials?: { name: string; quote: string }[];
  onComplete?: () => void;
  onAnswer?: (modalIndex: number, answer: string) => void;
  className?: string;
}

function isFeatureModal(m: LoadingModal): m is LoadingFeatureModal {
  return m.kind === 'feature';
}
function isIntroModal(m: LoadingModal): m is LoadingIntroModal {
  return m.kind === 'intro';
}

export function LoadingWithModals({
  steps,
  modals = [],
  onComplete,
  onAnswer,
  className,
}: LoadingWithModalsProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);
  const [activeModalIdx, setActiveModalIdx] = useState<number | null>(null);

  const stepsRef = useRef(steps);
  const modalsRef = useRef(modals);
  const onCompleteRef = useRef(onComplete);
  const stepProgressRef = useRef(stepProgress);
  const shownModalsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    stepsRef.current = steps;
  }, [steps]);
  useEffect(() => {
    modalsRef.current = modals;
  }, [modals]);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);
  useEffect(() => {
    stepProgressRef.current = stepProgress;
  }, [stepProgress]);

  /** Progresso geral 0–100, ponderado por durationMs de cada step. */
  const totalDuration = steps.reduce((s, st) => s + (st.durationMs ?? 2400), 0) || 1;
  const elapsedDuration =
    steps.slice(0, stepIdx).reduce((s, st) => s + (st.durationMs ?? 2400), 0) +
    ((steps[stepIdx]?.durationMs ?? 0) * stepProgress) / 100;
  const overall = Math.min(100, (elapsedDuration / totalDuration) * 100);

  useEffect(() => {
    if (activeModalIdx !== null) return;
    if (stepIdx >= stepsRef.current.length) {
      onCompleteRef.current?.();
      return;
    }
    const allSteps = stepsRef.current;
    const duration = allSteps[stepIdx]?.durationMs ?? 2400;
    const totalMs = allSteps.reduce((s, st) => s + (st.durationMs ?? 2400), 0) || 1;
    const elapsedBefore = allSteps
      .slice(0, stepIdx)
      .reduce((s, st) => s + (st.durationMs ?? 2400), 0);

    // Resume do ponto onde paramos (pra modais não resetarem a barra).
    const offsetMs = (stepProgressRef.current / 100) * duration;
    const startedAt = Date.now() - offsetMs;

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setStepProgress(pct);

      // Checa qualquer modal pendente cujo trigger de % geral foi atingido.
      const overallPct = ((elapsedBefore + (duration * pct) / 100) / totalMs) * 100;
      for (let i = 0; i < modalsRef.current.length; i++) {
        if (shownModalsRef.current.has(i)) continue;
        const m = modalsRef.current[i];
        const trigger = m.kind === 'intro' || m.kind === 'feature' ? m.triggerAtOverallPct : null;
        if (trigger !== null && overallPct >= trigger) {
          shownModalsRef.current.add(i);
          window.clearInterval(interval);
          setActiveModalIdx(i);
          return;
        }
      }

      if (pct >= 100) {
        window.clearInterval(interval);
        setStepProgress(0);
        setStepIdx((s) => s + 1);
      }
    }, 50);

    return () => window.clearInterval(interval);
  }, [stepIdx, activeModalIdx]);

  const closeAndAdvance = (answer?: string) => {
    if (activeModalIdx === null) return;
    if (answer !== undefined) onAnswer?.(activeModalIdx, answer);
    setActiveModalIdx(null);
    // Todo modal usa trigger por %: retoma do ponto onde pausou, sem avançar step.
  };

  const totalFeatureModals = modals.filter(isFeatureModal).length;
  const activeModal = activeModalIdx !== null ? modals[activeModalIdx] : null;
  const featureIndex =
    activeModal && isFeatureModal(activeModal)
      ? modals.filter((m, i) => isFeatureModal(m) && i <= activeModalIdx!).length
      : 0;

  return (
    <div
      className={cn(
        'border-pfc-border bg-pfc-surface pfc-shadow-card relative w-full overflow-hidden rounded-[20px] border',
        className,
      )}
    >
      {/* ── HEADER BAR (mesma linguagem do gauge do diagnóstico) ── */}
      <header className="border-pfc-border bg-pfc-surface-alt/60 flex items-center gap-2.5 border-b px-4 py-3">
        <span className="bg-pfc-positive-50 border-pfc-green-cta/25 relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border">
          <Image
            src="/brand/black-favicon.png"
            alt=""
            width={64}
            height={64}
            className="h-full w-full scale-[1.9] object-contain"
          />
        </span>
        <div className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="text-pfc-ink text-[12px] font-bold tracking-[0.06em] uppercase">
            Análise em tempo real
          </span>
          <span className="text-pfc-ink-muted truncate text-[10px] font-medium">
            {steps[stepIdx]?.label ?? 'Finalizando seu plano'}
          </span>
        </div>
        <span className="text-pfc-green-cta inline-flex shrink-0 items-center gap-1 text-[9.5px] font-bold tracking-[0.14em] uppercase">
          <motion.span
            className="bg-pfc-green-cta inline-block h-1.5 w-1.5 rounded-full"
            animate={{ opacity: [1, 0.35, 1], scale: [1, 0.8, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          Live
        </span>
      </header>

      {/* ── PROGRESSO GERAL ── */}
      <div className="bg-gradient-to-b from-[var(--pfc-positive-50)] to-transparent px-5 pt-5 pb-6">
        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-pfc-ink-muted text-[10px] font-bold tracking-[0.14em] uppercase">
              Progresso da análise
            </span>
            <span className="text-pfc-ink text-[11px] leading-tight font-medium">
              Cruzando seu perfil com o banco do PREMIER.
            </span>
          </div>
          <span className="text-pfc-green-cta text-[36px] leading-none font-extrabold tabular-nums">
            {Math.round(overall)}
            <span className="text-[18px]">%</span>
          </span>
        </div>
        <div className="bg-pfc-border/50 mt-3 h-2 w-full overflow-hidden rounded-full">
          <motion.div
            className="bg-pfc-green-cta h-full rounded-full"
            initial={false}
            animate={{ width: `${overall}%` }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{
              boxShadow: '0 0 12px rgba(22,163,74,0.45)',
            }}
          />
        </div>
      </div>

      <AnimatePresence>
        {activeModal && (
          <ModalShell
            modal={activeModal}
            indexLabel={
              isFeatureModal(activeModal) ? `${featureIndex} de ${totalFeatureModals}` : ''
            }
            onClose={closeAndAdvance}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────────── modal shell ─────────────────────────────── */

function ModalShell({
  modal,
  indexLabel,
  onClose,
}: {
  modal: LoadingModal;
  indexLabel: string;
  onClose: (answer?: string) => void;
}) {
  const isCompact = isIntroModal(modal);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-pfc-ink/45 fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.94, y: 14, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 14, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className={cn(
          'bg-pfc-surface pfc-shadow-card my-auto flex max-h-[92vh] w-full flex-col overflow-y-auto rounded-[20px]',
          isCompact ? 'max-w-[340px] gap-4 p-6' : 'max-w-[380px] gap-3.5 p-5',
        )}
      >
        {isFeatureModal(modal) ? (
          <FeatureModalContent
            modal={modal}
            indexLabel={indexLabel}
            onContinue={() => onClose(modal.title)}
          />
        ) : isIntroModal(modal) ? (
          <IntroModalContent modal={modal} onContinue={() => onClose()} />
        ) : (
          <QuestionModalContent
            modal={modal}
            indexLabel={indexLabel}
            onAnswer={(answer) => onClose(answer)}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────── intro modal ──────────────────────────────── */

function IntroModalContent({
  modal,
  onContinue,
}: {
  modal: LoadingIntroModal;
  onContinue: () => void;
}) {
  return (
    <>
      <div className="flex flex-col items-center gap-3 pt-1 text-center">
        <span className="bg-pfc-positive-50 border-pfc-green-cta/30 inline-flex h-12 w-12 items-center justify-center rounded-full border">
          <Sparkles className="text-pfc-green-cta h-5 w-5" />
        </span>
        <h4 className="text-pfc-ink text-[20px] leading-[1.2] font-semibold">
          <Balancer>{modal.title}</Balancer>
        </h4>
        <p className="text-pfc-ink-body text-[13px] leading-relaxed">
          <Balancer>{modal.body}</Balancer>
        </p>
      </div>
      <motion.button
        type="button"
        onClick={onContinue}
        whileTap={{ scale: 0.98 }}
        className="bg-pfc-green-cta pfc-shadow-cta pfc-cta-glow group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full px-6 text-base font-semibold text-white transition-all"
        style={{ minHeight: 52 }}
      >
        {modal.ctaLabel ?? 'Pode mostrar'}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </motion.button>
    </>
  );
}

/* ─────────────────────────── feature modal ─────────────────────────────── */

function FeatureModalContent({
  modal,
  indexLabel,
  onContinue,
}: {
  modal: LoadingFeatureModal;
  indexLabel: string;
  onContinue: () => void;
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="bg-pfc-positive-50 text-pfc-green-cta inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.14em] uppercase">
          <Wand2 className="h-3 w-3" />
          {modal.eyebrow}
        </span>
        <span className="text-pfc-ink-muted text-[10px] font-bold tabular-nums">{indexLabel}</span>
      </div>

      <h4 className="text-pfc-ink text-[21px] leading-[1.18] font-semibold">
        <Balancer>{modal.title}</Balancer>
      </h4>

      <p className="text-pfc-ink-body text-[13px] leading-relaxed">{modal.description}</p>

      <GifPlaceholder label={modal.gifLabel} src={modal.gifSrc} />

      <motion.button
        type="button"
        onClick={onContinue}
        whileTap={{ scale: 0.98 }}
        className="bg-pfc-green-cta pfc-shadow-cta pfc-cta-glow group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full px-6 text-base font-semibold text-white transition-all"
        style={{ minHeight: 52 }}
      >
        {modal.ctaLabel ?? 'Próximo'}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </motion.button>
    </>
  );
}

/* ─────────────────────────── question modal ────────────────────────────── */

function QuestionModalContent({
  modal,
  indexLabel,
  onAnswer,
}: {
  modal: LoadingQuestionModal;
  indexLabel: string;
  onAnswer: (answer: string) => void;
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="bg-pfc-positive-50 text-pfc-green-cta inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.14em] uppercase">
          <Sparkles className="h-3 w-3" />
          Pra personalizar
        </span>
        <span className="text-pfc-ink-muted text-[10px] font-bold tabular-nums">{indexLabel}</span>
      </div>

      <h4 className="text-pfc-ink text-[18px] leading-snug font-semibold">
        <Balancer>{modal.question}</Balancer>
      </h4>

      <div
        className={
          modal.options.length === 2 ? 'grid grid-cols-2 gap-2.5 pt-1' : 'flex flex-col gap-2'
        }
      >
        {modal.options.map((opt, i) =>
          modal.options.length === 2 ? (
            <YesNoButton
              key={opt.label}
              option={opt}
              index={i}
              onClick={() => onAnswer(opt.label)}
            />
          ) : (
            <ModalOptionButton
              key={opt.label}
              option={opt}
              index={i}
              onClick={() => onAnswer(opt.label)}
            />
          ),
        )}
      </div>
    </>
  );
}

function ModalOptionButton({
  option,
  index,
  onClick,
}: {
  option: LoadingModalOption;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.05 }}
    >
      <motion.button
        type="button"
        onClick={onClick}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'group bg-pfc-surface border-pfc-border hover:border-pfc-green-accent/60 pfc-shadow-soft',
          'flex w-full items-center gap-3 rounded-[12px] border px-3.5 py-3 transition-all',
        )}
      >
        {option.emoji && (
          <span className="text-xl leading-none" aria-hidden>
            {option.emoji}
          </span>
        )}
        <span className="text-pfc-ink-body group-hover:text-pfc-ink flex-1 text-left text-[14px] font-semibold">
          {option.label}
        </span>
        <ChevronRight className="text-pfc-ink-muted group-hover:text-pfc-green-cta h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </motion.button>
    </motion.li>
  );
}

function YesNoButton({
  option,
  index,
  onClick,
}: {
  option: LoadingModalOption;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.05 }}
      className={cn(
        'bg-pfc-surface-alt hover:bg-pfc-positive-50 text-pfc-ink-body',
        'hover:text-pfc-green-cta flex h-14 w-full items-center justify-center',
        'rounded-[14px] text-[16px] font-bold transition-all',
        'active:bg-pfc-positive-50 active:text-pfc-green-cta',
      )}
    >
      {option.label}
    </motion.button>
  );
}

/* ─────────────────────────── gif placeholder ───────────────────────────── */

function GifPlaceholder({ label, src }: { label: string; src?: string }) {
  return (
    <div className="flex justify-center py-0.5">
      <div className="bg-pfc-ink/95 mx-auto rounded-[28px] p-[5px] shadow-[0_14px_32px_-16px_rgba(22,38,26,.5)]">
        <div className="relative aspect-[9/19.5] w-[180px] overflow-hidden rounded-[22px] bg-black">
          <div className="bg-pfc-ink/90 absolute top-1.5 left-1/2 z-20 h-1 w-12 -translate-x-1/2 rounded-full" />
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={label}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : (
            <div className="from-pfc-ink-muted/25 to-pfc-ink/50 absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                <Film className="h-6 w-6 text-white/85" strokeWidth={1.8} />
              </div>
              <span className="px-2 text-center text-[10px] leading-tight font-bold tracking-[0.14em] text-white/90 uppercase">
                {label}
              </span>
              <span className="text-[8.5px] font-medium tracking-[0.18em] text-white/55 uppercase">
                [gravação do app]
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

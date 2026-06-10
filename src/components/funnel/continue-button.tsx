'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { trackClicked, navigateToEnrichedCheckout } from '@/lib/faTracker';
import { useFunnelStore, getStepMeta } from '@/store/funnel-store';

interface ContinueButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  /**
   * Quando presente, renderiza o CTA como `<a href>` em vez de `<button>`.
   * Isso permite que o Google Tag Manager dispare nativamente o evento
   * `gtm.linkClick` (trigger "Click - Just Links") em cliques no CTA.
   */
  href?: string;
  /** ID do elemento — usado pelo GTM para identificar o link clicado. */
  id?: string;
  /** Atributo target do anchor (ex: "_blank"). Só vale se href estiver setado. */
  target?: string;
  /** Atributo rel do anchor. Defaults para "noopener noreferrer" em target="_blank". */
  rel?: string;
}

export function ContinueButton({
  children,
  onClick,
  disabled,
  variant = 'primary',
  className,
  type = 'button',
  href,
  id,
  target,
  rel,
}: ContinueButtonProps) {
  // Track click no step atual + delega pro onClick original.
  // Centralizado aqui: qualquer ContinueButton em qualquer step já vai
  // emitir trackClicked sem precisar plugar tela a tela.
  const currentStepId = useFunnelStore((s) => s.currentStepId);
  const handleButtonClick = () => {
    void trackClicked(getStepMeta(currentStepId));
    onClick?.();
  };
  // No modo anchor: além de track, enriquece a URL com src + utm_*
  // (cookies + URL atual) antes de navegar. Cmd/ctrl/middle click
  // continua nativo do browser.
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    void trackClicked(getStepMeta(currentStepId));
    onClick?.();
    if (href) navigateToEnrichedCheckout(e, href);
  };

  const classes = cn(
    'inline-flex h-13 w-full items-center justify-center rounded-full px-6 text-base font-semibold transition-all',
    'focus-visible:ring-pfc-green-accent/40 focus-visible:ring-4 focus-visible:outline-none',
    variant === 'primary'
      ? 'bg-pfc-green-cta pfc-shadow-cta pfc-cta-glow text-white'
      : 'text-pfc-ink-body hover:bg-pfc-surface-alt bg-transparent',
    disabled && 'cursor-not-allowed opacity-40 shadow-none pointer-events-none',
    className,
  );

  // Quando há href, renderiza como anchor — GTM identifica como gtm.linkClick.
  if (href) {
    const computedRel = rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined);
    return (
      <motion.a
        href={href}
        id={id}
        className={classes}
        target={target}
        rel={computedRel}
        aria-disabled={disabled || undefined}
        onClick={handleAnchorClick}
        whileTap={disabled ? undefined : { scale: 0.98 }}
        style={{ minHeight: 52 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      id={id}
      onClick={handleButtonClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={classes}
      style={{ minHeight: 52 }}
    >
      {children}
    </motion.button>
  );
}

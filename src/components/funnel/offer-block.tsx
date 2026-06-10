'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ContinueButton } from './continue-button';
import { PaymentLogo, type PaymentMethod } from './payment-logo';
import { cn } from '@/lib/utils';

const DEFAULT_PAYMENT_METHODS: PaymentMethod[] = [
  'pix',
  'mercadopago',
  'visa',
  'mastercard',
  'elo',
  'applepay',
  'googlepay',
];

interface OfferBlockProps {
  priceFrom?: string;
  priceTo?: string;
  installments?: string;
  ctaLabel?: string;
  onCta?: () => void;
  /**
   * URL de checkout. Quando passada, o CTA vira `<a href>` —
   * o GTM identifica nativamente como `gtm.linkClick`.
   */
  ctaHref?: string;
  /** ID DOM do CTA (usado por GTM/analytics pra identificar o link). */
  ctaId?: string;
  /** Classe extra opcional no CTA. */
  ctaClassName?: string;
  initialSeconds?: number;
  /** Se fornecido, controla o timer externamente. Desliga o timer interno. */
  controlledRemaining?: number;
  bonusDisclaimer?: string;
  /** Quando passado, mostra bandeiras de pagamento + disclaimer abaixo do CTA */
  paymentMethods?: PaymentMethod[] | null;
  className?: string;
}

function formatTime(s: number) {
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  if (days > 0) {
    return `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m`;
  }
  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function OfferBlock({
  priceFrom = 'R$ 197,00',
  priceTo = 'R$ 37,90',
  installments,
  ctaLabel = 'QUERO O PREMIER',
  onCta,
  ctaHref,
  ctaId = 'cta-offer-block',
  ctaClassName,
  initialSeconds = 5 * 60,
  controlledRemaining,
  bonusDisclaimer = 'Bônus em casa parceira sujeito a disponibilidade e termos da casa.',
  paymentMethods = DEFAULT_PAYMENT_METHODS,
  className,
}: OfferBlockProps) {
  const isControlled = controlledRemaining !== undefined;
  const [internalRemaining, setInternalRemaining] = useState(initialSeconds);
  const remaining = isControlled ? controlledRemaining : internalRemaining;

  useEffect(() => {
    if (isControlled) return;
    if (internalRemaining <= 0) return;
    const t = setInterval(() => setInternalRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [internalRemaining, isControlled]);

  return (
    <section
      className={cn(
        'pfc-shadow-card bg-pfc-surface border-pfc-border w-full overflow-hidden rounded-[14px] border',
        className,
      )}
    >
      <div className="bg-pfc-ink text-pfc-amber flex items-center justify-between px-4 py-2 text-xs font-semibold tracking-wider uppercase">
        <span>Oferta termina em</span>
        <span className="tabular-nums">{formatTime(remaining)}</span>
      </div>
      <div className="flex flex-col items-center gap-4 px-5 py-6">
        <div className="text-pfc-green-cta flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Acesso vitalício · compra única
        </div>
        <div className="flex flex-col items-center">
          <span className="text-pfc-ink-placeholder text-base line-through">{priceFrom}</span>
          <span className="text-pfc-green-neon text-5xl leading-none font-semibold tracking-tight">
            {priceTo}
          </span>
          {installments && <span className="text-pfc-ink-muted mt-1 text-xs">{installments}</span>}
        </div>
        <ContinueButton
          onClick={onCta}
          href={ctaHref}
          id={ctaId}
          className={cn('mt-1', ctaClassName)}
        >
          {ctaLabel}
        </ContinueButton>
        {paymentMethods && paymentMethods.length > 0 && (
          <div className="flex w-full flex-col gap-2">
            <div
              className="grid w-full items-center gap-x-1.5"
              style={{ gridTemplateColumns: `repeat(${paymentMethods.length}, minmax(0, 1fr))` }}
            >
              {paymentMethods.map((m) => (
                <PaymentLogo key={m} method={m} height={20} />
              ))}
            </div>
            <p className="text-pfc-ink-muted text-center text-[10.5px] leading-snug">
              Compra processada com criptografia. Você não compartilha dados de cartão com a gente.
            </p>
          </div>
        )}
      </div>
      {bonusDisclaimer && (
        <p className="text-pfc-ink-muted bg-pfc-surface-alt/60 border-pfc-border border-t px-4 py-2.5 text-[10.5px] leading-tight">
          {bonusDisclaimer}
        </p>
      )}
    </section>
  );
}

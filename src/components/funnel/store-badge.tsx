import { cn } from '@/lib/utils';

type Store = 'app-store' | 'play-store';

interface StoreBadgeProps {
  store: Store;
  size?: 'sm' | 'md';
  /** Quando true, mostra só ícone + nome principal (sem "Baixe na" / "Disponível no") */
  compact?: boolean;
  className?: string;
}

/**
 * Badge minimalista das stores. Placeholder estilizado no padrão
 * "preto + ícone + 'Baixar na' + nome".
 *
 * NOTA: Apple e Google publicam badges oficiais com guidelines de uso.
 * Antes do go-live trocar por SVGs oficiais da Apple e do Google.
 */
export function StoreBadge({ store, size = 'sm', compact = false, className }: StoreBadgeProps) {
  const isApple = store === 'app-store';
  // Badge renderizado como <span> não-interativo. O lead não tem o que
  // fazer clicando aqui — o download real do app é tratado em outro
  // momento do fluxo (pós-compra). Religar como link no futuro é só
  // trocar pra <a href={...}> com URL real.
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-md bg-black px-2.5 text-white select-none',
        size === 'md' ? 'h-10' : 'h-8',
        compact ? 'py-0' : 'py-1',
        className,
      )}
      aria-label={isApple ? 'Selo App Store' : 'Selo Google Play'}
    >
      {isApple ? (
        <AppleIcon size={size === 'md' ? 20 : 16} />
      ) : (
        <PlayIcon size={size === 'md' ? 20 : 16} />
      )}
      {compact ? (
        <span
          className={cn(
            'font-bold tracking-tight',
            size === 'md' ? 'text-[14px]' : 'text-[11.5px]',
          )}
        >
          {isApple ? 'App Store' : 'Google Play'}
        </span>
      ) : (
        <span className="flex flex-col items-start leading-none">
          <span
            className={cn('font-medium opacity-80', size === 'md' ? 'text-[9px]' : 'text-[7px]')}
            style={{ letterSpacing: '0.04em' }}
          >
            {isApple ? 'Baixe na' : 'Disponível no'}
          </span>
          <span
            className={cn(
              'font-bold tracking-tight',
              size === 'md' ? 'text-[13px]' : 'text-[10.5px]',
            )}
          >
            {isApple ? 'App Store' : 'Google Play'}
          </span>
        </span>
      )}
    </span>
  );
}

function AppleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.61-2.2.43-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function PlayIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="play-grad-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="100%" stopColor="#0073E6" />
        </linearGradient>
        <linearGradient id="play-grad-2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFCE00" />
          <stop offset="100%" stopColor="#FF9100" />
        </linearGradient>
        <linearGradient id="play-grad-3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF3D00" />
          <stop offset="100%" stopColor="#C30049" />
        </linearGradient>
        <linearGradient id="play-grad-4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00F076" />
          <stop offset="100%" stopColor="#00A350" />
        </linearGradient>
      </defs>
      <path d="M3.6 2.6 13.5 12 3.6 21.4z" fill="url(#play-grad-1)" />
      <path d="M3.6 2.6 17 10.4 13.5 12z" fill="url(#play-grad-2)" />
      <path d="M3.6 21.4 13.5 12 17 13.6z" fill="url(#play-grad-3)" />
      <path d="M17 10.4 13.5 12 17 13.6 20.5 12z" fill="url(#play-grad-4)" />
    </svg>
  );
}

'use client';

import { ChevronLeft } from 'lucide-react';
import { ProgressBar } from './progress-bar';
import { PremierLogoStack } from './premier-logo-stack';
import { cn } from '@/lib/utils';

interface FunnelHeaderProps {
  current: number;
  total: number;
  onBack?: () => void;
  showBack?: boolean;
  showCounter?: boolean;
  className?: string;
}

export function FunnelHeader({
  current,
  total,
  onBack,
  showBack = true,
  showCounter = true,
  className,
}: FunnelHeaderProps) {
  return (
    <header
      className={cn(
        'bg-pfc-bg/90 border-pfc-border sticky top-0 z-30 w-full border-b backdrop-blur-md',
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-md items-center gap-3 px-4 py-3">
        {showBack && onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Voltar"
            className="text-pfc-ink-muted hover:text-pfc-ink -ml-1 flex h-9 w-9 items-center justify-center rounded-full"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        ) : (
          <span className="-ml-1 h-9 w-9" aria-hidden />
        )}
        <div className="flex flex-1 items-center justify-center">
          <PremierLogoStack size={150} priority />
        </div>
        <span className="-mr-1 h-9 w-9" aria-hidden />
      </div>
      <div className="mx-auto w-full max-w-md px-4 pb-3">
        <ProgressBar current={current} total={total} showCounter={false} />
      </div>
    </header>
  );
}

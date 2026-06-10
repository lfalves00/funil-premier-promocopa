'use client';

import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { PremierLogoStack } from './premier-logo-stack';
import { cn } from '@/lib/utils';

interface PremierMarkTopProps {
  className?: string;
  size?: number;
  onBack?: () => void;
  showBack?: boolean;
}

/**
 * Selo do PREMIER no topo das telas pós-quiz (loading, diagnostic, email,
 * agitation, proof, future-pacing, offer). Favicon + wordmark "Premier FC"
 * em cinza, estilo Liven: pequeno, centralizado, sempre presente.
 */
export function PremierMarkTop({
  className,
  size = 150,
  onBack,
  showBack = false,
}: PremierMarkTopProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('mx-auto flex w-full max-w-md items-center gap-3 px-4 pt-6 pb-2', className)}
    >
      {showBack && onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar"
          className="text-pfc-ink-muted hover:text-pfc-ink -ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      ) : (
        <span className="-ml-1 h-9 w-9 shrink-0" aria-hidden />
      )}
      <div className="flex flex-1 items-center justify-center">
        <PremierLogoStack size={size} priority />
      </div>
      <span className="-mr-1 h-9 w-9 shrink-0" aria-hidden />
    </motion.div>
  );
}

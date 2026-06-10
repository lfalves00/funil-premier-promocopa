'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OptionCardProps {
  label: string;
  emoji?: string;
  image?: string;
  imageAlt?: string;
  selected?: boolean;
  onClick?: () => void;
  /**
   * Mantido por compatibilidade com chamadas existentes — o render agora
   * decide automaticamente: imagem > emoji > nada. Não tem mais efeito.
   * @deprecated
   */
  variant?: 'default' | 'with-image';
}

export function OptionCard({
  label,
  emoji,
  image,
  imageAlt,
  selected = false,
  onClick,
}: OptionCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'group bg-pfc-surface relative flex w-full items-center gap-3 rounded-[14px] border px-4 py-4 text-left transition-all duration-150',
        'pfc-shadow-soft hover:border-pfc-green-accent/60',
        selected
          ? 'border-pfc-green-accent/40 bg-pfc-positive-50 ring-pfc-green-accent/20 ring-2'
          : 'border-pfc-border',
      )}
    >
      {/* Imagem tem prioridade sobre emoji.
          - Se `image` está setada (ex.: q-leagues), renderiza a logo via next/image.
          - Senão, se `emoji` está setado, renderiza o emoji.
          - Senão, nada (mantém label cheio). */}
      {image ? (
        <span className="bg-pfc-surface-alt relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg">
          <Image
            src={image}
            alt={imageAlt ?? label}
            fill
            sizes="48px"
            className="object-cover"
          />
        </span>
      ) : emoji ? (
        <span className="text-2xl leading-none" aria-hidden>
          {emoji}
        </span>
      ) : null}
      <span
        className={cn(
          'flex-1 font-medium',
          selected ? 'text-pfc-ink' : 'text-pfc-ink-body group-hover:text-pfc-ink',
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all',
          selected
            ? 'border-pfc-green-accent bg-pfc-green-accent text-white'
            : 'border-pfc-border bg-transparent',
        )}
        aria-hidden
      >
        {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
    </motion.button>
  );
}

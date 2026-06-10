'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Persona } from '@/lib/score';
import { cn } from '@/lib/utils';

interface PersonaCardProps {
  persona: Persona;
  className?: string;
}

/**
 * Badge do perfil derivado das respostas. Usa o favicon hexagonal do
 * PREMIER como motif/selo à esquerda — reforça ID visual da marca.
 */
export function PersonaCard({ persona, className }: PersonaCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'border-pfc-border bg-pfc-surface pfc-shadow-soft flex items-center gap-3 rounded-[16px] border p-4',
        className,
      )}
    >
      <div className="bg-pfc-positive-50 relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px]">
        <Image
          src="/brand/black-favicon.png"
          alt=""
          width={72}
          height={72}
          className="h-full w-full scale-[1.9] object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <span className="text-pfc-green-cta text-[10px] font-semibold tracking-[0.14em] uppercase">
          Seu perfil
        </span>
        <span className="text-pfc-ink text-base leading-tight font-semibold">{persona.label}</span>
        <span className="text-pfc-ink-muted mt-0.5 text-[12px] leading-tight">
          {persona.tagline}
        </span>
      </div>
    </motion.div>
  );
}

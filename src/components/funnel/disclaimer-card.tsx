'use client';

import { motion } from 'framer-motion';
import { ScrollText } from 'lucide-react';
import { SourceLogo, SOURCE_DISPLAY_NAME, type SourceKey } from './source-logo';
import { cn } from '@/lib/utils';

export interface DisclaimerData {
  source: SourceKey;
  year: number | string;
  /** Linha extra de contexto: o que foi publicado / por quem / em qual seção */
  context?: string;
  /** Identificador do tipo (acadêmico, jornalístico, pesquisa, interno) */
  kind?: 'academic' | 'news' | 'survey' | 'industry' | 'internal';
}

interface DisclaimerCardProps extends DisclaimerData {
  className?: string;
}

const KIND_LABEL: Record<NonNullable<DisclaimerData['kind']>, string> = {
  academic: 'Pesquisa acadêmica',
  news: 'Jornalismo',
  survey: 'Pesquisa de opinião',
  industry: 'Análise de mercado',
  internal: 'Painel interno',
};

interface ImageSourceConfig {
  src: string;
  /** `cover` ocupa o box inteiro (corta o que sobrar). `contain` mostra a logo inteira com respiro. */
  fit: 'cover' | 'contain';
  /** Classes aplicadas ao wrapper quando esta logo é renderizada. */
  wrapperClassName?: string;
}

const IMAGE_SOURCES: Partial<Record<SourceKey, ImageSourceConfig>> = {
  datafolha: { src: '/brand/study/datafolha.webp', fit: 'cover' },
  usp: { src: '/brand/study/usp.webp', fit: 'contain', wrapperClassName: 'bg-white p-2.5' },
};

/**
 * Cartão de citação das feedback pages. Mais visual que a pílula:
 * logo da fonte à esquerda (SourceLogo), kind + nome + contexto à direita,
 * fundo blur sutil e borda focal verde para se destacar como prova.
 */
export function DisclaimerCard({
  source,
  year,
  context,
  kind = 'academic',
  className,
}: DisclaimerCardProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className={cn(
        'border-pfc-border bg-pfc-surface/85 pfc-shadow-soft flex items-stretch gap-3 rounded-[14px] border p-3 backdrop-blur-md',
        className,
      )}
    >
      <div
        className={cn(
          'border-pfc-border bg-pfc-surface-alt/60 flex w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border',
          !IMAGE_SOURCES[source] && 'px-2 py-3',
          IMAGE_SOURCES[source]?.wrapperClassName,
        )}
      >
        {IMAGE_SOURCES[source] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={IMAGE_SOURCES[source]!.src}
            alt={SOURCE_DISPLAY_NAME[source]}
            className={cn(
              'block h-full w-full',
              IMAGE_SOURCES[source]!.fit === 'cover' ? 'object-cover' : 'object-contain',
            )}
          />
        ) : (
          <SourceLogo source={source} size={15} />
        )}
      </div>
      <figcaption className="flex flex-1 flex-col justify-center gap-0.5">
        <span className="text-pfc-ink-muted inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.14em] uppercase">
          <ScrollText className="h-3 w-3" />
          {KIND_LABEL[kind]}
        </span>
        <span className="text-pfc-ink text-[13px] leading-tight font-semibold">
          {SOURCE_DISPLAY_NAME[source]}
          <span className="text-pfc-ink-muted ml-1.5 font-medium tabular-nums">· {year}</span>
        </span>
        {context && <span className="text-pfc-ink-body text-[11.5px] leading-snug">{context}</span>}
      </figcaption>
    </motion.figure>
  );
}

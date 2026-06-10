'use client';

import { cn } from '@/lib/utils';

interface Author {
  name: string;
  location?: string;
  /** Path da foto, opcional. Se ausente, mostra iniciais. */
  photo?: string;
}

interface ProofCardProps {
  imagePlaceholder?: string;
  /** Path da arte real do print (ex: screenshot WhatsApp). Substitui o
   *  placeholder e ocupa toda a área superior do card sem aspect-ratio
   *  forçado, preservando a proporção natural da imagem. */
  image?: string;
  caption?: string;
  amount?: { from: string; to: string };
  /** Linha "via X" no rodapé. Passe null pra omitir. */
  source?: string | null;
  /** Período da prova (ex: "em 9 dias") */
  period?: string;
  /** Autor do depoimento — foto/iniciais + nome + cidade */
  author?: Author;
  className?: string;
}

function getInitials(name: string): string {
  const cleaned = name.replace(/[^A-Za-zÀ-ÿ\s]/g, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function ProofCard({
  imagePlaceholder = 'print da conversa de WhatsApp · ratio 9:16',
  image,
  caption,
  amount,
  source,
  period,
  author,
  className,
}: ProofCardProps) {
  return (
    <article
      className={cn(
        'pfc-shadow-card bg-pfc-surface border-pfc-border w-full overflow-hidden rounded-[14px] border',
        className,
      )}
    >
      {image ? (
        <div className="border-pfc-border bg-pfc-info border-b">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="Print do depoimento" className="block h-auto w-full" />
        </div>
      ) : (
        <div className="bg-pfc-info border-pfc-border flex aspect-[3/4] w-full items-center justify-center border-b">
          <span className="text-pfc-ink-muted px-4 text-center text-xs font-medium">
            [IMG: {imagePlaceholder}]
          </span>
        </div>
      )}
      <div className="flex flex-col gap-2.5 p-4">
        {amount && (
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-pfc-ink-muted text-xs">Banca:</span>
            <span className="text-pfc-ink-body text-sm font-medium">{amount.from}</span>
            <span className="text-pfc-ink-muted text-xs">→</span>
            <span className="text-pfc-green-neon text-lg font-semibold">{amount.to}</span>
            {period && <span className="text-pfc-ink-muted ml-1 text-xs">{period}</span>}
          </div>
        )}
        {caption && <p className="text-pfc-ink-body text-sm leading-snug">{caption}</p>}
        {author && (
          <div className="flex items-center gap-2.5 pt-0.5">
            {author.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={author.photo}
                alt={author.name}
                className="border-pfc-border h-8 w-8 shrink-0 rounded-full border object-cover"
              />
            ) : (
              <span
                className="border-pfc-border bg-pfc-positive-50 text-pfc-green-cta flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[10.5px] font-bold tracking-wider uppercase"
                aria-hidden
              >
                {getInitials(author.name)}
              </span>
            )}
            <span className="text-pfc-ink text-[12.5px] font-semibold">
              {author.name}
              {author.location && (
                <span className="text-pfc-ink-muted font-medium">, {author.location}</span>
              )}
            </span>
          </div>
        )}
        {source && <p className="text-pfc-ink-muted text-[11px]">via {source}</p>}
      </div>
    </article>
  );
}

import { ScrollText } from 'lucide-react';
import { cn } from '@/lib/utils';

type AuthorityType = 'academic' | 'news' | 'survey' | 'industry' | 'internal';

interface AuthorityPillProps {
  source: string;
  year: number | string;
  type?: AuthorityType;
  className?: string;
}

/**
 * Pílula compacta de citação — fica no rodapé das feedback pages.
 * Substitui o "Citation Card" pesado por algo discreto e respeitoso.
 */
export function AuthorityPill({ source, year, type = 'academic', className }: AuthorityPillProps) {
  return (
    <div
      className={cn(
        'border-pfc-border bg-pfc-surface/80 text-pfc-ink-muted inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] backdrop-blur-md',
        className,
      )}
    >
      <ScrollText className="h-3 w-3 shrink-0" />
      <span className="font-medium">
        <span className="text-pfc-ink-body">{source}</span>
        <span className="text-pfc-ink-placeholder mx-1.5">·</span>
        <span className="tabular-nums">{year}</span>
      </span>
      <span className="sr-only">{`Tipo: ${type}`}</span>
    </div>
  );
}

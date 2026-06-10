import { SourceLogo, type SourceKey } from './source-logo';
import { cn } from '@/lib/utils';

interface SourcePileProps {
  logos?: SourceKey[];
  extra?: string;
  label?: string;
  className?: string;
}

const DEFAULT_LOGOS: SourceKey[] = ['espn', 'sofascore', 'flashscore', 'opta', 'sportv', 'fotmob'];

/**
 * Linha de logos das fontes incluídas no cruzamento. Usado em telas
 * que tratam da metodologia proprietária (sem citação acadêmica externa).
 */
export function SourcePile({
  logos = DEFAULT_LOGOS,
  extra = '+ 47 outras fontes',
  label = 'Inclui',
  className,
}: SourcePileProps) {
  return (
    <div
      className={cn(
        'border-pfc-border bg-pfc-surface/85 pfc-shadow-soft flex flex-col gap-2.5 rounded-[14px] border p-3.5 backdrop-blur-md',
        className,
      )}
    >
      <span className="text-pfc-ink-muted text-[9.5px] font-semibold tracking-[0.16em] uppercase">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {logos.map((s) => (
          <SourceLogo key={s} source={s} size={13} />
        ))}
        <span className="text-pfc-ink-muted text-[11px] font-medium">{extra}</span>
      </div>
    </div>
  );
}

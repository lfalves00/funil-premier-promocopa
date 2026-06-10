import { cn } from '@/lib/utils';

const OUTLETS = [
  { name: 'FOLHA DE S.PAULO', short: 'Folha' },
  { name: 'USP', short: 'USP' },
  { name: 'UFMG', short: 'UFMG' },
  { name: 'UOL APOSTAS', short: 'UOL' },
  { name: 'DATAFOLHA', short: 'Datafolha' },
];

interface MediaStripProps {
  title?: string;
  className?: string;
}

/**
 * Faixa "como citado em" com nomes de veículos/instituições BR.
 * Renderiza em wordmark texto (não logos reais) — atua como placeholder
 * tipográfico até que logos oficiais sejam licenciados.
 *
 * NOTE: nomes usados aqui são referenciados nas citações das feedback
 * pages. Substituir por logos SVG oficiais quando disponíveis.
 */
export function MediaStrip({ title = 'Citado por', className }: MediaStripProps) {
  return (
    <div
      className={cn(
        'border-pfc-border bg-pfc-surface/60 flex flex-col items-center gap-3 rounded-[16px] border px-4 py-4 backdrop-blur-md',
        className,
      )}
    >
      <span className="text-pfc-ink-muted text-[10px] font-semibold tracking-[0.16em] uppercase">
        {title}
      </span>
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {OUTLETS.map((o) => (
          <span
            key={o.name}
            className="text-pfc-ink-body text-[11px] font-semibold tracking-[0.08em] uppercase opacity-65"
            title={o.name}
          >
            {o.name}
          </span>
        ))}
      </div>
    </div>
  );
}

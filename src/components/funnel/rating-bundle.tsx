import { Star } from 'lucide-react';
import { StoreBadge } from './store-badge';
import { cn } from '@/lib/utils';

interface RatingBundleProps {
  rating?: number;
  className?: string;
}

/**
 * Bundle topo da landing: nota com estrelas + badges Play Store e App Store.
 * Substitui o TrustBar simples em telas onde o produto precisa demonstrar
 * que tem distribuição mobile.
 */
export function RatingBundle({ rating = 4.9, className }: RatingBundleProps) {
  return (
    <div
      className={cn(
        'border-pfc-border bg-pfc-surface/80 inline-flex items-center gap-2 rounded-full border px-2 py-1 backdrop-blur-md',
        className,
      )}
    >
      <div className="flex items-center gap-1 pl-1">
        <Star className="text-pfc-amber h-3 w-3" fill="currentColor" strokeWidth={0} />
        <span className="text-pfc-ink text-xs font-bold tabular-nums">{rating.toFixed(1)}</span>
      </div>
      <span className="bg-pfc-border h-3.5 w-px shrink-0" />
      <StoreBadge store="app-store" size="sm" compact />
      <StoreBadge store="play-store" size="sm" compact />
    </div>
  );
}

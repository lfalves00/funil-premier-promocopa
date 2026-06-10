import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrustBarProps {
  rating?: number;
  reviewCount?: string;
  className?: string;
}

export function TrustBar({
  rating = 4.9,
  reviewCount = '+12.000 apostadores',
  className,
}: TrustBarProps) {
  return (
    <div
      className={cn(
        'border-pfc-border bg-pfc-surface/70 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md',
        className,
      )}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="text-pfc-amber h-3 w-3" fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <span className="text-pfc-ink text-xs font-semibold tabular-nums">{rating.toFixed(1)}</span>
      <span className="bg-pfc-border h-3 w-px" />
      <span className="text-pfc-ink-muted text-[11px] font-medium">{reviewCount}</span>
    </div>
  );
}

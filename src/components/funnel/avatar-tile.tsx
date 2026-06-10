import { cn } from '@/lib/utils';

type Tone = 'youth' | 'mid' | 'mature' | 'senior';

const TONE_COLORS: Record<Tone, { skin: string; jersey: string; cash: string }> = {
  youth: { skin: '#F2C39B', jersey: '#000', cash: '#16A34A' },
  mid: { skin: '#E5B084', jersey: '#000', cash: '#16A34A' },
  mature: { skin: '#D69E72', jersey: '#000', cash: '#16A34A' },
  senior: { skin: '#C58E62', jersey: '#000', cash: '#16A34A' },
};

const HAS_BEARD: Record<Tone, boolean> = {
  youth: false,
  mid: false,
  mature: true,
  senior: true,
};

interface AvatarTileProps {
  tone: Tone;
  size?: number;
  className?: string;
}

/**
 * Avatar SVG inline — placeholder enquanto a arte oficial não chega.
 * Estilo simplificado, "ícone 3D-ish" no espírito do funil atual (avatar
 * de jaqueta segurando dinheiro com joinha), mas vetorial e leve.
 */
export function AvatarTile({ tone, size = 56, className }: AvatarTileProps) {
  const c = TONE_COLORS[tone];
  const beard = HAS_BEARD[tone];

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn('shrink-0', className)}
      aria-hidden
    >
      {/* fundo redondo suave */}
      <circle cx="32" cy="32" r="32" fill="#E7EEF6" />
      {/* corpo / jaqueta CAM */}
      <path d="M10 60c0-10 9-16 22-16s22 6 22 16v4H10z" fill={c.jersey} />
      <path d="M22 46l10 4 10-4-2 8-8 4-8-4z" fill="#1E2A3A" />
      {/* cabeça */}
      <circle cx="32" cy="28" r="12" fill={c.skin} />
      {/* cabelo */}
      <path
        d={
          tone === 'senior'
            ? 'M20 22c0-7 6-12 12-12s12 5 12 12c0 1-1 2-2 2-3-2-7-3-10-3s-7 1-10 3c-1 0-2-1-2-2z'
            : 'M20 22c0-8 6-14 12-14s12 6 12 14c-2-3-5-5-12-5s-10 2-12 5z'
        }
        fill={tone === 'senior' ? '#8C9AAB' : '#1A1A1A'}
      />
      {/* barba pra mature/senior */}
      {beard && (
        <path
          d="M22 32c2 6 6 9 10 9s8-3 10-9c-3 2-6 3-10 3s-7-1-10-3z"
          fill={tone === 'senior' ? '#9BA8B7' : '#3B2A1F'}
        />
      )}
      {/* sorriso */}
      <path
        d="M28 34c1 1.5 2 2 4 2s3-.5 4-2"
        stroke="#1A1A1A"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      {/* olhos */}
      <circle cx="27" cy="29" r="1.3" fill="#1A1A1A" />
      <circle cx="37" cy="29" r="1.3" fill="#1A1A1A" />
      {/* maço de dinheiro na mão direita */}
      <rect x="42" y="46" width="14" height="10" rx="2" fill={c.cash} />
      <rect x="44" y="48" width="10" height="6" rx="1" fill="#A7E6BD" />
      <text x="49" y="53" fontSize="6" fill={c.cash} fontWeight="700" textAnchor="middle">
        $
      </text>
    </svg>
  );
}

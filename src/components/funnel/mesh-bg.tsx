import { cn } from '@/lib/utils';

interface MeshBgProps {
  variant?: 'hero' | 'soft' | 'amber' | 'alert' | 'brazil';
  className?: string;
}

/**
 * Background com gradient mesh — radiais sobrepostos sobre a base #F1F5FA.
 * Não é só cor: cria profundidade sem precisar de imagem.
 */
export function MeshBg({ variant = 'hero', className }: MeshBgProps) {
  const map = {
    hero: `
      radial-gradient(at 18% 22%, rgba(34, 197, 94, .18) 0px, transparent 55%),
      radial-gradient(at 82% 8%, rgba(0, 199, 102, .14) 0px, transparent 50%),
      radial-gradient(at 50% 90%, rgba(15, 27, 46, .08) 0px, transparent 60%),
      radial-gradient(at 88% 78%, rgba(34, 197, 94, .10) 0px, transparent 55%)
    `,
    soft: `
      radial-gradient(at 12% 8%, rgba(34, 197, 94, .10) 0px, transparent 50%),
      radial-gradient(at 88% 92%, rgba(15, 27, 46, .05) 0px, transparent 55%)
    `,
    amber: `
      radial-gradient(at 50% 8%, rgba(240, 180, 41, .18) 0px, transparent 55%),
      radial-gradient(at 20% 88%, rgba(34, 197, 94, .10) 0px, transparent 50%)
    `,
    alert: `
      radial-gradient(at 50% 0%, rgba(192, 57, 43, .14) 0px, transparent 55%),
      radial-gradient(at 88% 92%, rgba(15, 27, 46, .06) 0px, transparent 50%)
    `,
    brazil: `
      radial-gradient(at 20% 10%, rgba(0, 156, 59, .22) 0px, transparent 55%),
      radial-gradient(at 80% 15%, rgba(255, 206, 0, .20) 0px, transparent 55%),
      radial-gradient(at 50% 95%, rgba(0, 39, 118, .14) 0px, transparent 65%),
      radial-gradient(at 90% 75%, rgba(0, 156, 59, .14) 0px, transparent 50%)
    `,
  } as const;

  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 -z-10', className)}
      style={{ backgroundImage: map[variant] }}
    />
  );
}

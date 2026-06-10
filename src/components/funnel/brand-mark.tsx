import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  /** tamanho do ícone hexagonal em px (o wordmark escala junto) */
  size?: number;
  /** layout: row (default) = hex + wordmark · stacked = empilhado */
  layout?: 'row' | 'stacked';
  /** se true, mostra só o ícone */
  iconOnly?: boolean;
  className?: string;
}

/**
 * Logo composto do PREMIER FC: favicon hexagonal verde + wordmark.
 * Usado como o brand mark principal no welcome e em cabeçalhos de telas
 * de destaque.
 *
 * NOTA: o arquivo premier-logo.png que veio do briefing tem 512x512 mas
 * o conteúdo do logo ocupa só ~15% do canvas (muito whitespace). Por
 * isso aqui montamos o brand mark via composição em vez de usar o PNG
 * diretamente. Quando vier um SVG/asset oficial limpo, é só trocar.
 */
export function BrandMark({
  size = 56,
  layout = 'row',
  iconOnly = false,
  className,
}: BrandMarkProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center',
        layout === 'row' ? 'gap-3' : 'flex-col gap-2',
        className,
      )}
    >
      <Image
        src="/brand/premier-favicon.png"
        alt=""
        width={size}
        height={size}
        priority
        className="shrink-0"
      />
      {!iconOnly && (
        <div className="flex flex-col leading-none" style={{ gap: size * 0.06 }}>
          <span
            className="text-pfc-ink font-extrabold tracking-tight"
            style={{
              fontSize: size * 0.58,
              letterSpacing: '-0.02em',
              lineHeight: 0.95,
            }}
          >
            PREMIER
          </span>
          <span
            className="text-pfc-green-cta font-bold tracking-[0.16em]"
            style={{
              fontSize: size * 0.28,
              lineHeight: 1,
            }}
          >
            FC
          </span>
        </div>
      )}
      <span className="sr-only">PREMIER FC</span>
    </div>
  );
}

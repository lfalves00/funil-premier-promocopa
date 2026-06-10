import Image from 'next/image';
import { cn } from '@/lib/utils';

// Dimensões nativas do arquivo /brand/logo.webp (3208×534, ~6:1).
const LOGO_W = 3208;
const LOGO_H = 534;

interface PremierLogoStackProps {
  /**
   * Largura máxima renderizada em px. A altura é derivada da proporção
   * natural da logo (~6:1) via `h-auto`. Em telas estreitas, o wrapper
   * usa `width: 100%` então a logo encolhe proporcionalmente.
   *
   * Sugestões por contexto:
   *   - 56-64  em headers compactos (FunnelHeader, PremierMarkTop, StickyOfferHeader)
   *   - 100-140 em headers de página standalone (oferta, obrigado)
   *   - 280-340 em hero (welcome)
   */
  size?: number;
  className?: string;
  priority?: boolean;
  /** @deprecated A logo nova já vem sem padding embutido — clip não é mais necessário. */
  heightRatio?: number;
  /** @deprecated A wordmark "PREMIER" já está embutida em logo.webp. */
  showLabel?: boolean;
  /** @deprecated Sem efeito. */
  labelRatio?: number;
  /** @deprecated Sem efeito. */
  gap?: number;
}

/**
 * Brand mark unificado do PREMIER FC: hex + wordmark "PREMIER FC" em
 * uma única imagem horizontal sem padding. Renderiza em `size` px de
 * largura (cap), com altura derivada da proporção natural.
 */
export function PremierLogoStack({
  size = 60,
  className,
  priority = false,
}: PremierLogoStackProps) {
  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: '100%', maxWidth: size }}
    >
      <Image
        src="/brand/logo.webp"
        alt="PREMIER FC"
        width={LOGO_W}
        height={LOGO_H}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

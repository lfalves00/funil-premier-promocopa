import Image from 'next/image';
import { cn } from '@/lib/utils';

export type PaymentMethod =
  | 'pix'
  | 'visa'
  | 'mastercard'
  | 'elo'
  | 'mercadopago'
  | 'applepay'
  | 'googlepay';

interface PaymentLogoProps {
  method: PaymentMethod;
  className?: string;
  height?: number;
}

const IMAGE_LOGOS: Partial<Record<PaymentMethod, { src: string; alt: string }>> = {
  visa: { src: '/brand/payment/visa.webp', alt: 'Visa' },
  mastercard: { src: '/brand/payment/mastercard.webp', alt: 'Mastercard' },
  mercadopago: { src: '/brand/payment/mercadopago.webp', alt: 'Mercado Pago' },
  applepay: { src: '/brand/payment/applepay.webp', alt: 'Apple Pay' },
  googlepay: { src: '/brand/payment/googlepay.webp', alt: 'Google Pay' },
};

export function PaymentLogo({ method, className, height = 22 }: PaymentLogoProps) {
  // baseCls: flex w-full pra ocupar 100% da célula (grid/flex parent),
  // h fixa = altura ideal (cap). Logos dentro renderizam com max-h={height}
  // + w-full + object-contain — encolhem proporcionalmente em viewports
  // estreitos pra todo o conjunto caber em uma linha só.
  const baseCls = cn('flex w-full items-center justify-center', className);

  const asset = IMAGE_LOGOS[method];
  if (asset) {
    return (
      <span className={baseCls} title={asset.alt}>
        <Image
          src={asset.src}
          alt={asset.alt}
          width={height * 3}
          height={height}
          className="block h-auto w-full object-contain"
          style={{ maxHeight: height }}
        />
      </span>
    );
  }

  switch (method) {
    case 'pix':
      return (
        <span className={baseCls} title="Pix">
          <svg
            viewBox="0 0 54 22"
            className="block h-auto w-full"
            style={{ maxHeight: height }}
            preserveAspectRatio="xMidYMid meet"
            aria-label="Pix"
          >
            <g transform="translate(2 1)">
              <rect width="20" height="20" rx="4" fill="#32BCAD" />
              <g transform="translate(10 10)" fill="#FFFFFF">
                <polygon points="0,-5.5 5.5,0 0,5.5 -5.5,0" />
                <circle cx="0" cy="0" r="2" fill="#32BCAD" />
              </g>
            </g>
            <text
              x="26"
              y="15"
              fontSize="11"
              fontWeight="800"
              fill="#32BCAD"
              fontFamily="Inter, sans-serif"
              letterSpacing="-0.5"
            >
              pix
            </text>
          </svg>
        </span>
      );
    case 'elo':
      return (
        <span className={baseCls} title="Elo">
          <svg
            viewBox="0 0 38 22"
            className="block h-auto w-full"
            style={{ maxHeight: height }}
            preserveAspectRatio="xMidYMid meet"
            aria-label="Elo"
          >
            <rect width="38" height="22" rx="3" fill="#000000" />
            <circle cx="12" cy="11" r="5" fill="#FFCB05" />
            <circle cx="19" cy="11" r="5" fill="#EE3F00" />
            <circle cx="26" cy="11" r="5" fill="#00A1DE" />
            <text
              x="19"
              y="14"
              textAnchor="middle"
              fontSize="6"
              fontWeight="900"
              fill="#000000"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.5"
            >
              elo
            </text>
          </svg>
        </span>
      );
    default:
      return null;
  }
}

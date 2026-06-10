'use client';

import Marquee from 'react-fast-marquee';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface LogoItem {
  src: string;
  alt: string;
}

/** Logos das principais plataformas de estatística que o PREMIER consulta.
 *  Usado na welcome e em fb-leagues. Só os logos com cor visível em fundo
 *  claro E sem padding interno excessivo no webp (que apareceria como
 *  "espaço vazio" no carrossel). UFMG removida pq a bolinha ocupa só ~22%
 *  do canvas e renderiza com muito vazio à esquerda/direita. */
const STATS_SOURCES: LogoItem[] = [
  { src: '/brand/stats/sofascore.webp', alt: 'SofaScore' },
  { src: '/brand/stats/flashscore.webp', alt: 'Flashscore' },
  { src: '/brand/stats/fbref.webp', alt: 'FBref' },
  { src: '/brand/stats/fotmob.webp', alt: 'FotMob' },
  { src: '/brand/stats/oddspedia.webp', alt: 'Oddspedia' },
  { src: '/brand/stats/footstats.webp', alt: 'FootStats' },
  { src: '/brand/stats/soccerstats.webp', alt: 'SoccerStats' },
  { src: '/brand/stats/transfermarkt.webp', alt: 'Transfermarkt' },
  { src: '/brand/stats/esporte-interativo.webp', alt: 'Esporte Interativo' },
  { src: '/brand/stats/academia-apostas.webp', alt: 'Academia das Apostas' },
  { src: '/brand/stats/srgoll.webp', alt: 'Sr. Goll' },
];

/** Logos das emissoras/portais onde o PREMIER já apareceu. Usado na offer. */
const MEDIA_OUTLETS: LogoItem[] = [
  { src: '/brand/media/globo.webp', alt: 'TV Globo' },
  { src: '/brand/media/espn-brasil.webp', alt: 'ESPN Brasil' },
  { src: '/brand/media/tnt-sports.webp', alt: 'TNT Sports' },
  { src: '/brand/media/cazetv.webp', alt: 'CazéTV' },
  { src: '/brand/media/uol-esportes.webp', alt: 'UOL Esporte' },
];

interface MediaCarouselProps {
  title?: string;
  className?: string;
  /** Qual conjunto de logos exibir. `media-only` = emissoras (offer page). */
  outlets?: 'stats' | 'media-only';
  /** Altura do logo em px. */
  logoHeight?: number;
}

/**
 * Carrossel infinito com logos. Movimento contínuo, máscara gradient nas bordas.
 * - `stats` → 20 plataformas de estatística (welcome / fb-leagues)
 * - `media-only` → 6 emissoras/portais BR (offer page)
 */
export function MediaCarousel({
  title = 'Sites que o PREMIER cruza em tempo real',
  outlets = 'stats',
  logoHeight = 28,
  className,
}: MediaCarouselProps) {
  const list = outlets === 'media-only' ? MEDIA_OUTLETS : STATS_SOURCES;
  return (
    <div className={cn('flex w-full flex-col gap-3', className)}>
      {title && (
        <span className="text-pfc-ink-muted text-center text-[10px] font-semibold tracking-[0.16em] uppercase">
          {title}
        </span>
      )}
      <div
        className="relative"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0, black 48px, black calc(100% - 48px), transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0, black 48px, black calc(100% - 48px), transparent 100%)',
        }}
      >
        <Marquee speed={32} pauseOnHover autoFill>
          {list.map((item) => (
            <div
              key={item.src}
              className="mx-3 flex items-center justify-center opacity-90 transition-opacity hover:opacity-100"
              style={{ height: logoHeight }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={logoHeight * 3}
                height={logoHeight}
                className="h-full w-auto object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

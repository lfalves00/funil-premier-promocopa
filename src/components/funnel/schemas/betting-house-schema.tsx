'use client';

import Marquee from 'react-fast-marquee';

const HOUSES = [
  { key: 'betano', label: 'Betano', scale: 1 },
  { key: 'bet365', label: 'Bet365', scale: 1.35 },
  { key: 'betnacional', label: 'BetNacional', scale: 1 },
  { key: 'superbet', label: 'Superbet', scale: 1 },
  { key: 'novibet', label: 'Novibet', scale: 1 },
] as const;

/**
 * Schema visual da agitation page: marquee horizontal infinito com os
 * 5 logos das casas de aposta principais. Glow vermelho sutil ambiente
 * reforça o tom de "drenagem da banca" da página.
 */
export function BettingHouseSchema() {
  return (
    <div className="relative -mx-4 py-3">
      {/* glow vermelho ambiente */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(192,57,43,.12) 0px, transparent 65%)',
        }}
      />
      {/* linhas sutis acima/abaixo pra "moldura" sem peso */}
      <div className="bg-pfc-danger-500/10 mx-2 mb-3 h-px" />

      <Marquee speed={18} gradient gradientColor="#F1F5FA" gradientWidth={56} pauseOnHover autoFill>
        {HOUSES.map((house) => (
          <div
            key={house.key}
            className="mx-8 flex h-12 items-center justify-center"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(15,27,46,.08))' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/brand/houses/${house.key}.webp`}
              alt={house.label}
              className="h-8 w-auto object-contain"
              style={{ transform: `scale(${house.scale})` }}
            />
          </div>
        ))}
      </Marquee>

      <div className="bg-pfc-danger-500/10 mx-2 mt-3 h-px" />
    </div>
  );
}

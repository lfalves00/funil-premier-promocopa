import { cn } from '@/lib/utils';

export type SourceKey =
  // imprensa BR / pesquisa
  | 'datafolha'
  | 'folha'
  | 'uol'
  | 'usp'
  | 'ufmg'
  // mídia esportiva BR
  | 'globoesporte'
  | 'lance'
  | 'placar'
  | 'gazeta'
  | 'premiere'
  | 'sportv'
  | 'uolesporte'
  // mídia esportiva internacional
  | 'espn'
  | 'goal'
  // analytics / dados esportivos
  | 'sofascore'
  | 'flashscore'
  | 'whoscored'
  | 'fotmob'
  | 'opta'
  | 'statsbomb'
  | 'footystats'
  // casas de aposta (placeholder wordmarks — substituir por logos oficiais antes do go-live)
  | 'betano'
  | 'bet365'
  | 'betnacional'
  | 'superbet'
  | 'novibet';

interface SourceLogoProps {
  source: SourceKey;
  size?: number;
  className?: string;
}

/**
 * Wordmark inline pros veículos BR + esportivos + analytics.
 *
 * NOTA: estas marcas são todas third-party. Os wordmarks abaixo são
 * representações tipográficas no espírito visual de cada marca, usados
 * como placeholders. Antes do go-live, substituir por logos oficiais
 * licenciados ou autorizados pelos detentores.
 */
export function SourceLogo({ source, size = 14, className }: SourceLogoProps) {
  const baseStyle = { fontSize: size, lineHeight: 1 } as const;

  switch (source) {
    // imprensa BR / pesquisa
    case 'datafolha':
      return (
        <span className={cn('inline-flex items-center', className)} style={baseStyle}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/study/datafolha.webp"
            alt="Datafolha"
            style={{ height: size * 1.5, width: 'auto' }}
          />
        </span>
      );
    case 'folha':
      return (
        <span
          className={cn('font-serif italic', className)}
          style={{ ...baseStyle, color: '#0F1B2E', fontWeight: 600 }}
        >
          Folha de S.Paulo
        </span>
      );
    case 'uol':
      return (
        <span
          className={cn('inline-flex items-baseline rounded px-1.5 py-0.5 font-bold', className)}
          style={{
            fontSize: size * 0.85,
            lineHeight: 1,
            color: '#FFE600',
            background: '#E7000E',
            letterSpacing: '0.04em',
          }}
        >
          UOL
        </span>
      );
    case 'uolesporte':
      return (
        <span className={cn('inline-flex items-baseline gap-1', className)} style={baseStyle}>
          <span
            className="rounded px-1 py-0.5 font-bold"
            style={{
              fontSize: size * 0.7,
              lineHeight: 1,
              color: '#FFE600',
              background: '#E7000E',
            }}
          >
            UOL
          </span>
          <span
            style={{
              fontSize: size * 0.7,
              fontWeight: 700,
              color: '#0F1B2E',
              letterSpacing: '0.04em',
            }}
          >
            Esporte
          </span>
        </span>
      );
    case 'usp':
      return (
        <span className={cn('inline-flex items-center', className)} style={baseStyle}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/study/usp.webp"
            alt="USP"
            style={{ height: size * 1.6, width: 'auto' }}
          />
        </span>
      );
    case 'ufmg':
      return (
        <span
          className={cn('inline-flex items-center gap-1.5 font-serif font-bold', className)}
          style={{ ...baseStyle, color: '#5A2A00', letterSpacing: '0.06em' }}
        >
          <UfmgShield size={size * 1.1} />
          UFMG
        </span>
      );

    // mídia esportiva BR
    case 'globoesporte':
      return (
        <span className={cn('inline-flex items-center gap-1', className)} style={baseStyle}>
          <span
            style={{
              width: size * 1.05,
              height: size * 1.05,
              borderRadius: '50%',
              background: '#E60012',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontSize: size * 0.7,
              fontWeight: 800,
              color: '#0F1B2E',
              letterSpacing: '0.05em',
            }}
          >
            ge
          </span>
        </span>
      );
    case 'lance':
      return (
        <span
          className={cn('font-sans font-extrabold italic', className)}
          style={{ ...baseStyle, color: '#E20000', letterSpacing: '-0.02em' }}
        >
          LANCE!
        </span>
      );
    case 'placar':
      return (
        <span
          className={cn('font-sans font-extrabold italic', className)}
          style={{ ...baseStyle, color: '#0F1B2E', letterSpacing: '-0.02em' }}
        >
          PLACAR
        </span>
      );
    case 'gazeta':
      return (
        <span
          className={cn('font-serif font-bold italic', className)}
          style={{ ...baseStyle, color: '#A8001C', letterSpacing: '0' }}
        >
          Gazeta Esportiva
        </span>
      );
    case 'premiere':
      return (
        <span
          className={cn('inline-flex items-center gap-1 font-sans font-extrabold', className)}
          style={baseStyle}
        >
          <span
            className="rounded-md px-1.5 py-0.5"
            style={{
              fontSize: size * 0.7,
              color: '#FFFFFF',
              background: '#0F1B2E',
              letterSpacing: '0.1em',
            }}
          >
            PREMIERE
          </span>
        </span>
      );
    case 'sportv':
      return (
        <span
          className={cn('inline-flex items-baseline font-sans font-extrabold italic', className)}
          style={baseStyle}
        >
          <span style={{ color: '#0F1B2E' }}>spor</span>
          <span className="rounded-sm px-0.5" style={{ color: '#FFFFFF', background: '#E60012' }}>
            tv
          </span>
        </span>
      );

    // mídia esportiva internacional
    case 'espn':
      return (
        <span
          className={cn(
            'inline-flex items-baseline rounded-sm px-2 py-0.5 font-sans font-extrabold italic',
            className,
          )}
          style={{
            ...baseStyle,
            color: '#FFFFFF',
            background: '#D50000',
            letterSpacing: '-0.04em',
          }}
        >
          ESPN
        </span>
      );
    case 'goal':
      return (
        <span
          className={cn('font-sans font-extrabold italic', className)}
          style={{ ...baseStyle, color: '#E20000', letterSpacing: '-0.03em' }}
        >
          GOAL
        </span>
      );

    // analytics / dados
    case 'sofascore':
      return (
        <span className={cn('inline-flex items-center gap-1', className)} style={baseStyle}>
          <span
            className="rounded-md font-bold"
            style={{
              width: size * 1.2,
              height: size * 1.2,
              fontSize: size * 0.75,
              color: '#FFFFFF',
              background: '#374DF5',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}
          >
            S
          </span>
          <span
            style={{
              fontSize: size * 0.75,
              fontWeight: 700,
              color: '#0F1B2E',
              letterSpacing: '0.02em',
            }}
          >
            SofaScore
          </span>
        </span>
      );
    case 'flashscore':
      return (
        <span className={cn('inline-flex items-baseline', className)} style={baseStyle}>
          <span style={{ color: '#D8000C', fontWeight: 800, fontSize: size * 0.95 }}>Flash</span>
          <span style={{ color: '#0F1B2E', fontWeight: 800, fontSize: size * 0.95 }}>score</span>
        </span>
      );
    case 'whoscored':
      return (
        <span
          className={cn('font-sans font-bold', className)}
          style={{ ...baseStyle, color: '#1A1A1A', letterSpacing: '0' }}
        >
          <span style={{ color: '#FF6F00' }}>Who</span>Scored
        </span>
      );
    case 'fotmob':
      return (
        <span className={cn('inline-flex items-center gap-1', className)} style={baseStyle}>
          <span
            className="rounded-md"
            style={{
              width: size * 1.2,
              height: size * 1.2,
              background: '#16A34A',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontSize: size * 0.78,
              fontWeight: 800,
              color: '#0F1B2E',
            }}
          >
            FotMob
          </span>
        </span>
      );
    case 'opta':
      return (
        <span
          className={cn(
            'inline-flex items-baseline rounded-sm px-1.5 py-0.5 font-sans font-extrabold',
            className,
          )}
          style={{
            ...baseStyle,
            color: '#FFFFFF',
            background: '#15243C',
          }}
        >
          OPTA
        </span>
      );
    case 'statsbomb':
      return (
        <span
          className={cn('font-sans font-extrabold', className)}
          style={{ ...baseStyle, color: '#FF3D00', letterSpacing: '-0.02em' }}
        >
          StatsBomb
        </span>
      );
    case 'footystats':
      return (
        <span
          className={cn('font-sans font-extrabold italic', className)}
          style={{ ...baseStyle, color: '#005B96', letterSpacing: '-0.02em' }}
        >
          FootyStats
        </span>
      );

    // casas de aposta
    case 'betano':
      return (
        <span
          className={cn('font-sans font-extrabold lowercase', className)}
          style={{ ...baseStyle, color: '#222E3A', letterSpacing: '-0.03em' }}
        >
          bet<span style={{ color: '#FF6900' }}>ano</span>
        </span>
      );
    case 'bet365':
      return (
        <span
          className={cn('font-sans font-extrabold lowercase', className)}
          style={{ ...baseStyle, color: '#14854F', letterSpacing: '-0.03em' }}
        >
          bet365
        </span>
      );
    case 'betnacional':
      return (
        <span
          className={cn('inline-flex items-baseline font-sans font-extrabold lowercase', className)}
          style={baseStyle}
        >
          <span style={{ color: '#009C3B' }}>bet</span>
          <span style={{ color: '#FFC400' }}>nacional</span>
        </span>
      );
    case 'superbet':
      return (
        <span
          className={cn('font-sans font-extrabold italic', className)}
          style={{ ...baseStyle, color: '#E50914', letterSpacing: '-0.04em' }}
        >
          SUPERBET
        </span>
      );
    case 'novibet':
      return (
        <span
          className={cn('font-sans font-extrabold lowercase', className)}
          style={{ ...baseStyle, color: '#003D7A', letterSpacing: '-0.03em' }}
        >
          novibet
        </span>
      );
  }
}

function UspShield({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 1.5 L21 4 V12 C21 17 17 21.5 12 22.5 C7 21.5 3 17 3 12 V4 Z"
        fill="#003C71"
        stroke="#FFC600"
        strokeWidth="1.5"
      />
      <path d="M8 8 L12 5 L16 8 L16 14 L12 17 L8 14 Z" fill="#FFC600" />
    </svg>
  );
}

function UfmgShield({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 1.5 L21 4 V12 C21 17 17 21.5 12 22.5 C7 21.5 3 17 3 12 V4 Z"
        fill="#5A2A00"
        stroke="#E6A537"
        strokeWidth="1.5"
      />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#E6A537"
        fontFamily="serif"
      >
        U
      </text>
    </svg>
  );
}

export const SOURCE_DISPLAY_NAME: Record<SourceKey, string> = {
  datafolha: 'Datafolha',
  folha: 'Folha de S.Paulo',
  uol: 'UOL',
  uolesporte: 'UOL Esporte',
  usp: 'USP',
  ufmg: 'UFMG',
  globoesporte: 'Globo Esporte',
  lance: 'Lance!',
  placar: 'Placar',
  gazeta: 'Gazeta Esportiva',
  premiere: 'Premiere',
  sportv: 'SporTV',
  espn: 'ESPN',
  goal: 'Goal',
  sofascore: 'SofaScore',
  flashscore: 'Flashscore',
  whoscored: 'WhoScored',
  fotmob: 'FotMob',
  opta: 'Opta',
  statsbomb: 'StatsBomb',
  footystats: 'FootyStats',
  betano: 'Betano',
  bet365: 'Bet365',
  betnacional: 'BetNacional',
  superbet: 'Superbet',
  novibet: 'Novibet',
};

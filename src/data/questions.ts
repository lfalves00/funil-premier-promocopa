import type { QuestionType } from '@/types/funnel';

export type StepId =
  | 'welcome'
  // ─────────── SEÇÃO A — Sobre você (3 Q) ───────────
  | 'q-age'
  | 'q-betting-time'
  | 'q-motivation'
  | 'fb-curve' // FB1 — Datafolha
  // ─────────── SEÇÃO B — Como você aposta hoje (5 Q) ───────────
  | 'q-format' // pré / ao vivo / ambos
  | 'q-bet-type' // simples / múltipla / sistema
  | 'q-markets' // multi
  | 'q-stake' // % banca por aposta
  | 'q-leagues' // multi
  | 'fb-leagues' // FB2 — condicional Brasileirão/Estaduais (cruzamento de fontes)
  // ─────────── SEÇÃO C — Como você decide (3 Q) ───────────
  | 'q-how-decide' // multi
  | 'q-time' // tempo pra decidir
  | 'q-missed' // já perdeu entrada
  | 'fb-method' // FB4 — Folha
  // ─────────── SEÇÃO D — O resultado real (2 Q) ───────────
  | 'q-current-result'
  | 'q-tilt'
  | 'fb-tilt' // FB5 — USP
  // ─────────── SEÇÃO E — Onde você quer chegar (1 Q) ───────────
  | 'q-main-problem'
  // ─────────── PRÉ-LOADING (1 Q + FB mecanismo) ───────────
  | 'q-resolves'
  | 'fb-mechanism' // FB6 — proprietário
  // ─────────── PÓS-QUIZ ───────────
  | 'loading'
  | 'diagnostic'
  | 'email'
  | 'agitation'
  | 'proof'
  | 'future-pacing'
  | 'scratch'
  | 'offer';

export interface StepConfig {
  id: StepId;
  type: QuestionType | 'transition' | 'feedback' | 'context' | 'loading' | 'result' | 'gate';
  /** se true, conta na barra de progresso "X de N" */
  inProgress: boolean;
  /** se true, só aparece quando o predicate retornar true (steps condicionais) */
  conditional?: boolean;
  label?: string;
}

export const STEPS: StepConfig[] = [
  { id: 'welcome', type: 'transition', inProgress: false, label: 'Boas-vindas' },
  // ── A
  { id: 'q-age', type: 'single-choice', inProgress: true, label: 'Idade' },
  { id: 'q-betting-time', type: 'single-choice', inProgress: true, label: 'Tempo apostando' },
  { id: 'q-motivation', type: 'single-choice', inProgress: true, label: 'Motivação' },
  { id: 'fb-curve', type: 'feedback', inProgress: true, label: 'Curva' },
  // ── B
  { id: 'q-format', type: 'single-choice', inProgress: true, label: 'Modalidade' },
  // Pergunta de tipo de aposta (simples/múltipla) desativada do fluxo
  // pra encolher o quiz pra 14 perguntas. O componente segue no projeto
  // — religar é só apagar essa flag + checker no store.
  {
    id: 'q-bet-type',
    type: 'single-choice',
    inProgress: true,
    conditional: true,
    label: 'Tipo aposta',
  },
  { id: 'q-markets', type: 'multi-choice', inProgress: true, label: 'Mercados' },
  { id: 'q-stake', type: 'single-choice', inProgress: true, label: 'Stake' },
  { id: 'q-leagues', type: 'multi-choice', inProgress: true, label: 'Ligas' },
  {
    id: 'fb-leagues',
    type: 'feedback',
    inProgress: true,
    conditional: true,
    label: 'Ligas BR',
  },
  // ── C
  { id: 'q-how-decide', type: 'multi-choice', inProgress: true, label: 'Como decide' },
  { id: 'q-time', type: 'single-choice', inProgress: true, label: 'Tempo decidir' },
  { id: 'q-missed', type: 'single-choice', inProgress: true, label: 'Entrada perdida' },
  { id: 'fb-method', type: 'feedback', inProgress: true, conditional: true, label: 'Método' },
  // ── D
  { id: 'q-current-result', type: 'single-choice', inProgress: true, label: 'Resultado' },
  { id: 'q-tilt', type: 'single-choice', inProgress: true, label: 'Tilt' },
  { id: 'fb-tilt', type: 'feedback', inProgress: true, conditional: true, label: 'Tilt FB' },
  // ── E
  { id: 'q-main-problem', type: 'single-choice', inProgress: true, label: 'Maior problema' },
  // ── Pré-loading
  { id: 'q-resolves', type: 'single-choice', inProgress: true, label: 'Resolve?' },
  { id: 'fb-mechanism', type: 'context', inProgress: true, label: 'Mecanismo' },
  // ── Pós-quiz
  { id: 'loading', type: 'loading', inProgress: false, label: 'Processando' },
  { id: 'diagnostic', type: 'result', inProgress: false, label: 'Diagnóstico' },
  // Email gate desativado do fluxo (mantido o componente no projeto pra
  // poder ser religado depois). `conditional: true` + checker que devolve
  // false faz o step ser pulado em next()/prev().
  { id: 'email', type: 'gate', inProgress: false, conditional: true, label: 'Email' },
  { id: 'agitation', type: 'context', inProgress: false, label: 'Agitação' },
  { id: 'proof', type: 'context', inProgress: false, label: 'Prova' },
  { id: 'future-pacing', type: 'context', inProgress: false, label: 'Future-pacing' },
  { id: 'scratch', type: 'transition', inProgress: false, label: 'Raspadinha' },
  { id: 'offer', type: 'result', inProgress: false, label: 'Oferta' },
];

// ============================================================================
// CONTEÚDO — perguntas + opções
// Copy respeita big ideas do FUNIL_ATUAL + reframes do AIstats
// Tom: apostador BR nativo
// ============================================================================

// ── A
export const AGE_OPTIONS = [
  {
    id: '18-29',
    label: '18 a 29',
    avatarTone: 'youth' as const,
    avatarSrc: '/brand/age/18-29.jpeg',
  },
  {
    id: '30-44',
    label: '30 a 44',
    avatarTone: 'mid' as const,
    avatarSrc: '/brand/age/30-44.jpeg',
  },
  {
    id: '45-59',
    label: '45 a 59',
    avatarTone: 'mature' as const,
    avatarSrc: '/brand/age/45-59.jpeg',
  },
  {
    id: '60-plus',
    label: '60+',
    avatarTone: 'senior' as const,
    avatarSrc: '/brand/age/60-plus.jpeg',
  },
];

export const BETTING_TIME_OPTIONS = [
  { id: 'novato', label: 'Faz pouco, até 3 meses', emoji: '🌱' },
  { id: '3m-1a', label: 'Entre 3 meses e 1 ano', emoji: '📖' },
  { id: '1-2a', label: 'De 1 a 2 anos', emoji: '📘' },
  { id: '3-5a', label: 'De 3 a 5 anos', emoji: '📒' },
  { id: '5+', label: 'Mais de 5 anos', emoji: '🧠' },
];

export const MOTIVATION_OPTIONS = [
  { id: 'watching', label: 'Já assisto futebol, por que não ganhar com isso', emoji: '📺' },
  { id: 'friends', label: 'Meus amigos apostam e eu quis entrar junto', emoji: '🤝' },
  { id: 'extra-income', label: 'Renda extra, preciso de uma grana a mais', emoji: '💰' },
  { id: 'test-knowledge', label: 'Quis testar se meu conhecimento valia algo', emoji: '🧠' },
];

// ── B
export const FORMAT_OPTIONS = [
  { id: 'pre', label: 'Pré-jogo, gosto de estudar antes', emoji: '🎯' },
  { id: 'live', label: 'Ao vivo, entro durante o jogo', emoji: '🔥' },
  { id: 'both', label: 'Os dois, depende do dia', emoji: '🔄' },
];

export const BET_TYPE_OPTIONS = [
  { id: 'simples', label: 'Simples, uma entrada por vez', emoji: '✅' },
  { id: 'multipla', label: 'Múltipla / bingo', emoji: '🔗' },
  { id: 'explorando', label: 'Ainda tô explorando o que combina comigo', emoji: '🤔' },
];

export const MARKETS_OPTIONS = [
  { id: 'vencedor', label: 'Vencedor da partida', emoji: '🏆' },
  { id: 'gols', label: 'Mais/Menos gols (over/under)', emoji: '⚽' },
  { id: 'ambas', label: 'Ambas as equipes marcam', emoji: '🤝' },
  { id: 'escanteios', label: 'Escanteios', emoji: '🚩' },
  { id: 'cartoes', label: 'Cartões', emoji: '🟨' },
  { id: 'handicap', label: 'Handicap asiático/europeu', emoji: '⚖️' },
  { id: 'placar', label: 'Placar exato', emoji: '🎯' },
  { id: 'tempos', label: '1º / 2º tempo separado', emoji: '⏱️' },
];

export const STAKE_OPTIONS = [
  { id: '1-2', label: '1 a 2% da banca, disciplinado', emoji: '🧘' },
  { id: '3-10', label: '3 a 10% da banca', emoji: '📊' },
  { id: '10-20', label: '10 a 20% da banca', emoji: '🔥' },
  { id: '20+', label: '20%+, vou com tudo', emoji: '💥' },
  { id: 'no-track', label: 'Não acompanho isso direito', emoji: '🤷' },
];

export const LEAGUE_OPTIONS = [
  {
    id: 'br-a',
    label: 'Brasileirão Série A',
    emoji: '🇧🇷',
    image: '/brand/leagues/brasileirao-a.webp',
  },
  // Copa do Brasil promovida pra logo abaixo do Brasileirão (são as 2
  // competições nacionais brasileiras principais).
  {
    id: 'copas',
    label: 'Copa do Brasil',
    emoji: '🥇',
    image: '/brand/leagues/copa-do-brasil.webp',
  },
  { id: 'br-b', label: 'Série B / C', emoji: '🥈', image: '/brand/leagues/serie-b-c.webp' },
  {
    id: 'premier-league',
    label: 'Premier League',
    emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    image: '/brand/leagues/premier-league.webp',
  },
  { id: 'la-liga', label: 'La Liga · Série A', emoji: '🇪🇸', image: '/brand/leagues/la-liga.webp' },
  {
    id: 'champions',
    label: 'Champions League',
    emoji: '🏆',
    image: '/brand/leagues/champions-league.webp',
  },
  // Libertadores agora agrupa também Sul-Americana (ambas continentais Conmebol).
  {
    id: 'libertadores',
    label: 'Libertadores · Sul-Americana',
    emoji: '🏆',
    image: '/brand/leagues/libertadores.webp',
  },
  { id: 'all', label: 'Acompanho outras ligas', emoji: '♾️' },
];

// ── C
export const HOW_DECIDE_OPTIONS = [
  { id: 'telegram', label: 'Sigo tips de Telegram / Insta', emoji: '📱' },
  { id: 'stats', label: 'Vejo estatística e tabela na hora', emoji: '📊' },
  { id: 'friends', label: 'Palpite de amigo ou grupo', emoji: '👥' },
  { id: 'intuition', label: 'Sigo intuição, vai no que parece certo', emoji: '🤞' },
  { id: 'none', label: 'Não tenho método definido', emoji: '🤷' },
];

export const TIME_OPTIONS = [
  { id: 'seconds', label: 'Segundos, tô na rua', emoji: '🏃' },
  { id: 'minutes', label: 'Poucos minutos', emoji: '⏳' },
  { id: 'half-hour', label: 'Meia hora no máximo', emoji: '🕐' },
  { id: 'plenty', label: 'Tenho tempo de sobra', emoji: '🧘' },
];

export const MISSED_OPTIONS = [
  { id: 'many', label: 'Sim, várias vezes', emoji: '😩' },
  { id: 'some', label: 'Já aconteceu algumas vezes', emoji: '😔' },
  { id: 'rare', label: 'Raramente', emoji: '🤏' },
  { id: 'never', label: 'Não costumo perder por isso', emoji: '🙌' },
];

// ── D
export const CURRENT_RESULT_OPTIONS = [
  { id: 'losing', label: 'Estou perdendo dinheiro', emoji: '📉' },
  { id: 'breakeven', label: 'Mais ou menos no zero', emoji: '⚖️' },
  { id: 'small-profit', label: 'Algum lucro, nada absurdo', emoji: '💵' },
  { id: 'good-profit', label: 'Lucro consistente', emoji: '💰' },
];

export const TILT_OPTIONS = [
  { id: 'never', label: 'Nunca, mantenho disciplina', emoji: '🧘' },
  { id: 'sometimes', label: 'Às vezes, tento controlar', emoji: '😅' },
  { id: 'often', label: 'Mais do que gostaria de admitir', emoji: '🤦' },
];

// ── E
export const MAIN_PROBLEM_OPTIONS = [
  { id: 'time', label: 'Não tenho tempo de analisar', emoji: '⏰' },
  { id: 'sources', label: 'Não confio nas fontes', emoji: '🚫' },
  { id: 'stats', label: 'Não entendo de estatística', emoji: '🤯' },
  { id: 'losing', label: 'Perco mais do que ganho', emoji: '😤' },
];

// ── Pré-loading
export const RESOLVE_OPTIONS = [
  { id: 'muito', label: 'Sim, ajudaria muito', emoji: '🔥' },
  { id: 'parece', label: 'Parece bom', emoji: '🙂' },
  { id: 'ver', label: 'Quero ver funcionar primeiro', emoji: '🤔' },
];

// ============================================================================
// REGRA DE COPY — sem em dash (—)
// Nenhuma copy visível ao lead deve usar em dash. Sinaliza texto gerado por IA
// e queima a percepção de qualidade. Use vírgula, ponto ou ponto e vírgula.
// ============================================================================

// ============================================================================
// LOOKUP DE OPÇÕES PARA ANALYTICS
// Usado por src/store/funnel-store.ts + src/lib/faTracker.ts para resolver
// rotulo/indice/letra de uma opção a partir só do stepId + optionId, sem
// precisar que cada step component passe metadata extra.
// ============================================================================

type OptionLike = { id: string; label: string };

/** Mapping stepId → array de opções daquele step. Manter sincronizado. */
const STEP_OPTIONS_MAP: Partial<Record<StepId, readonly OptionLike[]>> = {
  'q-age': AGE_OPTIONS,
  'q-betting-time': BETTING_TIME_OPTIONS,
  'q-motivation': MOTIVATION_OPTIONS,
  'q-format': FORMAT_OPTIONS,
  'q-bet-type': BET_TYPE_OPTIONS,
  'q-markets': MARKETS_OPTIONS,
  'q-stake': STAKE_OPTIONS,
  'q-leagues': LEAGUE_OPTIONS,
  'q-how-decide': HOW_DECIDE_OPTIONS,
  'q-time': TIME_OPTIONS,
  'q-missed': MISSED_OPTIONS,
  'q-current-result': CURRENT_RESULT_OPTIONS,
  'q-tilt': TILT_OPTIONS,
  'q-main-problem': MAIN_PROBLEM_OPTIONS,
  'q-resolves': RESOLVE_OPTIONS,
};

/**
 * Resolve metadata de uma opção a partir do stepId + optionId.
 * Retorna null se o step não tem opções catalogadas (ex.: feedback pages).
 * `letra` é derivada do índice: 0→A, 1→B, etc.
 */
export function getOptionMeta(
  stepId: StepId,
  optionId: string,
): { id: string; rotulo: string; indice: number; letra: string } | null {
  const options = STEP_OPTIONS_MAP[stepId];
  if (!options) return null;
  const idx = options.findIndex((o) => o.id === optionId);
  if (idx === -1) return null;
  return {
    id: optionId,
    rotulo: options[idx].label,
    indice: idx,
    letra: String.fromCharCode(65 + idx), // 0→A, 1→B, ...
  };
}

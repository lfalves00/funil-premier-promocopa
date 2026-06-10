import type { FunnelAnswers } from '@/types/funnel';

export type ScoreLevel = 'baixo' | 'medio' | 'alto';

export type PersonaId =
  | 'no-vermelho'
  | 'emocional'
  | 'cacador'
  | 'no-chute'
  | 'iniciante'
  | 'multipla'
  | 'ao-vivo'
  | 'veterano'
  | 'disciplinado'
  | 'casual';

export interface Persona {
  id: PersonaId;
  label: string;
  tagline: string;
}

const PERSONAS: Record<PersonaId, Persona> = {
  'no-vermelho': {
    id: 'no-vermelho',
    label: 'Apostador no vermelho',
    tagline: 'Banca caindo. Dobra a aposta pra recuperar, perde mais.',
  },
  emocional: {
    id: 'emocional',
    label: 'Apostador emocional',
    tagline: 'Decide na adrenalina, não no dado. Aí a banca cobra a conta.',
  },
  cacador: {
    id: 'cacador',
    label: 'Caçador de odd alta',
    tagline: 'Vai de múltipla agressiva. Quando bate é festa, quando vermelha derrete tudo.',
  },
  'no-chute': {
    id: 'no-chute',
    label: 'Apostador no chute',
    tagline: 'Anos apostando, mas ainda decide na intuição. Banca vai e volta.',
  },
  iniciante: {
    id: 'iniciante',
    label: 'Apostador iniciante',
    tagline: 'Tá começando. Ainda sem método, ainda passando pela curva do prejuízo.',
  },
  multipla: {
    id: 'multipla',
    label: 'Apostador de múltipla',
    tagline: 'Joga acumulado. Precisa filtrar cada perna antes de fechar.',
  },
  'ao-vivo': {
    id: 'ao-vivo',
    label: 'Apostador ao vivo',
    tagline: 'Decide durante o jogo. Segundo importa, e a casa sabe disso.',
  },
  veterano: {
    id: 'veterano',
    label: 'Apostador veterano',
    tagline: 'Já tem rodagem e lucra. Agora é otimizar onde a casa erra mais.',
  },
  disciplinado: {
    id: 'disciplinado',
    label: 'Apostador disciplinado',
    tagline: 'Gestão de banca em dia. Falta o dado certo pra subir de nível.',
  },
  casual: {
    id: 'casual',
    label: 'Apostador casual',
    tagline: 'Aposta de fim de semana, sem pressa. Quer mais consistência sem ter que estudar.',
  },
};

/**
 * Persona única por prioridade (primeira regra que casa vence).
 * Ordem desenhada pra entregar variação real: a maioria dos leads cai num bucket
 * específico (no-vermelho, emocional, no-chute, etc.) em vez de virar tudo iniciante.
 * "Iniciante" agora é o último recurso pra quem é genuinamente novo.
 */
export function derivePersona(answers: FunnelAnswers): Persona {
  const a = answers;
  const result = a['q-current-result'] as string | undefined;
  const tilt = a['q-tilt'] as string | undefined;
  const time = a['q-betting-time'] as string | undefined;
  const decide = (a['q-how-decide'] as string[] | undefined) ?? [];
  const betType = a['q-bet-type'] as string | undefined;
  const format = a['q-format'] as string | undefined;
  const stake = a['q-stake'] as string | undefined;

  const isHighStake = stake === '10-20' || stake === '20+' || stake === 'no-track';
  const isVeteran = time === '3-5a' || time === '5+';
  const isNewbie = time === 'novato' || time === '3m-1a';
  const isProfit = result === 'small-profit' || result === 'good-profit';
  const noMethod = decide.includes('intuition') || decide.includes('none');
  const hasStats = decide.includes('stats');

  // 1. No vermelho — perdendo + algum sinal de descontrole
  if (result === 'losing' && (isHighStake || tilt !== 'never')) {
    return PERSONAS['no-vermelho'];
  }
  // 2. Emocional — tilt frequente derruba qualquer outra leitura
  if (tilt === 'often') {
    return PERSONAS.emocional;
  }
  // 3. Caçador de odd alta — múltipla + risco alto
  if (betType === 'multipla' && isHighStake) {
    return PERSONAS.cacador;
  }
  // 4. Múltipla padrão
  if (betType === 'multipla') {
    return PERSONAS.multipla;
  }
  // 5. Ao vivo
  if (format === 'live') {
    return PERSONAS['ao-vivo'];
  }
  // 6. No chute — tempo de jogo mas decide na intuição
  if (noMethod && !hasStats && !isNewbie) {
    return PERSONAS['no-chute'];
  }
  // 7. Veterano lucrativo
  if (isVeteran && isProfit) {
    return PERSONAS.veterano;
  }
  // 8. Disciplinado
  if (stake === '1-2' && tilt === 'never') {
    return PERSONAS.disciplinado;
  }
  // 9. Iniciante — só pra quem é genuinamente novo
  if (isNewbie) {
    return PERSONAS.iniciante;
  }
  // 10. Casual — fallback
  return PERSONAS.casual;
}

/**
 * Score do gauge do diagnóstico. Calcula 0–100 a partir das respostas que medem
 * performance. Pesos rebalanceados pra evitar que toda resposta com 1 sinal
 * negativo caia direto pra "baixo". Spread alvo: leads médios 35–60.
 */
export function calculateScore(answers: FunnelAnswers): {
  level: ScoreLevel;
  raw: number;
  detail: { label: string; impact: 'positive' | 'negative' | 'neutral'; weight: number }[];
} {
  const a = answers;
  const detail: { label: string; impact: 'positive' | 'negative' | 'neutral'; weight: number }[] =
    [];
  let score = 50; // base neutra

  // 1. Resultado atual (peso 35)
  switch (a['q-current-result']) {
    case 'losing':
      score -= 24;
      detail.push({ label: 'Resultado atual', impact: 'negative', weight: 35 });
      break;
    case 'breakeven':
      score -= 4;
      detail.push({ label: 'Resultado atual', impact: 'neutral', weight: 35 });
      break;
    case 'small-profit':
      score += 14;
      detail.push({ label: 'Resultado atual', impact: 'positive', weight: 35 });
      break;
    case 'good-profit':
      score += 26;
      detail.push({ label: 'Resultado atual', impact: 'positive', weight: 35 });
      break;
  }

  // 2. Como decide (peso 25)
  const decide = (a['q-how-decide'] as string[] | undefined) ?? [];
  const hasStats = decide.includes('stats');
  const hasIntuition = decide.includes('intuition') || decide.includes('none');
  const hasGroupTips = decide.includes('telegram') || decide.includes('friends');

  if (hasStats && !hasIntuition) {
    score += 14;
    detail.push({ label: 'Como decide', impact: 'positive', weight: 25 });
  } else if (hasIntuition) {
    score -= 13;
    detail.push({ label: 'Como decide', impact: 'negative', weight: 25 });
  } else if (hasGroupTips) {
    score -= 6;
    detail.push({ label: 'Como decide', impact: 'neutral', weight: 25 });
  } else {
    detail.push({ label: 'Como decide', impact: 'neutral', weight: 25 });
  }

  // 3. Tilt (peso 15)
  switch (a['q-tilt']) {
    case 'never':
      score += 10;
      detail.push({ label: 'Autocontrole', impact: 'positive', weight: 15 });
      break;
    case 'sometimes':
      score -= 4;
      detail.push({ label: 'Autocontrole', impact: 'neutral', weight: 15 });
      break;
    case 'often':
      score -= 13;
      detail.push({ label: 'Autocontrole', impact: 'negative', weight: 15 });
      break;
  }

  // 4. Gestão de banca / stake (peso 15)
  switch (a['q-stake']) {
    case '1-2':
      score += 10;
      detail.push({ label: 'Gestão de banca', impact: 'positive', weight: 15 });
      break;
    case '3-10':
      score += 2;
      detail.push({ label: 'Gestão de banca', impact: 'neutral', weight: 15 });
      break;
    case '10-20':
      score -= 6;
      detail.push({ label: 'Gestão de banca', impact: 'negative', weight: 15 });
      break;
    case '20+':
      score -= 12;
      detail.push({ label: 'Gestão de banca', impact: 'negative', weight: 15 });
      break;
    case 'no-track':
      score -= 8;
      detail.push({ label: 'Gestão de banca', impact: 'negative', weight: 15 });
      break;
  }

  // 5. Tempo no mercado (peso 10)
  switch (a['q-betting-time']) {
    case 'novato':
      score -= 6;
      detail.push({ label: 'Tempo apostando', impact: 'negative', weight: 10 });
      break;
    case '3m-1a':
      score -= 2;
      detail.push({ label: 'Tempo apostando', impact: 'neutral', weight: 10 });
      break;
    case '1-2a':
      score += 2;
      detail.push({ label: 'Tempo apostando', impact: 'neutral', weight: 10 });
      break;
    case '3-5a':
      score += 5;
      detail.push({ label: 'Tempo apostando', impact: 'positive', weight: 10 });
      break;
    case '5+':
      score += 7;
      detail.push({ label: 'Tempo apostando', impact: 'positive', weight: 10 });
      break;
  }

  // 6. Já perdeu entrada por falta de tempo (peso 5)
  switch (a['q-missed']) {
    case 'many':
      score -= 4;
      break;
    case 'some':
      score -= 1;
      break;
    case 'rare':
    case 'never':
      score += 3;
      break;
  }

  const raw = Math.max(4, Math.min(96, Math.round(score)));
  // Thresholds abertos pra dar variação: minoria cai em alto, maioria oscila entre baixo/medio.
  const level: ScoreLevel = raw < 34 ? 'baixo' : raw < 66 ? 'medio' : 'alto';

  return { level, raw, detail };
}

// ============================================================================
// Helpers de feedback condicional
// ============================================================================

export function shouldShowLeaguesFeedback(answers: FunnelAnswers): boolean {
  const leagues = (answers['q-leagues'] as string[] | undefined) ?? [];
  return leagues.some((l) => ['br-a', 'br-b', 'estaduais', 'copas', 'all'].includes(l));
}

export function shouldShowMethodFeedback(answers: FunnelAnswers): boolean {
  const decide = (answers['q-how-decide'] as string[] | undefined) ?? [];
  return decide.some((d) => ['telegram', 'intuition', 'none', 'friends'].includes(d));
}

export function shouldShowTiltFeedback(answers: FunnelAnswers): boolean {
  // mostra pra todo mundo, exceto quem declarou "Lucro consistente"
  return answers['q-current-result'] !== 'good-profit';
}

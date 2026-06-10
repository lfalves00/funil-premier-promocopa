/**
 * Funnel Analytics tracker — envia eventos do funil para o Supabase
 * (tabelas fa_sessions, fa_steps, fa_options, fa_step_events, fa_touches).
 *
 * Uso:
 *   - initFunnelAnalytics()             → 1x quando o funil monta
 *   - trackLoaded(step)                 → ao step ativo mudar
 *   - trackAnswered(step, option, val?) → ao gravar resposta
 *   - trackClicked(step)                → em CTAs navegacionais
 *
 * Todos os track* são fire-and-forget — NUNCA dê await. A rede do
 * Supabase fica em paralelo, a UI continua respondendo.
 *
 * Degradação: se NEXT_PUBLIC_SUPABASE_URL/ANON_KEY não estiverem
 * setadas, o módulo vira no-op silenciosamente. Não estoura no build,
 * não spamma o console.
 *
 * Atribuição de anúncio: src NÃO é origem — é o ID do visitante
 * gerenciado pelo GTM (cookie `index`). A origem real são os utm_*
 * e fbclid. Ver doc específica em comentários abaixo.
 */
import type { MouseEvent } from 'react';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from '@/lib/env';

const FUNNEL_SLUG = 'premier';
const SESSION_KEY = 'fa_session_id';
const SRC_CACHE_KEY = 'fa_src';

// Localstorage do histórico de atribuição (multi-touch).
const FIRST_UTMS_KEY = 'fa_first_utms';
const LAST_UTMS_KEY = 'fa_last_utms';

// LEGACY — mantido pra compat de leitura, write deprecado.
const FIRST_TOUCH_KEY = 'fa_first_touch';

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_id',
  'utm_content',
  'utm_term',
] as const;

/**
 * Mapping utm_* → nome do cookie que o GTM seta na landing.
 * O GTM persiste UTMs em cookies próprios pra sobreviver navegação
 * client-side e refreshes parciais.
 */
const COOKIE_UTM_MAP: Record<(typeof UTM_KEYS)[number], string> = {
  utm_source: 'cookieUtmSource',
  utm_medium: 'cookieUtmMedium',
  utm_campaign: 'cookieUtmCampaign',
  utm_id: 'cookieUtmId',
  utm_content: 'cookieUtmContent',
  utm_term: 'cookieUtmTerm',
};

// ============================================================================
// TIMING CRÍTICO — snapshot da querystring no IMPORT TIME do módulo.
//
// A tag custom HTML do GTM reescreve a URL via history.replaceState logo
// após o load, sobrescrevendo `src` e potencialmente outros params. Esse
// snapshot preserva os utm_* e fbclid ORIGINAIS da chegada do lead,
// antes da reescrita. Toda a captura de toques e snapshots de UTMs usa
// INITIAL_PARAMS, NÃO window.location.search.
// ============================================================================
const INITIAL_PARAMS: URLSearchParams =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search)
    : new URLSearchParams();

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp('(?:^|; )' + escaped + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

// ============================================================================
// Supabase client
// ============================================================================
const supabase: SupabaseClient | null =
  env.SUPABASE_URL && env.SUPABASE_ANON_KEY
    ? createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY)
    : null;

// ============================================================================
// Session / visitor IDs
// ============================================================================
function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

/**
 * ID do visitante gerenciado pelo GTM (cookie `index`, fallback localStorage
 * `index`). Pode ser null em bootstraps que correm antes da tag GTM rodar
 * — nesse caso a função retryGtmIndexIdIfPending() faz UPDATE no primeiro
 * evento que pegar valor.
 */
function getGtmIndexId(): string | null {
  if (typeof window === 'undefined') return null;
  const fromCookie = readCookie('index');
  if (fromCookie) return fromCookie;
  try {
    return localStorage.getItem('index');
  } catch {
    return null;
  }
}

// ============================================================================
// Helpers de UTMs / origem
// ============================================================================

interface InitialOriginSnapshot {
  src_raw?: string;
  fbclid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

/** Snapshot da URL original (INITIAL_PARAMS) com utm_* + fbclid + src_raw. */
function getInitialOriginSnapshot(): InitialOriginSnapshot {
  const out: InitialOriginSnapshot = {};
  const srcRaw = INITIAL_PARAMS.get('src');
  if (srcRaw) out.src_raw = srcRaw;
  const fbclid = INITIAL_PARAMS.get('fbclid');
  if (fbclid) out.fbclid = fbclid;
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const) {
    const v = INITIAL_PARAMS.get(k);
    if (v) out[k] = v;
  }
  return out;
}

/**
 * True se a URL inicial trouxe origem real de anúncio (utm_source,
 * utm_campaign, utm_content ou fbclid). Trigger pra registrar toque.
 * utm_medium e utm_term sozinhos NÃO contam — utm_term é injetado pelo
 * GTM nos links internos, e utm_medium sem source é ruído.
 */
function hasOriginParam(): boolean {
  return (
    !!INITIAL_PARAMS.get('utm_source') ||
    !!INITIAL_PARAMS.get('utm_campaign') ||
    !!INITIAL_PARAMS.get('utm_content') ||
    !!INITIAL_PARAMS.get('fbclid')
  );
}

// ============================================================================
// fa_first_utms / fa_last_utms (localStorage)
// ============================================================================

export interface UtmsSnapshot {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  at: string; // ISO 8601
}

function buildUtmsSnapshotFromInitial(): UtmsSnapshot {
  const o = getInitialOriginSnapshot();
  const snap: UtmsSnapshot = { at: new Date().toISOString() };
  if (o.utm_source) snap.utm_source = o.utm_source;
  if (o.utm_medium) snap.utm_medium = o.utm_medium;
  if (o.utm_campaign) snap.utm_campaign = o.utm_campaign;
  if (o.utm_content) snap.utm_content = o.utm_content;
  if (o.utm_term) snap.utm_term = o.utm_term;
  if (o.fbclid) snap.fbclid = o.fbclid;
  return snap;
}

export function getFirstUtms(): UtmsSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(FIRST_UTMS_KEY);
    return raw ? (JSON.parse(raw) as UtmsSnapshot) : null;
  } catch {
    return null;
  }
}

export function getLastUtms(): UtmsSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LAST_UTMS_KEY);
    return raw ? (JSON.parse(raw) as UtmsSnapshot) : null;
  } catch {
    return null;
  }
}

/**
 * Persiste o snapshot atual nos 2 stores:
 *   - fa_last_utms: SEMPRE atualiza (último toque).
 *   - fa_first_utms: SÓ grava se ainda não existir (primeiro toque, write-once).
 *
 * Só faz qualquer coisa se a URL inicial trouxe origem real. Visita direta
 * sem nenhum parâmetro → no-op silencioso.
 */
function persistUtmsSnapshot() {
  if (typeof window === 'undefined') return;
  if (!hasOriginParam()) return;

  const snap = buildUtmsSnapshotFromInitial();
  const serialized = JSON.stringify(snap);

  try {
    localStorage.setItem(LAST_UTMS_KEY, serialized);
  } catch {
    // bloqueado — segue.
  }
  try {
    if (!localStorage.getItem(FIRST_UTMS_KEY)) {
      localStorage.setItem(FIRST_UTMS_KEY, serialized);
    }
  } catch {
    // bloqueado — segue.
  }
}

// ============================================================================
// fa_touches — 1 row por page-load com origem
// ============================================================================

async function insertTouchIfHasOrigin() {
  if (!supabase || !hasOriginParam()) return;
  const o = getInitialOriginSnapshot();
  try {
    await supabase.from('fa_touches').insert({
      session_id: getSessionId(),
      gtm_index_id: getGtmIndexId(),
      src_raw: o.src_raw ?? null,
      fbclid: o.fbclid ?? null,
      utm_source: o.utm_source ?? null,
      utm_medium: o.utm_medium ?? null,
      utm_campaign: o.utm_campaign ?? null,
      utm_content: o.utm_content ?? null,
      utm_term: o.utm_term ?? null,
    });
  } catch {
    // Tolerante: se fa_touches ainda não existe (DDL pendente no Lovable),
    // no-op. Quando a tabela for criada, começa a popular automaticamente.
  }
}

// ============================================================================
// gtm_index_id — bridge sessão ↔ venda
//
// Bootstrap pode rodar ANTES da tag custom do GTM setar o cookie `index`.
// Nesse caso o upsert da sessão grava gtm_index_id=null. Retry no primeiro
// evento que pegar o cookie já preenchido → UPDATE só se ainda for null.
// ============================================================================

let gtmIndexIdRetryDone = false;

async function retryGtmIndexIdIfPending() {
  if (gtmIndexIdRetryDone || !supabase) return;
  const id = getGtmIndexId();
  if (!id) return; // Cookie ainda não disponível — tenta no próximo evento.
  gtmIndexIdRetryDone = true; // Marca como feito ANTES do await (idempotente).
  try {
    await supabase
      .from('fa_sessions')
      .update({ gtm_index_id: id })
      .eq('id', getSessionId())
      .is('gtm_index_id', null); // Só atualiza se ainda for null (não sobrescreve).
  } catch {
    // Coluna gtm_index_id ainda não existe → no-op até o ALTER TABLE rodar.
  }
}

// ============================================================================
// Bootstrap da sessão + emit dos eventos
// ============================================================================

export type Step = { id: string; index?: number; nome?: string; tipo?: string };
export type Option = { id: string; letra?: string; indice?: number; rotulo?: string };

let initialized = false;

export async function initFunnelAnalytics() {
  if (typeof window === 'undefined' || initialized || !supabase) return;
  initialized = true;

  // Persiste fa_first_utms / fa_last_utms localmente (write-once / always).
  persistUtmsSnapshot();

  // Upsert da sessão. NÃO mudamos comportamento de src nem dos utm_* —
  // só ADICIONAMOS gtm_index_id. Coluna nova é tolerada via try/catch caso
  // o ALTER TABLE ainda não tenha sido aplicado no Supabase.
  const p = new URLSearchParams(window.location.search);
  try {
    await supabase.from('fa_sessions').upsert(
      {
        id: getSessionId(),
        funnel_slug: FUNNEL_SLUG,
        variant: p.get('v') ?? p.get('variant'),
        user_agent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        screen: `${window.screen.width}x${window.screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        // src: mantém o valor que a URL traz (URL → cookie → localStorage,
        // gerenciado pelo GTM). Não tocamos.
        src: getSrc(),
        // NOVO: bridge sessão ↔ venda. ID do visitante do GTM.
        gtm_index_id: getGtmIndexId(),
        fbclid: p.get('fbclid'),
        utm_source: p.get('utm_source'),
        utm_medium: p.get('utm_medium'),
        utm_campaign: p.get('utm_campaign'),
        utm_id: p.get('utm_id'),
        utm_content: p.get('utm_content'),
        utm_term: p.get('utm_term'),
      },
      { onConflict: 'id', ignoreDuplicates: true },
    );
  } catch {
    // Silencioso — não quebra a UI se o backend falhar.
  }

  // Insere toque (só se URL inicial tinha origem real).
  await insertTouchIfHasOrigin();
}

async function emit(
  step: Step,
  eventType: 'loaded' | 'clicked' | 'answered',
  option?: Option,
  value?: string,
) {
  if (typeof window === 'undefined' || !supabase) return;

  // Retry do gtm_index_id se o bootstrap pegou null. Tenta uma vez,
  // bem-sucedido ou não, pra não spammar updates.
  void retryGtmIndexIdIfPending();

  try {
    await supabase.from('fa_steps').upsert(
      {
        id: step.id,
        funnel_slug: FUNNEL_SLUG,
        ordem: step.index ?? null,
        nome: step.nome ?? null,
        tipo: step.tipo ?? 'other',
      },
      { onConflict: 'id', ignoreDuplicates: true },
    );

    if (option?.id) {
      await supabase.from('fa_options').upsert(
        {
          id: option.id,
          step_id: step.id,
          letra: option.letra ?? null,
          indice: option.indice ?? null,
          rotulo: option.rotulo ?? null,
        },
        { onConflict: 'id', ignoreDuplicates: true },
      );
    }

    await supabase.from('fa_step_events').insert({
      session_id: getSessionId(),
      step_id: step.id,
      step_index: step.index ?? null,
      event_type: eventType,
      option_id: option?.id ?? null,
      value: value ?? option?.rotulo ?? null,
    });
  } catch {
    // Silencioso.
  }
}

export const trackLoaded = (step: Step) => emit(step, 'loaded');
export const trackClicked = (step: Step) => emit(step, 'clicked');
export const trackAnswered = (step: Step, option: Option, value?: string) =>
  emit(step, 'answered', option, value);

// ============================================================================
// src resolver (mantido — usado pelo upsert da sessão).
//
// IMPORTANTE: NÃO tocamos `src` em URL / links / checkout. Esse param é
// gerenciado 100% pelo GTM (tag custom HTML reescreve a URL e injeta nos
// data-href). Só LEMOS pra persistir no banco e dar pra atribuição.
// ============================================================================

/**
 * Resolve o `src` (visitor ID gerenciado pelo GTM):
 *   1. sessionStorage cache (resolvido nesse tab)
 *   2. ?src da URL atual (já pode estar reescrito pelo GTM)
 *   3. cookie `index` (canônico do GTM)
 *   4. localStorage `index` (fallback do GTM)
 */
export function getSrc(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const cached = sessionStorage.getItem(SRC_CACHE_KEY);
    if (cached) return cached;
  } catch {
    /* storage bloqueado */
  }
  const urlSrc = new URLSearchParams(window.location.search).get('src');
  if (urlSrc) {
    saveSrc(urlSrc);
    return urlSrc;
  }
  const cookieSrc = readCookie('index');
  if (cookieSrc) {
    saveSrc(cookieSrc);
    return cookieSrc;
  }
  try {
    const lsSrc = localStorage.getItem('index');
    if (lsSrc) {
      saveSrc(lsSrc);
      return lsSrc;
    }
  } catch {
    /* storage bloqueado */
  }
  return null;
}

function saveSrc(value: string) {
  try {
    sessionStorage.setItem(SRC_CACHE_KEY, value);
  } catch {
    /* storage bloqueado */
  }
}

// ============================================================================
// LEGACY: getFirstTouch / captureFirstTouchIfMissing
//
// Implementação antiga que misturava src + utm. Mantida pra leitura
// retroativa de leads que já têm fa_first_touch no localStorage, mas o
// write virou no-op — a nova primeira-toque persistence é fa_first_utms.
// ============================================================================

export interface FirstTouch {
  src?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_id?: string;
  utm_content?: string;
  utm_term?: string;
  at: string;
}

/** @deprecated Use getFirstUtms(). Mantido pra leitura de dados antigos. */
export function getFirstTouch(): FirstTouch | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(FIRST_TOUCH_KEY);
    return raw ? (JSON.parse(raw) as FirstTouch) : null;
  } catch {
    return null;
  }
}

/** @deprecated Persistência migrou pra fa_first_utms via persistUtmsSnapshot(). */
export function captureFirstTouchIfMissing(): FirstTouch | null {
  return getFirstTouch();
}

// ============================================================================
// Checkout URL enrichment
//
// IMPORTANTE: NÃO tocamos `src` na URL final (GTM gerencia esse param).
// Adicionamos só utm_* + fbclid + gclid pra carregar atribuição até o Payt.
// ============================================================================

/**
 * Monta a URL final do checkout enriquecida com:
 *   - utm_source/medium/campaign/id/content/term (URL → cookie `cookieUtmXxx`)
 *   - fbclid / gclid (URL → cookies do Meta `_fbc` / Google `_gcl_aw`)
 *
 * NÃO toca em `src` — esse param é injetado pelo GTM no data-href do
 * checkout antes do click, é parte do contrato de atribuição de venda
 * do server-side GTM.
 *
 * Preserva qualquer param já existente na baseUrl.
 */
export function buildCheckoutUrl(baseUrl: string): string {
  if (typeof window === 'undefined') return baseUrl;

  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    return baseUrl;
  }

  const params = new URLSearchParams(window.location.search);

  for (const key of UTM_KEYS) {
    if (url.searchParams.has(key)) continue;
    const value = params.get(key) ?? readCookie(COOKIE_UTM_MAP[key]);
    if (value) url.searchParams.set(key, value);
  }

  if (!url.searchParams.has('fbclid')) {
    const fbclid = params.get('fbclid') ?? readCookie('_fbc') ?? readCookie('cookieFbclid');
    if (fbclid) url.searchParams.set('fbclid', fbclid);
  }
  if (!url.searchParams.has('gclid')) {
    const gclid = params.get('gclid') ?? readCookie('_gcl_aw') ?? readCookie('cookieGclid');
    if (gclid) url.searchParams.set('gclid', gclid);
  }

  return url.toString();
}

/**
 * Helper pra onClick de CTAs de checkout. Mantém GTM `gtm.linkClick`
 * funcionando (evento dispara antes do preventDefault) e cmd/middle-click
 * com comportamento nativo.
 */
export function navigateToEnrichedCheckout(
  e: MouseEvent<HTMLAnchorElement>,
  baseUrl: string,
) {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  window.location.assign(buildCheckoutUrl(baseUrl));
}

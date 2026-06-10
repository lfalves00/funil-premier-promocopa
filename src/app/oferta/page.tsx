'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import CountUp from 'react-countup';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  Eye,
  Flame,
  Layers,
  Radio,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Users,
  Wand2,
  Zap,
} from 'lucide-react';
import { PaymentLogo } from '@/components/funnel/payment-logo';
import { PremierLogoStack } from '@/components/funnel/premier-logo-stack';
import { cn } from '@/lib/utils';
import {
  initFunnelAnalytics,
  trackLoaded,
  trackClicked,
  navigateToEnrichedCheckout,
} from '@/lib/faTracker';

// Step "virtual" pra essa página fora do funil principal (back-redirect).
// Mantém um stepId estável pra agrupar eventos no relatório do Supabase.
const OFERTA_STEP = {
  id: 'oferta-backredirect-copa',
  nome: 'Oferta back-redirect (copa)',
  tipo: 'oferta',
};
const CTA_BEGIN_CHECKOUT = {
  id: 'cta-begin-checkout-oferta-copa',
  nome: 'CTA begin_checkout (oferta · copa)',
  tipo: 'cta',
};

/* ───────────────────────────────── constants ──────────────────────────────── */

const FIRST_MONTH_PRICE = 1;
// Back-redirect: além do 1º mês a R$1, oferece -R$10 OFF na recorrência
// (R$37 → R$27/mês). É a recuperação final, então o sweetener é maior.
const RECURRING_PRICE = 27;
const RECURRING_ORIGINAL = 37;
const RECURRING_SAVING = RECURRING_ORIGINAL - RECURRING_PRICE;
const FIRST_MONTH_ORIGINAL = 37;
const SAVING_FIRST_MONTH = FIRST_MONTH_ORIGINAL - FIRST_MONTH_PRICE;
const TIMER_SECONDS = 5 * 60;
const CHECKOUT_URL = 'https://checkout.payt.com.br/5d5b91cc00dc2706d62ef57b9d89faeb';
const TOTAL_SLOTS = 30;
const INITIAL_SLOTS_LEFT = 14;

const PAYMENT_METHODS = ['visa', 'mastercard', 'elo'] as const;

const RECENT_BUYERS = [
  { name: 'João V.', city: 'Belo Horizonte', when: 'há 32 segundos' },
  { name: 'Marcos R.', city: 'São Paulo', when: 'há 1 minuto' },
  { name: 'Lucas P.', city: 'Salvador', when: 'há 2 minutos' },
  { name: 'Diego A.', city: 'Porto Alegre', when: 'há 3 minutos' },
  { name: 'Renato S.', city: 'Recife', when: 'há 4 minutos' },
  { name: 'Bruno M.', city: 'Curitiba', when: 'há 5 minutos' },
  { name: 'Patrick V.', city: 'Manaus', when: 'há 6 minutos' },
];

const BENEFITS = [
  {
    Icon: Wand2,
    title: 'Tips Prontas',
    sub: 'Bilhete já montado pela IA todo dia. Do conservador ao agressivo.',
  },
  {
    Icon: Sparkles,
    title: 'TIPS AI',
    sub: 'Pede o jogo, a IA monta sua entrada com análise por trás.',
  },
  {
    Icon: Layers,
    title: '+50 sites cruzados',
    sub: 'Estatística em tempo real, antes do jogo começar.',
  },
  {
    Icon: ShieldCheck,
    title: 'Cancela quando quiser',
    sub: 'Sem fidelidade, sem multa. Cancela direto pelo painel.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Lucas R.',
    city: 'Salvador',
    initials: 'LR',
    rating: 5,
    quote:
      'Acertei 4 das 5 entradas no primeiro fim de semana. Banca subindo devagar, sem queda brusca.',
  },
  {
    name: 'Marcos P.',
    city: 'São Paulo',
    initials: 'MP',
    rating: 5,
    quote: 'Parei de gastar 2h por dia olhando estatística. Abro o app, a entrada já tá lá.',
  },
  {
    name: 'Diego A.',
    city: 'Porto Alegre',
    initials: 'DA',
    rating: 5,
    quote: 'No Brasileirão é onde mais bati green. Banca de 200 fechou em 580 num mês só.',
  },
];

const FAQS = [
  {
    q: 'Essa promo (R$ 1 + R$ 27/mês) vale só nessa página?',
    a: 'Sim. Saindo daqui, você perde os 2 descontos: o 1º mês volta pra R$ 37 e a mensalidade fica R$ 37. Esse combo (R$ 1 + R$ 27/mês) só sai aqui, nessa última oportunidade.',
  },
  {
    q: 'Como funciona a cobrança depois?',
    a: 'A partir do 2º mês entra R$ 27,00 mensal travado, recorrente no cartão (R$ 10 OFF vitalício no preço normal). Cancela quando quiser direto pelo painel, sem multa.',
  },
  {
    q: 'E se não funcionar pra mim?',
    a: 'Você tem 30 dias de garantia. Se não gostar, devolvemos cada centavo e cancelamos a recorrência. Sem pergunta.',
  },
];

const TOTAL_SOLD_BASE = 35000;

const formatBRL = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function formatClock(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/* ──────────────────────────────────── page ───────────────────────────────── */

export default function OfertaCopaPage() {
  const [remaining, setRemaining] = useState(TIMER_SECONDS);
  const [slotsLeft, setSlotsLeft] = useState(INITIAL_SLOTS_LEFT);
  const [activityIdx, setActivityIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [viewers] = useState(() => 12 + Math.floor(Math.random() * 9)); // 12-20

  // contagem regressiva
  useEffect(() => {
    if (remaining <= 0) return;
    const t = setInterval(() => setRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [remaining]);

  // decrementa vagas a cada 18–32s pra simular pressão (sem ir a zero)
  useEffect(() => {
    const tick = () => {
      setSlotsLeft((s) => (s > 3 ? s - 1 : s));
    };
    const id = setInterval(tick, 18000 + Math.random() * 14000);
    return () => clearInterval(id);
  }, []);

  // ciclo da activity ticker
  useEffect(() => {
    const id = setInterval(() => setActivityIdx((i) => (i + 1) % RECENT_BUYERS.length), 3800);
    return () => clearInterval(id);
  }, []);

  // Funnel Analytics — boot + trackLoaded da página de back-redirect.
  useEffect(() => {
    void initFunnelAnalytics();
    void trackLoaded(OFERTA_STEP);
  }, []);

  const handleCheckoutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    void trackClicked(CTA_BEGIN_CHECKOUT);
    navigateToEnrichedCheckout(e, CHECKOUT_URL);
  };

  const slotsPct = useMemo(
    () => Math.round(((TOTAL_SLOTS - slotsLeft) / TOTAL_SLOTS) * 100),
    [slotsLeft],
  );

  return (
    <main className="bg-pfc-bg relative flex min-h-[100dvh] flex-col">
      {/* ── Sticky timer banner ── */}
      <header className="bg-pfc-danger-50 border-pfc-danger-500/40 sticky top-0 z-40 border-b">
        <div className="mx-auto flex w-full max-w-md items-center justify-center gap-2 px-4 py-2.5">
          <motion.span
            className="bg-pfc-danger-500 inline-block h-1.5 w-1.5 rounded-full"
            animate={{ opacity: [1, 0.3, 1], scale: [1, 0.85, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <Clock className="text-pfc-danger-500 h-3.5 w-3.5" strokeWidth={2.5} />
          <span className="text-pfc-danger-500 text-[11.5px] font-bold tracking-[0.14em] uppercase">
            Oferta expira em
          </span>
          <span className="text-pfc-danger-500 text-[14.5px] font-extrabold tabular-nums">
            {formatClock(remaining)}
          </span>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-4 py-5">
        {/* logo */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center gap-1"
        >
          <PremierLogoStack size={180} heightRatio={0.3} priority />
        </motion.div>

        {/* pill exclusivo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.06, type: 'spring', stiffness: 260, damping: 20 }}
          className="border-pfc-amber/40 bg-pfc-amber/10 text-pfc-amber mx-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-bold tracking-[0.14em] uppercase"
        >
          <motion.span
            animate={{ rotate: [0, 6, -6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Tag className="h-3 w-3" />
          </motion.span>
          Promo Copa exclusiva dessa página
        </motion.div>

        {/* HERO desconto com shimmer */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="bg-pfc-green-cta pfc-shadow-cta relative flex flex-col items-center gap-2 overflow-hidden rounded-[18px] p-5 text-white"
        >
          {/* shimmer */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-0"
            animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
            style={{
              background:
                'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%)',
              backgroundSize: '200% 100%',
            }}
          />
          {/* glow radial fixa */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'radial-gradient(at 50% 0%, rgba(255,255,255,0.20) 0px, transparent 60%)',
            }}
          />
          <div className="relative flex items-center gap-2">
            <motion.div
              animate={{ rotate: [-8, 8, -8], scale: [1, 1.08, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Flame className="text-pfc-amber h-7 w-7" fill="currentColor" strokeWidth={0} />
            </motion.div>
            <h1 className="text-[26px] leading-none font-extrabold tracking-tight">
              1º MÊS POR {formatBRL(FIRST_MONTH_PRICE)}
            </h1>
          </div>
          <p className="relative max-w-[320px] text-center text-[13.5px] leading-snug text-white/90">
            <Balancer>
              E mais {formatBRL(RECURRING_SAVING)} OFF em toda mensalidade. Esse combo só sai aqui,
              nessa página.
            </Balancer>
          </p>

          {/* badge -R$10 OFF na mensalidade */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 220, damping: 16 }}
            className="bg-pfc-amber text-pfc-ink relative mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold tracking-[0.1em] uppercase shadow-[0_4px_14px_rgba(224,161,6,0.4)]"
          >
            <Sparkles className="h-3 w-3" fill="currentColor" strokeWidth={0} />
            Bônus: −{formatBRL(RECURRING_SAVING)} em toda mensalidade
          </motion.div>

          {/* social proof inline: pessoas vendo */}
          <div className="relative mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold text-white/95">
            <Eye className="h-3 w-3" />
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >
              <CountUp end={viewers} duration={1.4} preserveValue /> pessoas
            </motion.span>
            vendo isso agora
          </div>
        </motion.section>

        {/* ── ACTIVITY TICKER (acabou de comprar) ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.18 }}
          className="border-pfc-green-cta/30 bg-pfc-positive-50 relative flex items-center gap-2.5 overflow-hidden rounded-[12px] border px-3 py-2.5"
        >
          <motion.span
            className="bg-pfc-green-cta inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow-[0_0_0_4px_rgba(22,163,74,0.18)]"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Radio className="h-3.5 w-3.5" />
          </motion.span>
          <AnimatePresence mode="wait">
            <motion.div
              key={activityIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="flex min-w-0 flex-1 flex-col leading-tight"
            >
              <span className="text-pfc-ink truncate text-[12.5px] font-semibold">
                {RECENT_BUYERS[activityIdx].name}, {RECENT_BUYERS[activityIdx].city}
              </span>
              <span className="text-pfc-ink-muted text-[10.5px]">
                pegou R$ 1 + R$ 10 OFF/mês · {RECENT_BUYERS[activityIdx].when}
              </span>
            </motion.div>
          </AnimatePresence>
          <span className="text-pfc-green-cta inline-flex shrink-0 items-center gap-1 text-[9px] font-bold tracking-[0.14em] uppercase">
            Live
          </span>
        </motion.div>

        {/* ── VAGAS RESTANTES (gamificação) ── */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex flex-col gap-2 rounded-[14px] border p-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-pfc-ink-muted inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase">
              <Users className="h-3 w-3" />
              Vagas com R$ 1 + R$ 10 OFF/mês
            </span>
            <span className="text-pfc-danger-500 text-[12.5px] font-extrabold tabular-nums">
              {slotsLeft} restantes
            </span>
          </div>
          <div className="bg-pfc-border/40 h-2 w-full overflow-hidden rounded-full">
            <motion.div
              className="bg-pfc-danger-500 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${slotsPct}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{ boxShadow: '0 0 10px rgba(192,57,43,0.45)' }}
            />
          </div>
          <span className="text-pfc-ink-muted text-[10.5px]">
            {TOTAL_SLOTS - slotsLeft} de {TOTAL_SLOTS} pessoas já garantiram nessa janela.
          </span>
        </motion.section>

        {/* ── card de preço com breakdown claro dos 2 descontos ── */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.26 }}
          className="border-pfc-green-cta/30 bg-pfc-surface pfc-shadow-soft flex flex-col gap-3 overflow-hidden rounded-[16px] border-2 p-4"
        >
          {/* header do plano */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <h2 className="text-pfc-ink text-[17px] leading-tight font-bold">PREMIER FC</h2>
              <span className="text-pfc-ink-muted inline-flex items-center gap-1 text-[10.5px] font-medium">
                Assinatura mensal
                <span className="bg-pfc-ink-muted/70 inline-block h-1 w-1 rounded-full" />
                Cancela quando quiser
              </span>
            </div>
            <span className="bg-pfc-amber/15 text-pfc-amber inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[9.5px] font-extrabold tracking-[0.12em] uppercase">
              <Sparkles className="h-2.5 w-2.5" fill="currentColor" strokeWidth={0} />2 descontos
            </span>
          </div>

          {/* breakdown — desconto 1: 1º mês */}
          <DiscountRow
            label="1º mês"
            originalPrice={formatBRL(FIRST_MONTH_ORIGINAL)}
            finalPrice={formatBRL(FIRST_MONTH_PRICE)}
            discountAmount={formatBRL(SAVING_FIRST_MONTH)}
            discountSuffix=""
            highlight
          />

          {/* breakdown — desconto 2: mensalidade vitalícia */}
          <DiscountRow
            label="Mensalidade (a partir do 2º mês)"
            originalPrice={formatBRL(RECURRING_ORIGINAL)}
            finalPrice={`${formatBRL(RECURRING_PRICE)}/mês`}
            discountAmount={formatBRL(RECURRING_SAVING)}
            discountSuffix="/mês vitalício"
          />

          {/* total economizado no 1º ano */}
          <div className="border-pfc-green-cta/30 bg-pfc-positive-50 flex items-center justify-between gap-2 rounded-[10px] border border-dashed px-3 py-2">
            <span className="text-pfc-ink-muted text-[10px] font-bold tracking-[0.12em] uppercase">
              Você economiza no 1º ano
            </span>
            <span className="text-pfc-green-cta text-[15px] font-extrabold tabular-nums">
              {formatBRL(SAVING_FIRST_MONTH + RECURRING_SAVING * 11)}
            </span>
          </div>
        </motion.section>

        {/* ── CTA primário com shimmer ── */}
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          whileTap={{ scale: 0.98 }}
          href={CHECKOUT_URL}
          id="begin_checkout"
          onClick={handleCheckoutClick}
          className="bg-pfc-green-cta pfc-shadow-cta pfc-cta-glow pfc-cta-checkout group relative inline-flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[14.5px] font-extrabold tracking-[0.06em] text-white uppercase"
        >
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
            style={{
              background:
                'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.32) 50%, transparent 65%)',
              backgroundSize: '200% 100%',
            }}
          />
          <Sparkles className="relative h-4 w-4" />
          <span className="relative">Garantir 1º mês por R$ 1</span>
          <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.a>

        {/* payment methods */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.36 }}
          className="border-pfc-border bg-pfc-surface flex flex-col items-center gap-2 rounded-[14px] border p-3"
        >
          <span className="text-pfc-ink-muted inline-flex items-center gap-1.5 text-[9.5px] font-bold tracking-[0.18em] uppercase">
            <CreditCard className="h-3 w-3" />
            Pagamento somente no cartão
          </span>
          <div className="grid w-full max-w-[260px] grid-cols-3 items-center gap-x-3">
            {PAYMENT_METHODS.map((m) => (
              <PaymentLogo key={m} method={m} height={20} />
            ))}
          </div>
        </motion.div>

        {/* ── BENEFÍCIOS ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.42 }}
          className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex flex-col gap-3 rounded-[18px] border p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-pfc-ink-muted inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase">
              <Check className="text-pfc-green-cta h-3 w-3" strokeWidth={3} />O que você leva já no
              1º mês por {formatBRL(FIRST_MONTH_PRICE)}
            </span>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {BENEFITS.map((b, i) => (
              <motion.li
                key={b.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="border-pfc-border bg-pfc-surface-alt/40 flex flex-col gap-1.5 rounded-[12px] border p-3"
              >
                <span className="bg-pfc-positive-50 text-pfc-green-cta inline-flex h-8 w-8 items-center justify-center rounded-[10px]">
                  <b.Icon className="h-4 w-4" />
                </span>
                <span className="text-pfc-ink text-[12.5px] leading-tight font-bold">
                  {b.title}
                </span>
                <span className="text-pfc-ink-muted text-[10.5px] leading-snug">{b.sub}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* ── DEPOIMENTOS ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.5 }}
          className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex flex-col gap-3 rounded-[18px] border p-4"
        >
          <header className="flex items-center justify-between gap-2">
            <span className="text-pfc-ink-muted inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase">
              <Star className="text-pfc-amber h-3 w-3" fill="currentColor" strokeWidth={0} />
              Quem já tá usando
            </span>
            <div className="flex items-center gap-1">
              <Stars rating={4.9} size={10} />
              <span className="text-pfc-ink text-[10.5px] font-bold">4.9</span>
            </div>
          </header>
          <ul className="flex flex-col gap-2.5">
            {TESTIMONIALS.map((t, i) => (
              <motion.li
                key={t.name}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.58 + i * 0.08 }}
                className="border-pfc-border bg-pfc-surface-alt/40 flex items-start gap-2.5 rounded-[12px] border p-3"
              >
                <span className="bg-pfc-positive-50 text-pfc-green-cta inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold tracking-wider uppercase">
                  {t.initials}
                </span>
                <div className="flex flex-1 flex-col gap-0.5">
                  <Stars rating={t.rating} size={10} />
                  <p className="text-pfc-ink-body text-[11.5px] leading-snug italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <span className="text-pfc-ink text-[10.5px] font-semibold">
                    {t.name}
                    <span className="text-pfc-ink-muted font-medium">, {t.city}</span>
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
          <p className="text-pfc-ink-placeholder text-center text-[9.5px]">
            Nomes e cidades alterados pra proteger a privacidade dos usuários.
          </p>
        </motion.section>

        {/* ── FAQ rápida ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.6 }}
          className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex flex-col gap-2 rounded-[18px] border p-4"
        >
          <span className="text-pfc-ink-muted inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase">
            <Zap className="text-pfc-amber h-3 w-3" fill="currentColor" strokeWidth={0} />
            Tira-dúvidas rápidas
          </span>
          <ul className="flex flex-col gap-1.5">
            {FAQS.map((item, i) => {
              const open = openFaq === i;
              return (
                <li
                  key={item.q}
                  className="border-pfc-border bg-pfc-surface-alt/30 overflow-hidden rounded-[12px] border"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="text-pfc-ink hover:bg-pfc-surface-alt/60 flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors"
                    aria-expanded={open}
                  >
                    <span className="text-[12.5px] leading-snug font-semibold">{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'text-pfc-ink-muted h-3.5 w-3.5 shrink-0 transition-transform',
                        open && 'rotate-180',
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="border-pfc-border border-t"
                      >
                        <p className="text-pfc-ink-body px-3 py-2.5 text-[11.5px] leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </motion.section>

        {/* ── Risk reversal + garantia ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.68 }}
          className="flex flex-col gap-3 text-center"
        >
          <span className="text-pfc-danger-500 inline-flex items-center justify-center gap-1.5 text-[11px] font-extrabold tracking-[0.16em] uppercase">
            <AlertTriangle className="h-3.5 w-3.5" />
            Atenção
          </span>

          <p className="text-pfc-ink mx-auto max-w-[360px] text-[14.5px] leading-snug font-semibold">
            <Balancer>
              Se você não gostar do PREMIER nos primeiros 30 dias, devolvemos cada centavo e
              cancelamos a recorrência.
            </Balancer>
          </p>
          <p className="text-pfc-ink-body mx-auto max-w-[360px] text-[12.5px] leading-snug">
            Sem pergunta, sem letra miúda. O risco é todo nosso, não seu.
          </p>

          {/* selo */}
          <div className="border-pfc-amber/40 from-pfc-amber/15 mx-auto flex w-fit flex-col items-center gap-1.5 rounded-[18px] border-2 bg-gradient-to-b to-transparent px-6 py-4">
            <span className="text-pfc-amber inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Garantia total
            </span>
            <motion.div
              className="bg-pfc-amber/15 border-pfc-amber relative flex h-20 w-20 items-center justify-center rounded-full border-2"
              animate={{ rotate: [0, 4, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="text-pfc-amber text-[28px] leading-none font-extrabold">30</span>
              <span className="bg-pfc-amber absolute -bottom-1.5 rounded-full px-2 py-0.5 text-[8.5px] font-extrabold tracking-[0.16em] text-white uppercase">
                Dias
              </span>
            </motion.div>
            <span className="text-pfc-ink-muted text-[10.5px] font-semibold">
              Reembolso 100% se não gostar
            </span>
          </div>
        </motion.section>

        {/* contagem agregada de compradores */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.74 }}
          className="border-pfc-border bg-pfc-surface flex items-center justify-center gap-3 rounded-[14px] border p-3"
        >
          <Users className="text-pfc-green-cta h-4 w-4" />
          <span className="text-pfc-ink text-[12.5px] font-semibold">
            <CountUp end={TOTAL_SOLD_BASE} duration={2} separator="." preserveValue /> apostadores
            já estão usando o PREMIER
          </span>
        </motion.div>

        {/* CTA secundário */}
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.78 }}
          whileTap={{ scale: 0.98 }}
          href={CHECKOUT_URL}
          id="begin_checkout"
          onClick={handleCheckoutClick}
          className="bg-pfc-green-cta pfc-shadow-cta pfc-cta-checkout group mt-2 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-[14.5px] font-extrabold tracking-[0.06em] text-white uppercase"
        >
          Quero meu 1º mês por R$ 1
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.a>

        {/* trust signals */}
        <div className="text-pfc-ink-muted mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px]">
          <span className="inline-flex items-center gap-1">
            <Check className="text-pfc-green-cta h-3 w-3" strokeWidth={3} />
            Cancela quando quiser
          </span>
          <span className="inline-flex items-center gap-1">
            <Check className="text-pfc-green-cta h-3 w-3" strokeWidth={3} />
            Sem multa
          </span>
          <span className="inline-flex items-center gap-1">
            <Check className="text-pfc-green-cta h-3 w-3" strokeWidth={3} />
            Acesso imediato
          </span>
        </div>

        <p className="text-pfc-ink-placeholder mx-auto mt-1 max-w-[340px] text-center text-[9.5px] leading-snug">
          Cobrança recorrente no cartão de crédito. R$ 1,00 no 1º mês, depois R$ 27,00 mensais (R$
          10 OFF vitalício no preço normal de R$ 37) até você cancelar pelo painel.
        </p>

        <footer className="text-pfc-ink-placeholder mt-3 text-center text-[10px] lowercase">
          premier fc · todos os direitos reservados
        </footer>
      </div>
    </main>
  );
}

/* ────────────────────────────────── helpers ───────────────────────────────── */

function DiscountRow({
  label,
  originalPrice,
  finalPrice,
  discountAmount,
  discountSuffix,
  highlight = false,
}: {
  label: string;
  originalPrice: string;
  finalPrice: string;
  discountAmount: string;
  discountSuffix: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 rounded-[12px] border p-3',
        highlight
          ? 'border-pfc-green-cta/40 bg-pfc-positive-50/60'
          : 'border-pfc-border bg-pfc-surface-alt/40',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-pfc-ink-muted text-[10px] font-bold tracking-[0.14em] uppercase">
          {label}
        </span>
        <span className="bg-pfc-green-cta inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-[0.06em] text-white uppercase tabular-nums">
          Desconto de {discountAmount}
          {discountSuffix}
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-pfc-ink-placeholder text-[13px] font-semibold tabular-nums line-through">
          {originalPrice}
        </span>
        <span className="text-pfc-ink-muted text-[11px]">→</span>
        <span className="text-pfc-green-cta text-[20px] leading-none font-extrabold tabular-nums">
          {finalPrice}
        </span>
      </div>
    </div>
  );
}

function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="text-pfc-amber"
          width={size}
          height={size}
          fill={i < Math.round(rating) ? 'currentColor' : 'transparent'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

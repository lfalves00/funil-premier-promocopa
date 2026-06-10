'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Unlock,
  Zap,
} from 'lucide-react';
import { StepShell } from '@/components/funnel/step-shell';
import { ContinueButton } from '@/components/funnel/continue-button';
import { PaymentLogo } from '@/components/funnel/payment-logo';
import { TrustBar } from '@/components/funnel/trust-bar';
import { MediaCarousel } from '@/components/funnel/media-carousel';
import { PremierLogoStack } from '@/components/funnel/premier-logo-stack';
import { StoreBadge } from '@/components/funnel/store-badge';
import { BackRedirectGuard } from '@/components/funnel/back-redirect-guard';
import Image from 'next/image';
import { useFunnelStore } from '@/store/funnel-store';
import { derivePersona } from '@/lib/score';
import { MAIN_PROBLEM_OPTIONS } from '@/data/questions';
import { track } from '@/lib/analytics';
import { trackClicked, navigateToEnrichedCheckout } from '@/lib/faTracker';

const CTA_BEGIN_CHECKOUT_FUNNEL = {
  id: 'cta-begin-checkout-funnel-copa',
  nome: 'CTA begin_checkout (funil final · copa)',
  tipo: 'cta',
};
import { cn } from '@/lib/utils';

const FIRST_MONTH_PRICE = 1;
const FIRST_MONTH_ORIGINAL = 37;
const RECURRING_PRICE = 37;
const FIRST_MONTH_SAVING = FIRST_MONTH_ORIGINAL - FIRST_MONTH_PRICE;
const DAILY_VALUE = RECURRING_PRICE / 30; // ~R$ 1,23/dia
const COUPON_DISCOUNT = 97;
const COUPON_CODE = 'PREMIER_COPA26';
const TIMER_TOTAL_SECONDS = 4 * 24 * 60 * 60;

const NEG_STATS = [
  { label: 'Status da banca', value: 'Caindo', barPct: 22 },
  { label: 'Decisão', value: 'No chute', barPct: 15 },
  { label: 'Confiança', value: 'Baixa', barPct: 20 },
];

const POS_STATS = [
  { label: 'Status da banca', value: 'Crescendo', barPct: 90 },
  { label: 'Decisão', value: 'Com dado', barPct: 96 },
  { label: 'Confiança', value: 'Alta', barPct: 88 },
];

function formatCountdown(s: number) {
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  return { days, hours, minutes, seconds };
}

function formatCompact(s: number) {
  const { days, hours, minutes, seconds } = formatCountdown(s);
  if (days > 0) {
    return `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m`;
  }
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const formatBRL = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const INCLUDED = [
  {
    label: 'Funcionalidade: Tips Prontas',
    sub: 'Seleção diária de bilhetes montados pela IA, do conservador ao agressivo. Você escolhe o nível de risco do dia e copia.',
  },
  {
    label: 'Funcionalidade: TIPS AI',
    sub: 'Você pede o jogo e o tipo de retorno, a IA cruza estatística e escalação e devolve a entrada pronta com o motivo da escolha.',
  },
  {
    label: 'Cruzamento com 50+ sites esportivos',
    sub: 'Em tempo real, antes e durante o jogo',
  },
  {
    label: 'Acesso às principais ligas e campeonatos',
    sub: 'Brasileirão, Premier League, La Liga, Champions, Libertadores e mais',
  },
  {
    label: 'Comunidade fechada de apostadores',
    sub: 'Tira-dúvida e leitura de jogo dos veteranos',
  },
  {
    label: 'Cancela quando quiser',
    sub: 'Sem fidelidade, sem multa. Cancela direto pelo painel.',
  },
];

const TESTIMONIALS_INITIAL = [
  {
    name: 'Bruno M.',
    location: 'Recife',
    initials: 'BM',
    photo: '/brand/leads/lead-1.webp',
    rating: 5,
    quote:
      '140 pra testar, sem fé nenhuma. Em 9 dias fechou em 2.200. Tem dias que tem alguns reds, mas no fim do mês fecha positiva.',
  },
  {
    name: 'Lucas R.',
    location: 'Salvador',
    initials: 'LR',
    photo: '/brand/leads/lead-2.webp',
    rating: 5,
    quote:
      'Acertei 4 das 5 entradas no primeiro fim de semana. Banca tá subindo devagar, mas sem queda brusca.',
  },
  {
    name: 'Marcos P.',
    location: 'São Paulo',
    initials: 'MP',
    photo: '/brand/leads/lead-3.webp',
    rating: 5,
    quote:
      'Parei de gastar 2h por dia olhando estatística. Abro o app, a entrada já tá lá. No fim do mês, conta fecha.',
  },
];

const TESTIMONIALS_MORE = [
  {
    name: 'Renato S.',
    location: 'Belo Horizonte',
    initials: 'RS',
    photo: '/brand/leads/lead-4.webp',
    rating: 5,
    quote:
      'Já tinha tentado tip de Telegram e gastei muito. PREMIER cobre o que eu costumava perder. Pagou o cartão do mês.',
  },
  {
    name: 'Diego A.',
    location: 'Porto Alegre',
    initials: 'DA',
    photo: '/brand/leads/lead-5.webp',
    rating: 5,
    quote:
      'No Brasileirão é onde mais bati green. Banca de 200 fechou em 580 num mês. Sem precisar acertar tudo, só seguir o método.',
  },
  {
    name: 'João V.',
    location: 'Manaus',
    initials: 'JV',
    photo: '/brand/leads/lead-6.webp',
    rating: 5,
    quote:
      'Acordo, abro o app e a tip do dia já tá lá. Pago só de manhã quando vejo que vale. Não preciso entender o jogo.',
  },
  {
    name: 'Patrick V.',
    location: 'Curitiba',
    initials: 'PV',
    photo: '/brand/leads/lead-7.webp',
    rating: 4,
    quote:
      'Cético no começo, achei que era papo. Hoje uso todo dia. Não é green sempre, mas no acumulado fica tranquilo.',
  },
];

const TESTIMONIALS = [...TESTIMONIALS_INITIAL, ...TESTIMONIALS_MORE];

const FAQ_BASE = [
  {
    q: 'Eu não entendo de futebol. Funciona pra mim?',
    a: 'Funciona. A IA filtra a tip e monta o bilhete. Você só executa, sem precisar entender de tabela, mando ou estatística.',
  },
  {
    q: 'Quanto vou pagar depois do 1º mês?',
    a: 'R$ 37/mês — dá menos de R$ 1,25 por dia. E só começa depois que você usou 30 dias completos por R$ 1. Cancela em 1 clique pelo painel: sem ligação, sem multa, sem fidelidade.',
  },
  {
    q: 'Em qual casa de aposta o PREMIER funciona?',
    a: 'O PREMIER monta o bilhete dentro do app, na nossa casa parceira. Você só confirma o valor.',
  },
  {
    q: 'E se não funcionar pra mim?',
    a: 'Você tem 30 dias de garantia. Se não gostar, devolvemos cada centavo. Sem perguntas.',
  },
];

const FAQ_BY_PERSONA: Record<string, { q: string; a: string }> = {
  multipla: {
    q: 'Eu jogo múltipla. PREMIER serve mesmo assim?',
    a: 'Serve, e principalmente. O sistema checa perna por perna antes do bilhete fechar.',
  },
  'no-vermelho': {
    q: 'Já perdi muita banca. Dá pra recuperar?',
    a: 'Dá. Mas seguindo o método. O PREMIER tira você da decisão emocional, que é onde mais se perde.',
  },
  iniciante: {
    q: 'Tô começando agora. Não é cedo?',
    a: 'É exatamente a hora certa. Quem começa com método não passa pela curva dos 70% que desistem em 12 meses.',
  },
  'ao-vivo': {
    q: 'Aposto ao vivo. PREMIER funciona durante o jogo?',
    a: 'Funciona. As tips ao vivo atualizam em tempo real, dentro do app.',
  },
};

const PROBLEM_TAGLINE: Record<string, string> = {
  time: 'a tip pronta sem perder tempo',
  sources: 'fonte de dado confiável',
  stats: 'a estatística mastigada',
  losing: 'parar de perder banca',
};

export function OfferCopaStep() {
  const answers = useFunnelStore((s) => s.answers);
  const revealed = useFunnelStore((s) => s.scratchRevealed);
  const complete = useFunnelStore((s) => s.complete);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [expandedTestimonials, setExpandedTestimonials] = useState(false);
  const [remaining, setRemaining] = useState(TIMER_TOTAL_SECONDS);

  useEffect(() => {
    if (remaining <= 0) return;
    const t = setInterval(() => setRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [remaining]);

  const persona = derivePersona(answers);
  const problemId = answers['q-main-problem'] as string | undefined;
  const problemTag = (problemId && PROBLEM_TAGLINE[problemId]) || 'sair do achismo';
  const problemLabel = problemId
    ? MAIN_PROBLEM_OPTIONS.find((o) => o.id === problemId)?.label
    : undefined;

  const faqExtra = FAQ_BY_PERSONA[persona.id];
  const faqs = faqExtra ? [faqExtra, ...FAQ_BASE] : FAQ_BASE;

  // URL do checkout — exposta no href dos CTAs pra que o GTM
  // identifique o clique nativamente como `gtm.linkClick`.
  // Provedor: Payt (link do produto recorrente Promo Copa: R$1 1º mês + R$37/mês).
  const CHECKOUT_URL = 'https://checkout.payt.com.br/ae65e7e943ad3e43a6b6b370597f49f8';

  const handleCheckout = () => {
    track('quiz_checkout_clicked', {
      discount_applied: revealed,
      persona: persona.id,
      problem: problemId,
      variant: 'promo-copa',
    });
    void trackClicked(CTA_BEGIN_CHECKOUT_FUNNEL);
    complete();
  };

  return (
    <>
      {/* Back-redirect: se o usuário apertar voltar nesta tela, vai pra
          página de oferta de recuperação preservando os utms. */}
      <BackRedirectGuard url="/promo-copa/oferta" />
      <StickyOfferHeader remaining={remaining} onCta={handleCheckout} />
      <StepShell stepKey="offer">
        {/* ── 1. Header personalizado (estilo Liven "Your X Plan is ready") ── */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-3 pt-2 text-center"
        >
          {revealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="bg-pfc-green-cta inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.08em] text-white uppercase shadow-[0_4px_12px_rgba(22,163,74,0.32)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Promo Copa 2026 · {COUPON_DISCOUNT}% OFF
            </motion.div>
          )}
          <h1 className="text-pfc-ink text-[28px] leading-[1.08] font-semibold tracking-tight">
            <Balancer>
              Libere seu acesso ao <span className="text-pfc-green-cta">PREMIER</span>.
            </Balancer>
          </h1>
          <p className="text-pfc-ink-body text-[13px] leading-snug font-medium">
            Promo Copa: 1º mês por R$ 1.
          </p>
        </motion.section>

        {/* ── 2. Antes / Depois (Hoje × Com PREMIER) ── */}
        <ComparisonCards />

        {/* ── 3. Reinjeção do quiz ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="grid grid-cols-2 gap-2.5"
        >
          <ProfileCard label="Perfil" value={persona.label.replace('Apostador ', '')} icon="🎯" />
          <ProfileCard label="Você quer" value={problemTag} icon="💡" />
        </motion.div>

        {/* ── 4. Cupom aplicado (se raspou) ── */}
        {revealed && <CouponCard />}

        {/* ── 5. Oferta principal (bundle recorrente Promo Copa) ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14 }}
        >
          <SubscriptionOfferBlock
            firstMonthPrice={FIRST_MONTH_PRICE}
            firstMonthOriginal={FIRST_MONTH_ORIGINAL}
            firstMonthSaving={FIRST_MONTH_SAVING}
            recurringPrice={RECURRING_PRICE}
            dailyValue={DAILY_VALUE}
            remaining={remaining}
            ctaLabel="QUERO LIBERAR POR R$ 1"
            onCta={handleCheckout}
            ctaHref={CHECKOUT_URL}
            ctaId="begin_checkout"
            ctaClassName="pfc-cta-checkout"
          />
        </motion.div>

        {/* ── 4. O que tá incluso ── */}
        <Section
          eyebrow="O que tá incluso"
          icon={<Sparkles className="text-pfc-green-cta h-4 w-4" />}
        >
          <ul className="flex flex-col gap-3">
            {INCLUDED.map((item) => (
              <li key={item.label} className="flex items-start gap-3">
                <span className="bg-pfc-green-cta mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white">
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-pfc-ink text-[14px] leading-tight font-semibold">
                    {item.label}
                  </span>
                  <span className="text-pfc-ink-muted text-[12px] leading-tight">{item.sub}</span>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* ── 5. Garantia 30 dias (estilo Liven shield card) ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="border-pfc-green-cta/30 bg-pfc-positive-50 flex items-start gap-3 rounded-[18px] border p-5"
        >
          <span className="bg-pfc-green-cta flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-white">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="text-pfc-ink text-[16px] leading-tight font-semibold">
              Garantia de 30 dias
            </h3>
            <p className="text-pfc-ink-body text-[13px] leading-snug">
              Se você não gostar do PREMIER nos primeiros 30 dias, devolvemos cada centavo. Sem
              pergunta, sem letra miúda.
            </p>
          </div>
        </motion.section>

        {/* ── 6. Credibility / award + stores ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.26 }}
          className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex flex-col gap-3.5 rounded-[16px] border p-4"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <span
                aria-hidden
                className="from-pfc-amber/25 via-pfc-green-cta/15 to-pfc-green-neon/20 absolute inset-0 rounded-2xl bg-gradient-to-br"
              />
              <span className="bg-pfc-positive-50 border-pfc-green-cta/30 relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border">
                <Image
                  src="/brand/black-favicon.png"
                  alt=""
                  width={72}
                  height={72}
                  className="h-full w-full scale-[1.9] object-contain drop-shadow-sm"
                />
              </span>
              <Sparkles
                className="text-pfc-amber absolute -top-0.5 -right-0.5 h-4 w-4 drop-shadow-sm"
                fill="currentColor"
                strokeWidth={0}
              />
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="text-pfc-ink-muted text-[10px] font-semibold tracking-wider uppercase">
                Comunidade PREMIER
              </span>
              <p className="text-pfc-ink text-[14px] leading-tight font-semibold">
                +12.000 apostadores ativos em 2025.
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                <Stars rating={4.9} />
                <span className="text-pfc-ink-muted text-[11px] font-medium">4.9 / 5</span>
              </div>
            </div>
          </div>

          <div className="border-pfc-border flex items-center justify-center gap-2 border-t pt-3">
            <StoreBadge store="app-store" size="md" compact />
            <StoreBadge store="play-store" size="md" compact />
          </div>
        </motion.section>

        {/* ── 7. Embaixador oficial · Sável ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex flex-col gap-3.5 rounded-[16px] border p-4"
        >
          <div className="flex items-start gap-3">
            <span className="relative block h-14 w-14 shrink-0">
              <span
                aria-hidden
                className="from-pfc-amber/25 via-pfc-green-cta/15 to-pfc-green-neon/20 absolute -inset-1 rounded-full bg-gradient-to-br"
              />
              <span className="ring-pfc-green-cta/40 relative block h-full w-full overflow-hidden rounded-full ring-2">
                <Image
                  src="/brand/savel.jpg"
                  alt="Sável"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <span className="ring-pfc-surface absolute right-[-2px] bottom-[-2px] z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#0095F6] ring-2">
                <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} />
              </span>
            </span>

            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="flex items-start justify-between gap-2">
                <span className="text-pfc-green-cta text-[10px] font-bold tracking-[0.14em] uppercase">
                  Embaixador oficial
                </span>
                <span className="border-pfc-border bg-pfc-surface-alt/60 inline-flex shrink-0 items-center gap-1 rounded-full border px-1.5 py-[2px]">
                  <AtleticoCrest className="h-3 w-3" />
                  <span className="text-pfc-ink text-[9px] font-bold tracking-[0.1em] uppercase">
                    Atlético-MG
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-1.5">
                <p className="text-pfc-ink text-[15px] leading-tight font-bold">Fellipe Sável</p>
                <span className="text-pfc-ink-muted text-[11.5px] font-medium">@savelfc</span>
              </div>
              <p className="text-pfc-ink-body text-[11.5px] leading-snug">
                Maior criador de conteúdo do Atlético Mineiro. Usa o PREMIER no dia a dia e
                recomenda pra audiência dele.
              </p>
            </div>
          </div>

          <div className="border-pfc-border grid grid-cols-3 gap-2 border-t pt-3">
            <AmbassadorStat
              icon={<InstagramIcon className="h-3.5 w-3.5" />}
              value="176 mil"
              label="Instagram"
              highlight
            />
            <AmbassadorStat
              icon={<TikTokIcon className="h-3.5 w-3.5" />}
              value="412 mil"
              label="TikTok"
              highlight
            />
            <AmbassadorStat
              icon={<YouTubeIcon className="h-3.5 w-3.5" />}
              value="48 mil"
              label="YouTube"
              highlight
            />
          </div>
        </motion.section>

        {/* ── 8. Testimonials (estilo Liven "What users say") ── */}
        <Section
          eyebrow="O que os usuários dizem"
          icon={<Star className="text-pfc-amber h-4 w-4" fill="currentColor" strokeWidth={0} />}
        >
          <ul className="flex flex-col gap-3">
            {(expandedTestimonials ? TESTIMONIALS : TESTIMONIALS_INITIAL).map((t, i) => (
              <motion.li
                key={t.name}
                initial={i < 3 ? { opacity: 0, y: 6 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i < 3 ? 0.32 + i * 0.06 : 0.05 * (i - 3), duration: 0.35 }}
                className="flex items-stretch gap-3"
              >
                <div className="border-pfc-border bg-pfc-info pfc-shadow-soft relative aspect-[3/4] w-[88px] shrink-0 overflow-hidden rounded-[14px] border">
                  <Image src={t.photo} alt={t.name} fill sizes="88px" className="object-cover" />
                  <span className="border-pfc-border bg-pfc-positive-50 text-pfc-green-cta absolute right-1.5 bottom-1.5 flex h-6 w-6 items-center justify-center rounded-full border text-[9px] font-bold tracking-wider uppercase">
                    {t.initials}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 py-1">
                  <p className="text-pfc-ink-body text-[12.5px] leading-snug">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex flex-col gap-1">
                    <Stars rating={t.rating} size={11} />
                    <span className="text-pfc-ink text-[12px] font-semibold">
                      {t.name}
                      <span className="text-pfc-ink-muted font-medium">, {t.location}</span>
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>

          {!expandedTestimonials && (
            <button
              type="button"
              onClick={() => setExpandedTestimonials(true)}
              className="border-pfc-border bg-pfc-surface hover:border-pfc-green-accent/60 text-pfc-ink-body hover:text-pfc-green-cta group mx-auto mt-2 inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12px] font-semibold transition-all"
            >
              Ver mais depoimentos
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </button>
          )}

          <p className="text-pfc-ink-placeholder mt-2 text-center text-[10px]">
            Imagens, iniciais e cidades dos usuários foram alteradas pra proteger a privacidade.
          </p>
        </Section>

        {/* ── 9. As featured in / MediaCarousel ── */}
        <Section
          eyebrow="O PREMIER App na mídia"
          icon={<Sparkles className="text-pfc-green-cta h-4 w-4" />}
          noPadding
        >
          <MediaCarousel title="" outlets="media-only" logoHeight={44} />
        </Section>

        {/* ── 10. FAQ ── */}
        <Section
          eyebrow="Principais dúvidas"
          icon={<ChevronRight className="text-pfc-green-cta h-4 w-4" />}
        >
          <ul className="flex flex-col gap-1">
            {faqs.map((item, i) => {
              const open = openFaq === i;
              return (
                <li
                  key={item.q}
                  className="border-pfc-border bg-pfc-surface overflow-hidden rounded-[12px] border"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="text-pfc-ink hover:bg-pfc-surface-alt flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors"
                    aria-expanded={open}
                  >
                    <span className="text-[13.5px] leading-snug font-semibold">{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'text-pfc-ink-muted h-4 w-4 shrink-0 transition-transform',
                        open && 'rotate-180',
                      )}
                    />
                  </button>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.25 }}
                      className="border-pfc-border border-t"
                    >
                      <p className="text-pfc-ink-body px-3.5 py-3 text-[12.5px] leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>

        {/* ── 11. CTA final + ticker ao vivo ── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.46 }}
          className="flex flex-col items-center gap-3"
        >
          <a
            href={CHECKOUT_URL}
            id="begin_checkout"
            onClick={(e) => {
              handleCheckout();
              navigateToEnrichedCheckout(e, CHECKOUT_URL);
            }}
            className="bg-pfc-green-cta pfc-shadow-cta pfc-cta-glow pfc-cta-checkout group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white transition-all active:scale-[0.98]"
          >
            {revealed ? 'PEGAR MEU DESCONTO E LIBERAR' : 'QUERO O PREMIER POR R$ 1'}
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.section>

        {/* ── 12. Trust + footer disclaimer ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="border-pfc-border mt-2 flex flex-col items-center gap-3 border-t pt-5"
        >
          <TrustBar />
          <p className="text-pfc-ink-placeholder text-center text-[10px] leading-relaxed">
            Cobrança recorrente no cartão de crédito. R$ 1,00 no primeiro mês, depois R$ 37,00
            mensais. Cancela quando quiser pelo painel. A aposta é executada dentro do app, na casa
            parceira. Conteúdo destinado a maiores de 18 anos. Aposte com responsabilidade.{' '}
            {problemLabel && `Plano sugerido pra resolver: ${problemLabel.toLowerCase()}.`}
          </p>
          <p className="text-pfc-ink-placeholder text-center text-[10px] leading-tight lowercase">
            premier fc - todos os direitos reservados
          </p>
        </motion.div>
      </StepShell>
    </>
  );
}

/* ────────────────────────────────────────────────────────────── helpers */

function StickyOfferHeader({ remaining }: { remaining: number; onCta: () => void }) {
  return (
    <header className="bg-pfc-surface border-pfc-border sticky top-0 z-40 w-full border-b">
      <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 py-2.5">
        <PremierLogoStack size={170} heightRatio={0.3} priority />
        <div className="flex flex-col items-end leading-tight">
          <span className="text-pfc-ink-muted text-[9px] font-semibold tracking-[0.14em] uppercase">
            Oferta termina em
          </span>
          <span className="text-pfc-green-cta text-[18px] leading-none font-extrabold tabular-nums">
            {formatCompact(remaining)}
          </span>
        </div>
      </div>
    </header>
  );
}

function ComparisonCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.04 }}
      className="grid grid-cols-2 gap-2.5"
    >
      <ComparisonCard tone="negative" />
      <ComparisonCard tone="positive" />
    </motion.div>
  );
}

function ComparisonCard({ tone }: { tone: 'negative' | 'positive' }) {
  const isNeg = tone === 'negative';
  const stats = isNeg ? NEG_STATS : POS_STATS;
  const label = isNeg ? 'Hoje' : 'Com PREMIER';
  const photo = isNeg ? '/brand/offer/antes.webp' : '/brand/offer/depois.webp';
  return (
    <div className="border-pfc-border bg-pfc-surface pfc-shadow-soft overflow-hidden rounded-[16px] border">
      <div
        className={cn(
          'relative flex aspect-[3/4] w-full items-end justify-center overflow-hidden p-3',
          isNeg ? 'bg-pfc-danger-50' : 'bg-pfc-positive-50',
        )}
      >
        <Image src={photo} alt={label} fill sizes="200px" className="object-cover" />
        <span
          className={cn(
            'relative rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.1em] text-white uppercase',
            isNeg ? 'bg-pfc-danger-500/90' : 'bg-pfc-green-cta/95',
          )}
        >
          {label}
        </span>
      </div>
      <div className="flex flex-col gap-2 p-3">
        {stats.map((s) => (
          <StatBar key={s.label} {...s} tone={tone} />
        ))}
      </div>
    </div>
  );
}

function StatBar({
  label,
  value,
  barPct,
  tone,
}: {
  label: string;
  value: string;
  barPct: number;
  tone: 'negative' | 'positive';
}) {
  const isNeg = tone === 'negative';
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-1 text-[10px]">
        <span className="text-pfc-ink-muted truncate font-medium">{label}</span>
        <span
          className={cn('shrink-0 font-bold', isNeg ? 'text-pfc-danger-500' : 'text-pfc-green-cta')}
        >
          {value}
        </span>
      </div>
      <div className="bg-pfc-border/40 h-1.5 w-full overflow-hidden rounded-full">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${barPct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className={cn('h-full rounded-full', isNeg ? 'bg-pfc-danger-500' : 'bg-pfc-green-cta')}
        />
      </div>
    </div>
  );
}

function CouponCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="border-pfc-green-cta/30 bg-pfc-positive-50 flex flex-col gap-3 rounded-[18px] border p-4"
    >
      <span className="text-pfc-green-cta inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] uppercase">
        <Ticket className="h-3.5 w-3.5" />
        Cupom da Copa aplicado
      </span>

      <div className="border-pfc-green-cta/40 flex items-center gap-2.5 rounded-[12px] border-2 border-dashed bg-white p-2.5">
        <span className="bg-pfc-green-cta flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
        </span>
        <code className="text-pfc-ink flex-1 truncate font-mono text-[13.5px] font-bold tracking-[0.12em]">
          {COUPON_CODE}
        </code>
        <span className="bg-pfc-green-cta shrink-0 rounded-md px-2.5 py-1 text-[15px] font-extrabold text-white tabular-nums">
          −{COUPON_DISCOUNT}%
        </span>
      </div>

      <p className="text-pfc-ink-muted text-center text-[10.5px] leading-tight">
        Desconto aplicado automaticamente no preço da próxima oferta. Válido até o timer zerar.
      </p>
    </motion.div>
  );
}

function SubscriptionOfferBlock({
  firstMonthPrice,
  firstMonthOriginal,
  firstMonthSaving,
  recurringPrice,
  dailyValue,
  remaining,
  ctaLabel,
  onCta,
  ctaHref,
  ctaId,
  ctaClassName,
}: {
  firstMonthPrice: number;
  firstMonthOriginal: number;
  firstMonthSaving: number;
  recurringPrice: number;
  dailyValue: number;
  remaining: number;
  ctaLabel: string;
  onCta: () => void;
  ctaHref: string;
  ctaId: string;
  ctaClassName?: string;
}) {
  return (
    <section className="pfc-shadow-card bg-pfc-surface border-pfc-green-cta/30 relative w-full overflow-hidden rounded-[18px] border-2">
      {/* timer strip */}
      <div className="bg-pfc-ink text-pfc-amber flex items-center justify-between px-4 py-2 text-xs font-semibold tracking-wider uppercase">
        <span>Oferta termina em</span>
        <span className="tabular-nums">{formatCompact(remaining)}</span>
      </div>

      <div className="flex flex-col items-center gap-6 px-5 pt-7 pb-6">
        {/* eyebrow Promo Copa + badge 97% OFF lado a lado, limpo */}
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <span className="bg-pfc-amber text-pfc-ink inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-[0.12em] uppercase shadow-[0_4px_12px_rgba(224,161,6,0.32)]">
            <Sparkles className="h-3 w-3" fill="currentColor" strokeWidth={0} />
            97% OFF no 1º mês
          </span>
          <span className="bg-pfc-positive-50 border-pfc-green-cta/30 text-pfc-green-cta inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] font-bold tracking-[0.14em] uppercase">
            Promo Copa 2026
          </span>
        </motion.div>

        {/* hero do preço — empilhado, com strike acima e badge abaixo */}
        <div className="flex w-full flex-col items-center gap-2.5">
          <span className="text-pfc-ink-muted text-[10.5px] font-bold tracking-[0.2em] uppercase">
            Acesso liberado por
          </span>

          <div className="flex items-center gap-2">
            <span className="text-pfc-ink-muted text-[16px] font-semibold tabular-nums line-through decoration-2">
              {formatBRL(firstMonthOriginal)}
            </span>
            <ChevronRight className="text-pfc-ink-muted h-3.5 w-3.5" strokeWidth={3} />
          </div>

          <motion.span
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-pfc-green-cta text-[68px] leading-[0.85] font-extrabold tracking-tight tabular-nums"
            style={{ textShadow: '0 6px 22px rgba(22,163,74,0.22)' }}
          >
            {formatBRL(firstMonthPrice)}
          </motion.span>

          <motion.span
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 220, damping: 16 }}
            className="bg-pfc-green-cta inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-white uppercase shadow-[0_4px_14px_rgba(22,163,74,0.35)]"
          >
            <Sparkles className="h-3 w-3" fill="currentColor" strokeWidth={0} />
            Você economiza {formatBRL(firstMonthSaving)}
          </motion.span>

          <span className="text-pfc-ink text-center text-[12.5px] font-semibold">
            no 1º mês completo de PREMIER
          </span>
        </div>

        {/* value-framing da recorrência — foco no R$/dia, R$/mês secundário */}
        <div className="border-pfc-green-cta/25 bg-pfc-positive-50/70 flex w-full flex-col items-center gap-3 rounded-[14px] border p-4">
          <span className="text-pfc-ink-muted text-center text-[10px] font-bold tracking-[0.16em] uppercase">
            Pra seguir com o PREMIER depois
          </span>

          <div className="flex flex-col items-center gap-0.5">
            <div className="flex items-baseline justify-center gap-1.5">
              <span className="text-pfc-ink-muted text-[11px] font-semibold">só</span>
              <motion.span
                className="text-pfc-green-cta text-[40px] leading-none font-extrabold tracking-tight tabular-nums"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                R$ 1,23
              </motion.span>
              <span className="text-pfc-ink-muted text-[12px] font-semibold">/dia</span>
            </div>
            <span className="text-pfc-ink-placeholder text-[10.5px] font-medium tabular-nums">
              ({formatBRL(recurringPrice)} cobrados 1x por mês)
            </span>
          </div>

          <div className="grid w-full grid-cols-2 gap-1.5">
            <ValuePill emoji="🍔" label="Menos que 1 lanche" />
            <ValuePill emoji="✅" label="1 green paga o mês" />
          </div>
        </div>

        <ContinueButton
          onClick={onCta}
          href={ctaHref}
          id={ctaId}
          className={cn('mt-1', ctaClassName)}
        >
          {ctaLabel}
        </ContinueButton>

        {/* loss aversion logo abaixo do CTA */}
        <div className="border-pfc-danger-500/30 bg-pfc-danger-50 flex w-full items-center gap-2 rounded-[10px] border px-3 py-2">
          <AlertTriangle className="text-pfc-danger-500 h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
          <span className="text-pfc-ink text-[11px] leading-tight font-semibold">
            Saindo dessa página, o 1º mês volta pra R$ 37.
          </span>
        </div>

        {/* reassurance — cards explicativos empilhados, info clara */}
        <div className="flex w-full flex-col gap-2">
          <ReassureItem
            icon={<Zap className="h-4 w-4" />}
            title="Cancela em 1 clique"
            desc="Direto pelo painel do PREMIER. Sem precisar ligar, sem fila, sem pergunta."
          />
          <ReassureItem
            icon={<Unlock className="h-4 w-4" />}
            title="Sem fidelidade, sem multa"
            desc="Não tem prazo mínimo nem letra miúda. Cancelou hoje, a próxima cobrança não vem."
          />
          <ReassureItem
            icon={<ShieldCheck className="h-4 w-4" />}
            title="30 dias de garantia total"
            desc="Não gostou nos primeiros 30 dias? Devolvemos cada centavo, sem pergunta."
          />
        </div>

        {/* pagamento */}
        <div className="flex w-full flex-col gap-2 pt-1">
          <div className="text-pfc-ink-muted flex items-center justify-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase">
            <CreditCard className="h-3 w-3" />
            Pagamento no cartão · processado com criptografia
          </div>
          <div className="mx-auto grid w-full max-w-[220px] grid-cols-3 items-center gap-x-3">
            <PaymentLogo method="visa" height={20} />
            <PaymentLogo method="mastercard" height={20} />
            <PaymentLogo method="elo" height={20} />
          </div>
        </div>
      </div>

      <p className="text-pfc-ink-muted bg-pfc-surface-alt/60 border-pfc-border border-t px-4 py-2.5 text-center text-[10.5px] leading-tight">
        R$ 1,00 só hoje. A partir do 2º mês, R$ 37,00 mensais. Cancela quando quiser, direto pelo
        painel.
      </p>
    </section>
  );
}

function ValuePill({ emoji, label }: { emoji: string; label: string }) {
  return (
    <div className="border-pfc-green-cta/20 bg-pfc-surface flex items-center gap-1.5 rounded-[10px] border px-2.5 py-2">
      <span className="text-base leading-none">{emoji}</span>
      <span className="text-pfc-ink text-[10.5px] leading-tight font-semibold">{label}</span>
    </div>
  );
}

function ReassureItem({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="border-pfc-border bg-pfc-surface flex items-start gap-3 rounded-[12px] border px-3 py-3">
      <span className="bg-pfc-positive-50 text-pfc-green-cta inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
        {icon}
      </span>
      <div className="flex flex-1 flex-col gap-0.5">
        <span className="text-pfc-ink text-[12.5px] leading-tight font-extrabold">{title}</span>
        <span className="text-pfc-ink-muted text-[11px] leading-snug">{desc}</span>
      </div>
    </div>
  );
}

function Section({
  eyebrow,
  icon,
  children,
  noPadding = false,
}: {
  eyebrow: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  noPadding?: boolean;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'border-pfc-border bg-pfc-surface pfc-shadow-soft flex flex-col gap-3 rounded-[18px] border',
        noPadding ? 'p-3' : 'p-5',
      )}
    >
      <header className="text-pfc-ink-muted inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase">
        {icon}
        {eyebrow}
      </header>
      {children}
    </motion.section>
  );
}

function ProfileCard({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="border-pfc-border bg-pfc-surface pfc-shadow-soft flex items-start gap-2.5 rounded-[14px] border p-3">
      <span className="text-xl leading-none">{icon}</span>
      <div className="flex flex-col gap-0.5">
        <span className="text-pfc-ink-muted text-[9.5px] font-semibold tracking-wider uppercase">
          {label}
        </span>
        <span className="text-pfc-ink text-[12.5px] leading-tight font-semibold first-letter:uppercase">
          {value}
        </span>
      </div>
    </div>
  );
}

function AmbassadorStat({
  icon,
  value,
  label,
  highlight,
}: {
  icon?: React.ReactNode;
  value: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      {icon && (
        <span className={cn('mb-0.5', highlight ? 'text-pfc-green-cta' : 'text-pfc-ink-muted')}>
          {icon}
        </span>
      )}
      <span
        className={cn(
          'text-[14px] leading-tight font-extrabold tabular-nums',
          highlight ? 'text-pfc-ink' : 'text-pfc-ink',
        )}
      >
        {value}
      </span>
      <span className="text-pfc-ink-muted text-[9px] font-semibold tracking-wider uppercase">
        {label}
      </span>
    </div>
  );
}

/** Escudo simplificado do Atlético-MG: listras verticais pretas e brancas. */
function AtleticoCrest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <defs>
        <clipPath id="cam-shield-clip-copa">
          <path d="M12 1.5 L20.5 4 V13 C20.5 17.6 17 21 12 22.6 C7 21 3.5 17.6 3.5 13 V4 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#cam-shield-clip-copa)">
        <rect x="3" y="1" width="18" height="22" fill="#ffffff" />
        <rect x="5.4" y="1" width="2.6" height="22" fill="#0a0a0a" />
        <rect x="10.7" y="1" width="2.6" height="22" fill="#0a0a0a" />
        <rect x="16" y="1" width="2.6" height="22" fill="#0a0a0a" />
      </g>
      <path
        d="M12 1.5 L20.5 4 V13 C20.5 17.6 17 21 12 22.6 C7 21 3.5 17.6 3.5 13 V4 Z"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Glyph do TikTok. lucide-react não tem TikTok built-in. */
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.83a8.16 8.16 0 0 0 4.77 1.52V6.92a4.81 4.81 0 0 1-1.84-.23z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.13C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.47A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.13c1.85.47 9.4.47 9.4.47s7.55 0 9.4-.47a3 3 0 0 0 2.1-2.13A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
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

'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { ArrowRight, Check, Send, ShieldCheck, Zap } from 'lucide-react';
import { PremierLogoStack } from '@/components/funnel/premier-logo-stack';
import { initFunnelAnalytics, trackLoaded, trackClicked } from '@/lib/faTracker';

const TELEGRAM_BOT_URL = 'https://t.me/SavelFC_PremierBot?start=6a134ea22fe5dd3f3001a122';

const OBRIGADO_STEP = { id: 'obrigado-copa', nome: 'Obrigado (copa)', tipo: 'thanks' };
const CTA_TELEGRAM = {
  id: 'cta-telegram-bot-copa',
  nome: 'CTA Telegram bot (obrigado · copa)',
  tipo: 'cta',
};

const STEPS = [
  {
    n: 1,
    title: 'Abra o bot do PREMIER no Telegram',
    sub: 'Toca no botão abaixo. É o bot que vai entregar seu acesso.',
  },
  {
    n: 2,
    title: 'Mande /start pra ele',
    sub: 'Em segundos ele confirma sua compra e libera sua conta.',
  },
  {
    n: 3,
    title: 'Baixe o app pelo link que ele te manda',
    sub: 'Login com o seu e-mail da compra. Pronto, tá dentro do PREMIER.',
  },
];

export default function ObrigadoCopaPage() {
  // Funnel Analytics — boot + trackLoaded da tela de obrigado.
  useEffect(() => {
    void initFunnelAnalytics();
    void trackLoaded(OBRIGADO_STEP);
  }, []);

  return (
    <main className="bg-pfc-ink relative isolate flex min-h-[100dvh] flex-col overflow-hidden text-white">
      {/* glow decorativo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(at 50% -10%, rgba(34,197,94,0.18) 0px, transparent 55%), radial-gradient(at 50% 110%, rgba(34,197,94,0.10) 0px, transparent 50%)',
        }}
      />

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-7 px-5 pt-10 pb-10">
        {/* logo */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-1.5"
        >
          <PremierLogoStack size={96} priority />
        </motion.div>

        {/* hero status */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'backOut', delay: 0.1 }}
          className="flex flex-col items-center gap-4"
        >
          <span className="relative flex h-16 w-16 items-center justify-center">
            <span
              aria-hidden
              className="bg-pfc-green-cta/20 absolute inset-0 animate-ping rounded-full"
              style={{ animationDuration: '2.4s' }}
            />
            <span className="bg-pfc-green-cta relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_0_24px_rgba(22,163,74,0.55)]">
              <Check className="h-7 w-7 text-white" strokeWidth={3.5} />
            </span>
          </span>

          <span className="bg-pfc-green-cta/15 text-pfc-green-cta border-pfc-green-cta/30 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] font-bold tracking-[0.16em] uppercase">
            <Zap className="h-3 w-3" fill="currentColor" strokeWidth={0} />
            Compra confirmada
          </span>

          <h1 className="text-center text-[28px] leading-[1.12] font-bold tracking-tight text-white">
            <Balancer>Boa! Falta só ativar sua conta.</Balancer>
          </h1>

          <p className="max-w-[360px] text-center text-[14px] leading-[1.5] text-white/70">
            <Balancer>
              Seu acesso ao app é liberado pelo nosso bot no Telegram. É só uma conversa rápida pra
              ele confirmar sua compra e te mandar o login.
            </Balancer>
          </p>
        </motion.div>

        {/* steps card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="flex flex-col gap-3 rounded-[18px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm"
        >
          <span className="text-pfc-green-cta text-[9.5px] font-bold tracking-[0.18em] uppercase">
            Como ativar · 3 passos rápidos
          </span>
          <ol className="flex flex-col gap-2.5">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.32 + i * 0.08 }}
                className="flex items-start gap-3"
              >
                <span className="bg-pfc-green-cta text-pfc-ink mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums">
                  {s.n}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13.5px] leading-tight font-semibold text-white">
                    {s.title}
                  </span>
                  <span className="text-[11.5px] leading-snug text-white/55">{s.sub}</span>
                </div>
              </motion.li>
            ))}
          </ol>
        </motion.section>

        {/* CTA */}
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          href={TELEGRAM_BOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => void trackClicked(CTA_TELEGRAM)}
          className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#2AABEE] px-6 text-[14.5px] font-bold tracking-[0.08em] text-white uppercase shadow-[0_8px_24px_-6px_rgba(42,171,238,0.55)] transition-all active:scale-[0.98]"
        >
          <Send className="h-4 w-4" />
          Resgatar acesso no Telegram
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.a>

        {/* trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[10.5px] text-white/55"
        >
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="text-pfc-green-cta h-3 w-3" />
            Bot oficial PREMIER
          </span>
          <span className="inline-flex items-center gap-1">
            <Zap className="text-pfc-green-cta h-3 w-3" />
            Liberação imediata
          </span>
        </motion.div>

        <div className="flex-1" />

        <footer className="text-center text-[10px] text-white/35">
          © 2026 PREMIER FC. Todos os direitos reservados.
        </footer>
      </div>
    </main>
  );
}

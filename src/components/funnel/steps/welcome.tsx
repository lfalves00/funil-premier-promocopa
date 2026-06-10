'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';
import { Lock } from 'lucide-react';
import { MeshBg } from '@/components/funnel/mesh-bg';
import { RatingBundle } from '@/components/funnel/rating-bundle';
import { MediaCarousel } from '@/components/funnel/media-carousel';
import { PremierLogoStack } from '@/components/funnel/premier-logo-stack';
import { initFunnelAnalytics, trackClicked } from '@/lib/faTracker';

const WELCOME_CTA = { id: 'cta-welcome-start', nome: 'CTA welcome start', tipo: 'cta' };

export function WelcomeStep() {
  // Boot do Funnel Analytics no landing (idempotente — flag interna do
  // initFunnelAnalytics garante 1 upsert de sessão + 1 toque por aba).
  // Sem isso, o primeiro toque (chegada via anúncio) só seria capturado
  // quando o lead chegasse no /quiz.
  useEffect(() => {
    void initFunnelAnalytics();
  }, []);

  return (
    <div className="relative isolate flex min-h-[100dvh] flex-col">
      <MeshBg variant="hero" />

      <header className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 pt-6">
        <span className="bg-pfc-positive-50 border-pfc-green-cta/25 relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border">
          <Image
            src="/brand/black-favicon.png"
            alt="PREMIER FC"
            width={80}
            height={80}
            className="h-full w-full scale-[1.9] object-contain"
            priority
          />
        </span>
        <RatingBundle />
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-7 px-4 pt-10 pb-10 sm:gap-8 sm:pt-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'backOut' }}
        >
          <PremierLogoStack size={280} priority />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="text-pfc-ink text-center text-[30px] leading-[1.08] font-semibold tracking-tight sm:text-[44px]"
        >
          {/* mobile: 3 linhas explícitas */}
          <span className="sm:hidden">
            A IA de previsão
            <br />
            esportiva, que analisa
            <br />
            as estatísticas por você.
          </span>
          {/* sm+: auto-balanceado */}
          <span className="hidden sm:inline">
            <Balancer>A IA de previsão esportiva, que analisa as estatísticas por você.</Balancer>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="text-pfc-ink-body max-w-[420px] text-center text-[15.5px] leading-[1.5]"
        >
          <Balancer>
            +50 sites esportivos analisados em tempo real. Entrada pronta no app, com um clique.
          </Balancer>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="flex w-full flex-col items-center"
        >
          <Link
            href="/quiz"
            onClick={() => void trackClicked(WELCOME_CTA)}
            className="bg-pfc-green-cta pfc-shadow-cta pfc-cta-glow group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-[16px] font-semibold text-white transition-all active:scale-[0.98]"
          >
            <Lock className="h-4 w-4 transition-transform group-hover:rotate-12" />
            LIBERAR ACESSO AO PREMIER
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="w-full pt-2"
        >
          <MediaCarousel />
        </motion.div>
      </main>

      <footer className="mx-auto w-full max-w-md px-4 pb-8">
        <p className="text-pfc-ink-placeholder text-center text-[10px] leading-tight">
          A aposta é executada dentro do app, na casa parceira EsportivaBet. Conteúdo destinado a
          maiores de 18 anos. Aposte com responsabilidade.
        </p>
      </footer>
    </div>
  );
}

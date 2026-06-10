'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, ChartLine, Lock, Mail, Send, ShieldCheck, Target } from 'lucide-react';
import Balancer from 'react-wrap-balancer';
import { StepShell } from '@/components/funnel/step-shell';
import { useFunnelStore } from '@/store/funnel-store';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const schema = z.object({
  email: z.string().email('Digite um e-mail válido pra eu te mandar a análise.'),
});
type FormValues = z.infer<typeof schema>;

const INBOX_ITEMS = [
  {
    icon: ChartLine,
    title: 'Diagnóstico completo',
    desc: 'Tudo que o PREMIER calculou no seu perfil',
  },
  {
    icon: ShieldCheck,
    title: 'Link de acesso ao PREMIER',
    desc: 'Com o passo a passo de como começar',
  },
];

export function EmailStep() {
  const setEmail = useFunnelStore((s) => s.setEmail);
  const next = useFunnelStore((s) => s.next);
  const [submitting, setSubmitting] = useState(false);
  const [focused, setFocused] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, dirtyFields },
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  const emailValue = watch('email');
  const hasValidLooking = !!emailValue && /@/.test(emailValue);

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setEmail(values.email);
    track('quiz_email_captured', { email: values.email });
    setTimeout(() => next(), 350);
  };

  return (
    <StepShell stepKey="email">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-pfc-positive-50 text-pfc-green-cta inline-flex w-fit items-center gap-1.5 self-start rounded-full px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase"
      >
        <Send className="h-3 w-3" />
        Endereço de envio
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06 }}
        className="text-pfc-ink text-[28px] leading-[1.12] font-semibold tracking-tight"
      >
        <Balancer>Digite o e-mail que você vai usar pra entrar no PREMIER.</Balancer>
      </motion.h1>

      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18 }}
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3"
      >
        <div
          className={cn(
            'group bg-pfc-surface border-pfc-border relative flex items-center gap-3 rounded-[16px] border px-4 transition-all',
            focused
              ? 'border-pfc-green-accent/60 ring-pfc-green-accent/20 ring-4'
              : 'pfc-shadow-soft',
            errors.email && 'border-pfc-danger-500/60',
          )}
        >
          <div
            className={cn(
              'bg-pfc-surface-alt text-pfc-ink-muted flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
              (focused || hasValidLooking) && 'bg-pfc-positive-50 text-pfc-green-cta',
            )}
          >
            <Mail className="h-4 w-4" />
          </div>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="seu@email.com"
            {...register('email', {
              onBlur: () => setFocused(false),
            })}
            onFocus={() => setFocused(true)}
            className="text-pfc-ink placeholder:text-pfc-ink-placeholder h-14 flex-1 bg-transparent text-[15px] font-medium focus:outline-none"
            aria-invalid={errors.email ? 'true' : 'false'}
          />
          {isValid && dirtyFields.email && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 14 }}
              className="bg-pfc-green-cta flex h-6 w-6 items-center justify-center rounded-full text-white"
              aria-hidden
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 6L5 8.5L9.5 3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          )}
        </div>
        {errors.email && <p className="text-pfc-danger-500 px-2 text-xs">{errors.email.message}</p>}

        <motion.button
          type="submit"
          disabled={submitting}
          whileTap={submitting ? undefined : { scale: 0.98 }}
          className={cn(
            'bg-pfc-green-cta pfc-shadow-cta pfc-cta-glow group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white transition-all',
            submitting && 'cursor-not-allowed opacity-70',
          )}
        >
          {submitting ? 'Salvando...' : 'CONTINUAR'}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.button>

        <div className="text-pfc-ink-muted flex items-center justify-center gap-1.5 text-[11px]">
          <Lock className="h-3 w-3" />
          <span>Seus dados são protegidos. Sem spam. Sem revenda.</span>
        </div>
      </motion.form>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.28 }}
        className="border-pfc-border bg-pfc-surface/70 pfc-shadow-soft mt-2 flex flex-col gap-3 rounded-[16px] border p-4 backdrop-blur-sm"
      >
        <span className="text-pfc-ink-muted text-[10px] font-semibold tracking-[0.14em] uppercase">
          O que vai pro seu e-mail no fim
        </span>
        <ul className="flex flex-col gap-2">
          {INBOX_ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.32 + i * 0.06 }}
              className="flex items-start gap-3"
            >
              <span className="bg-pfc-positive-50 text-pfc-green-cta mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-pfc-ink text-[13.5px] leading-tight font-semibold">
                  {title}
                </span>
                <span className="text-pfc-ink-muted text-[11.5px] leading-snug">{desc}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.section>
    </StepShell>
  );
}

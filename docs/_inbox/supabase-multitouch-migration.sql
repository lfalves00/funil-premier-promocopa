-- ============================================================================
-- Multi-touch attribution: gtm_index_id em fa_sessions + tabela fa_touches.
--
-- Rodar este SQL no SQL Editor do Supabase ANTES do deploy do código novo.
-- O código já é tolerante (try/catch), então pode dar deploy antes —
-- só vai começar a popular as tabelas depois do DDL aplicado.
-- ============================================================================

-- 1. fa_sessions: liga sessão à venda via cookie `index` do GTM.
ALTER TABLE public.fa_sessions
  ADD COLUMN IF NOT EXISTS gtm_index_id text;

CREATE INDEX IF NOT EXISTS fa_sessions_gtm_index_id_idx
  ON public.fa_sessions (gtm_index_id);

-- 2. fa_touches: 1 linha por page load que tenha origem real
--    (utm_source, utm_campaign, utm_content ou fbclid).
CREATE TABLE IF NOT EXISTS public.fa_touches (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id    text NOT NULL,
  gtm_index_id  text,
  src_raw       text,
  fbclid        text,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  utm_content   text,
  utm_term      text,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS fa_touches_session_id_idx
  ON public.fa_touches (session_id);

CREATE INDEX IF NOT EXISTS fa_touches_gtm_index_id_idx
  ON public.fa_touches (gtm_index_id);

CREATE INDEX IF NOT EXISTS fa_touches_created_at_idx
  ON public.fa_touches (created_at);

-- 3. RLS: mesmo padrão das outras fa_ (INSERT anônimo aberto).
--    IMPORTANTE: ajuste os nomes/condições da policy pra bater com o que
--    já existe em fa_sessions / fa_step_events no seu projeto. Pra ver:
--      SELECT polname, polcmd, polqual::text, polwithcheck::text
--      FROM pg_policy WHERE polrelid IN
--        ('public.fa_sessions'::regclass, 'public.fa_step_events'::regclass);
ALTER TABLE public.fa_touches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "fa_touches anon insert"
  ON public.fa_touches
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- (Não criamos policy de SELECT — leitura segue restrita ao service role,
-- igual padrão de fa_step_events.)

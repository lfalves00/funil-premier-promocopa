export const env = {
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
  POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com',
  FB_PIXEL_ID: process.env.NEXT_PUBLIC_FB_PIXEL_ID,
  FB_CAPI_TOKEN: process.env.FB_CAPI_ACCESS_TOKEN,
  FB_TEST_EVENT_CODE: process.env.FB_TEST_EVENT_CODE,
  // GTM container — pode ser sobrescrito via NEXT_PUBLIC_GTM_ID (.env.local).
  // O default garante que o snippet carrega em produção mesmo sem .env setada.
  GTM_ID: process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-MR292L4K',
  TIKTOK_PIXEL_ID: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
  // Supabase — usado pelo Funnel Analytics (src/lib/faTracker.ts).
  // Se ausente, o tracker degrada pra no-op (não estoura no build).
  SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
} as const;

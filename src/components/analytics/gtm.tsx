import { env } from '@/lib/env';

/**
 * Snippet oficial do Google Tag Manager — parte 1 (script).
 *
 * Renderizado dentro do `<head>` do RootLayout (a recomendação oficial do
 * GTM é "o mais alto possível no <head>" pra garantir captura precoce de
 * eventos como `gtm.dom`, `gtm.load`, `gtm.linkClick` etc).
 *
 * Usamos `<script dangerouslySetInnerHTML>` direto (em vez do `<Script>` do
 * Next.js) porque queremos garantia de posição: filho de `<head>` no JSX vai
 * pra dentro do `<head>` no HTML servido. O `<Script strategy="afterInteractive">`
 * roda depois da hidratação — bom pra perf, ruim pra GTM, que precisa estar
 * pronto antes do primeiro evento de click do usuário.
 */
export function GoogleTagManager() {
  if (!env.GTM_ID) return null;
  return (
    <script
      id="gtm-script"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${env.GTM_ID}');`,
      }}
    />
  );
}

/**
 * Snippet oficial do Google Tag Manager — parte 2 (noscript fallback).
 *
 * Renderizado imediatamente após a abertura do `<body>` no RootLayout.
 * Cobre o cenário (raro mas real) de usuários com JS desabilitado — sem
 * isso, o GTM perde 100% desses visitantes em vez de só perder tags JS.
 */
export function GoogleTagManagerNoscript() {
  if (!env.GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${env.GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  );
}

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Toaster } from '@/components/ui/sonner';
import { PostHogProvider } from '@/components/analytics/posthog-provider';
import { MetaPixel } from '@/components/analytics/meta-pixel';
import { GoogleTagManager, GoogleTagManagerNoscript } from '@/components/analytics/gtm';
import { TikTokPixel } from '@/components/analytics/tiktok-pixel';
import { env } from '@/lib/env';
import './globals.css';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  title: {
    default: 'PREMIER FC · sua IA de análise esportiva',
    template: '%s | PREMIER FC',
  },
  description:
    'Quiz interativo do PREMIER FC: descubra em 2 minutos como ter tips com até 97% de precisão na palma da mão.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'PREMIER FC',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#F1F5FA',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* GTM — o mais alto possível no <head>, conforme docs do Google */}
        <GoogleTagManager />
      </head>
      <body className="bg-background text-foreground flex min-h-full flex-col font-sans">
        {/* GTM <noscript> fallback — logo após abrir <body>, conforme docs */}
        <GoogleTagManagerNoscript />
        <MetaPixel />
        <TikTokPixel />
        <PostHogProvider>{children}</PostHogProvider>
        <Toaster richColors position="top-center" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

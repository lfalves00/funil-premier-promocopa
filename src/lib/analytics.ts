import { env } from './env';

type EventProps = Record<string, unknown>;

export function track(event: string, props?: EventProps) {
  if (typeof window === 'undefined') return;

  if (window.posthog) window.posthog.capture(event, props);
  if (window.fbq && env.FB_PIXEL_ID) window.fbq('trackCustom', event, props);
  if (window.ttq && env.TIKTOK_PIXEL_ID) window.ttq.track(event, props);
  if (window.dataLayer && env.GTM_ID) window.dataLayer.push({ event, ...props });
}

declare global {
  interface Window {
    posthog?: { capture: (event: string, props?: EventProps) => void };
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, props?: EventProps) => void };
    dataLayer?: Record<string, unknown>[];
  }
}

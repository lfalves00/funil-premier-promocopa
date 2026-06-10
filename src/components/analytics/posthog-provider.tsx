'use client';

import { useEffect } from 'react';
import posthog from 'posthog-js';
import { env } from '@/lib/env';

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!env.POSTHOG_KEY) return;
    posthog.init(env.POSTHOG_KEY, {
      api_host: env.POSTHOG_HOST,
      capture_pageview: true,
      capture_pageleave: true,
      person_profiles: 'identified_only',
    });
    window.posthog = posthog;
  }, []);

  return <>{children}</>;
}

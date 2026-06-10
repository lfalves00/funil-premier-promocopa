'use client';

import { useCallback } from 'react';
import { track } from '@/lib/analytics';

export function useAnalytics() {
  const event = useCallback((name: string, props?: Record<string, unknown>) => {
    track(name, props);
  }, []);

  return { event };
}

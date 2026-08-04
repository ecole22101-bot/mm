export interface CacheStrategyRule {
  pattern: RegExp | string;
  strategy: 'CacheFirst' | 'NetworkFirst' | 'NetworkOnly' | 'StaleWhileRevalidate';
  cacheName: string;
  maxAgeSeconds?: number;
}

export const PWA_CACHE_CONFIG: CacheStrategyRule[] = [
  {
    pattern: /\.(?:png|jpg|jpeg|svg|gif|webp|ico|ttf|woff|woff2)$/i,
    strategy: 'CacheFirst',
    cacheName: 'unfpa-static-assets-v1',
    maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
  },
  {
    pattern: /\/api\/participants/i,
    strategy: 'NetworkFirst',
    cacheName: 'unfpa-participants-data-v1',
    maxAgeSeconds: 24 * 60 * 60, // 1 day
  },
  {
    pattern: /\/api\/checkpoints/i,
    strategy: 'CacheFirst',
    cacheName: 'unfpa-checkpoints-v1',
    maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
  },
  {
    pattern: /\/api\/quizzes/i,
    strategy: 'CacheFirst',
    cacheName: 'unfpa-quizzes-v1',
    maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
  },
  {
    pattern: /\/api\/admin/i,
    strategy: 'NetworkOnly',
    cacheName: 'unfpa-admin-v1',
  },
];

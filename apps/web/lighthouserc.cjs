// Lighthouse CI (ADR-0004): пороги из плана. Запуск: pnpm build && pnpm lhci
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm start --port 3000',
      url: ['http://localhost:3000/'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.75 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
      },
    },
    upload: { target: 'temporary-public-storage' },
  },
};

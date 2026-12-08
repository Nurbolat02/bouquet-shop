import { createFileRoute } from '@tanstack/react-router';

import { TokensDemoPage } from '@/pages/tokens-demo';

// Служебная страница для разработки и проверки темизации (ADR-0006). Поисковикам не показываем.
export const Route = createFileRoute('/dev/tokens')({
  head: () => ({
    meta: [{ title: 'Дизайн-токены — Lover Flower' }, { name: 'robots', content: 'noindex' }],
  }),
  component: TokensDemoPage,
});

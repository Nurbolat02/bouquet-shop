import { createFileRoute } from '@tanstack/react-router';

import { SearchPage } from '@/pages/search';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/search')({
  head: () => ({ meta: [{ title: `Поиск — ${siteConfig.name}` }] }),
  component: SearchPage,
});

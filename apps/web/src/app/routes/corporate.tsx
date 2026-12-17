import { createFileRoute } from '@tanstack/react-router';

import { CorporatePage } from '@/pages/corporate';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/corporate')({
  head: () => ({ meta: [{ title: `Корпоративным клиентам — ${siteConfig.name}` }] }),
  component: CorporatePage,
});

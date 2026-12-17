import { createFileRoute } from '@tanstack/react-router';

import { CatalogPage } from '@/pages/catalog';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/catalog/')({
  head: () => ({ meta: [{ title: `Каталог букетов — ${siteConfig.name}` }] }),
  component: CatalogPage,
});

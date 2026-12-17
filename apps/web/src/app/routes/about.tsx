import { createFileRoute } from '@tanstack/react-router';

import { AboutPage } from '@/pages/about';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: `О нас — ${siteConfig.name}` }] }),
  component: AboutPage,
});

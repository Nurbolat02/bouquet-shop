import { createFileRoute } from '@tanstack/react-router';

import { FaqPage } from '@/pages/faq';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/faq')({
  head: () => ({ meta: [{ title: `FAQ — ${siteConfig.name}` }] }),
  component: FaqPage,
});

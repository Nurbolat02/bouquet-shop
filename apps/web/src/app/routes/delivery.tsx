import { createFileRoute } from '@tanstack/react-router';

import { DeliveryPage } from '@/pages/delivery';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/delivery')({
  head: () => ({ meta: [{ title: `Доставка и оплата — ${siteConfig.name}` }] }),
  component: DeliveryPage,
});

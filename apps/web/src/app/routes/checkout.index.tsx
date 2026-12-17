import { createFileRoute } from '@tanstack/react-router';

import { CheckoutPage } from '@/pages/checkout';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/checkout/')({
  head: () => ({ meta: [{ title: `Оформление заказа — ${siteConfig.name}` }] }),
  component: CheckoutPage,
});

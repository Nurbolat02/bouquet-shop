import { createFileRoute } from '@tanstack/react-router';

import { CheckoutSuccessPage } from '@/pages/checkout-success';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/checkout/success')({
  head: () => ({ meta: [{ title: `Оплата прошла успешно — ${siteConfig.name}` }] }),
  component: CheckoutSuccessPage,
});

import { createFileRoute } from '@tanstack/react-router';

import { CheckoutErrorPage } from '@/pages/checkout-error';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/checkout/error')({
  head: () => ({ meta: [{ title: `Ошибка платежа — ${siteConfig.name}` }] }),
  component: CheckoutErrorPage,
});

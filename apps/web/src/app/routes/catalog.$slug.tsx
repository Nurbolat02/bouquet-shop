import { createFileRoute, notFound } from '@tanstack/react-router';

import { slugSchema } from '@bouquet/types';

import { ProductPage } from '@/pages/product';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/catalog/$slug')({
  // Адрес с некорректным slug (заглавные, кириллица и т. п.) — сразу 404.
  // Проверка, что букет существует, появится вместе со слоем данных.
  beforeLoad: ({ params }) => {
    if (!slugSchema.safeParse(params.slug).success) {
      // notFound() — штатный способ TanStack Router отдать 404, это не Error.
      // eslint-disable-next-line @typescript-eslint/only-throw-error
      throw notFound();
    }
  },
  head: () => ({ meta: [{ title: `Карточка товара — ${siteConfig.name}` }] }),
  component: ProductRoute,
});

function ProductRoute() {
  const { slug } = Route.useParams();
  return <ProductPage slug={slug} />;
}

import type { Slug } from '@bouquet/types';

type ProductPageProps = {
  slug: Slug;
};

// Заглушка: вёрстка карточки и загрузка букета по slug — отдельные задачи.
export function ProductPage({ slug }: ProductPageProps) {
  return (
    <main>
      <h1>Карточка товара</h1>
      <p>Букет: {slug}</p>
    </main>
  );
}

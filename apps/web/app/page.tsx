import { VisuallyHidden } from '@bouquet/ui';

import { siteConfig } from '@/shared/config/site';

export default function HomePage() {
  return (
    <main>
      <h1>{siteConfig.name}</h1>
      <VisuallyHidden>Главная страница магазина</VisuallyHidden>
    </main>
  );
}

import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';

import globalCss from '@/app/styles/global.css?url';
import { NotFoundPage } from '@/pages/not-found';
import cormorantFont from '@/shared/assets/fonts/cormorant-variable.woff2?url';
import oswaldFont from '@/shared/assets/fonts/oswald-variable.woff2?url';
import { siteConfig } from '@/shared/config/site';
import { DevNav } from '@/widgets/dev-nav';

import type { ReactNode } from 'react';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: siteConfig.name },
      { name: 'description', content: siteConfig.description },
    ],
    links: [
      // Основные шрифты грузим сразу, не дожидаясь CSS: меньше мигания текста при загрузке.
      ...[cormorantFont, oswaldFont].map((href) => ({
        rel: 'preload',
        href,
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous' as const,
      })),
      { rel: 'stylesheet', href: globalCss },
    ],
  }),
  component: RootComponent,
  // Любой неизвестный адрес и notFound() из роутов без своей 404 показывают эту страницу.
  notFoundComponent: NotFoundPage,
});

function RootComponent() {
  return (
    <RootDocument>
      <DevNav />
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

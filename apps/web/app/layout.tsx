import { siteConfig } from '@/shared/config/site';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '@/app/styles/global.css';

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s — ${siteConfig.name}` },
  description: siteConfig.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

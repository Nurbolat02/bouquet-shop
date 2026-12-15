import { createFileRoute } from '@tanstack/react-router';

import { ContactsPage } from '@/pages/contacts';
import { siteConfig } from '@/shared/config/site';

export const Route = createFileRoute('/contacts')({
  head: () => ({ meta: [{ title: `Контакты — ${siteConfig.name}` }] }),
  component: ContactsPage,
});

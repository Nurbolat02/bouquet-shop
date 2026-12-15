import { Link } from '@tanstack/react-router';

import type { LinkProps } from '@tanstack/react-router';

type NavItem = {
  label: string;
  link: LinkProps;
};

// Временная навигация, пока нет хэдера и футера: ссылки на все страницы-заглушки.
// Удаляется в задаче «Хэдер».
const NAV_ITEMS: NavItem[] = [
  { label: 'Главная', link: { to: '/' } },
  { label: 'Каталог', link: { to: '/catalog' } },
  { label: 'Товар', link: { to: '/catalog/$slug', params: { slug: 'rose-bouquet' } } },
  { label: 'Оформление', link: { to: '/checkout' } },
  { label: 'Оплата успешна', link: { to: '/checkout/success' } },
  { label: 'Ошибка платежа', link: { to: '/checkout/error' } },
  { label: 'Доставка и оплата', link: { to: '/delivery' } },
  { label: 'О нас', link: { to: '/about' } },
  { label: 'Контакты', link: { to: '/contacts' } },
  { label: 'FAQ', link: { to: '/faq' } },
  { label: 'Корпоративным клиентам', link: { to: '/corporate' } },
  { label: 'Поиск', link: { to: '/search' } },
];

export function DevNav() {
  return (
    <header>
      <nav aria-label="Временная навигация">
        <ul>
          {NAV_ITEMS.map(({ label, link }) => (
            <li key={label}>
              <Link {...link}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

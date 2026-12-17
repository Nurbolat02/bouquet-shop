import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithRouter } from '@/shared/lib/test';

import { DevNav } from './DevNav';

describe('DevNav', () => {
  it('ведёт на все страницы-заглушки', async () => {
    await renderWithRouter(<DevNav />);
    const nav = screen.getByRole('navigation', { name: 'Временная навигация' });
    const hrefs = within(nav)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));

    expect(hrefs).toEqual([
      '/',
      '/catalog',
      '/catalog/rose-bouquet',
      '/checkout',
      '/checkout/success',
      '/checkout/error',
      '/delivery',
      '/about',
      '/contacts',
      '/faq',
      '/corporate',
      '/search',
    ]);
  });
});

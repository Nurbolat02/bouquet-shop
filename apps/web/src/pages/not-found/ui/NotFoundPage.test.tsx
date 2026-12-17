import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithRouter } from '@/shared/lib/test';

import { NotFoundPage } from './NotFoundPage';

describe('NotFoundPage', () => {
  it('сообщает, что страница не найдена, и ведёт на главную', async () => {
    await renderWithRouter(<NotFoundPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Страница не найдена' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'На главную' })).toHaveAttribute('href', '/');
  });
});

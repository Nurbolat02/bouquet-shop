import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { TokensDemoPage } from './TokensDemoPage';

describe('TokensDemoPage', () => {
  it('переключает свечение страницы через data-page на <html>', async () => {
    const user = userEvent.setup();
    render(<TokensDemoPage />);
    const root = document.documentElement;
    const defaultButton = screen.getByRole('button', { name: 'Главная, каталог, корзина' });
    const faqButton = screen.getByRole('button', { name: 'FAQ' });

    expect(defaultButton).toHaveAttribute('aria-pressed', 'true');
    expect(root.dataset.page).toBeUndefined();

    await user.click(faqButton);
    expect(faqButton).toHaveAttribute('aria-pressed', 'true');
    expect(root.dataset.page).toBe('faq');

    await user.click(defaultButton);
    expect(root.dataset.page).toBeUndefined();
  });

  it('убирает data-page при уходе со страницы', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<TokensDemoPage />);

    await user.click(screen.getByRole('button', { name: '404' }));
    expect(document.documentElement.dataset.page).toBe('not-found');

    unmount();
    expect(document.documentElement.dataset.page).toBeUndefined();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { VisuallyHidden } from './VisuallyHidden';

describe('VisuallyHidden', () => {
  it('оставляет текст доступным для скринридеров', () => {
    render(<VisuallyHidden>Корзина</VisuallyHidden>);
    expect(screen.getByText('Корзина')).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { siteConfig } from '@/shared/config/site';

import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('показывает название магазина в заголовке первого уровня', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1, name: siteConfig.name })).toBeInTheDocument();
  });
});

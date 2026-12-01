import { describe, expect, it } from 'vitest';

import { cssVar } from './index';

describe('cssVar', () => {
  it('возвращает ссылку на CSS-переменную токена', () => {
    expect(cssVar('accent')).toBe('var(--color-accent)');
  });
});

import { describe, expect, it } from 'vitest';

import { slugSchema } from './index';

describe('slugSchema', () => {
  it.each(['rose-bouquet', 'peonies-15'])('принимает «%s»', (slug) => {
    expect(slugSchema.safeParse(slug).success).toBe(true);
  });

  it.each(['Rose', 'rose--bouquet', '-rose', 'роза'])('отклоняет «%s»', (slug) => {
    expect(slugSchema.safeParse(slug).success).toBe(false);
  });
});

/*
 * Генерация CSS из tokens.ts.
 * `pnpm --filter @bouquet/tokens generate` перезаписывает tokens.css и media.css.
 * Обычный `pnpm test` (и CI) падает, если CSS не совпадает с tokens.ts: значит, забыли перегенерировать.
 */
import { describe, expect, it } from 'vitest';

import { buildMediaCss, buildTokensCss } from './css';

describe('сгенерированный CSS совпадает с tokens.ts', () => {
  it('tokens.css', async () => {
    await expect(buildTokensCss()).toMatchFileSnapshot('./tokens.css');
  });

  it('media.css', async () => {
    await expect(buildMediaCss()).toMatchFileSnapshot('./media.css');
  });
});

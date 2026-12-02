import { describe, expect, it } from 'vitest';

import { buildTokensCss, fluid, rem } from './css';
import { cssVar } from './index';

describe('rem', () => {
  it('переводит px в rem от 16 px', () => {
    expect(rem(16)).toBe('1rem');
    expect(rem(10)).toBe('0.625rem');
    expect(rem(1110)).toBe('69.375rem');
    expect(rem(0)).toBe('0');
  });
});

describe('fluid', () => {
  it('даёт минимум на 320 px и максимум на 1440 px', () => {
    const value = fluid(50, 200);
    expect(value).toMatch(/^clamp\(3\.125rem, .+, 12\.5rem\)$/);

    // Проверяем формулу: на 320 и 1440 предпочтительное значение совпадает с границами.
    const [, interceptRem, slopeVw] = /, (-?[\d.]+)rem \+ ([\d.]+)vw,/.exec(value) ?? [];
    const at = (viewport: number) => Number(interceptRem) * 16 + (Number(slopeVw) / 100) * viewport;
    expect(at(320)).toBeCloseTo(50, 1);
    expect(at(1440)).toBeCloseTo(200, 1);
  });
});

describe('buildTokensCss', () => {
  const css = buildTokensCss();

  it('каждая ссылка var(--color-…) указывает на объявленный токен', () => {
    const declared = new Set([...css.matchAll(/(--color-[\w-]+):/g)].map((match) => match[1]));
    const referenced = [...css.matchAll(/var\((--color-[\w-]+)\)/g)].map((match) => match[1]);
    expect(referenced.length).toBeGreaterThan(0);
    for (const name of referenced) expect(declared).toContain(name);
  });

  it('HEX есть только в палитре', () => {
    const hexLines = css.split('\n').filter((line) => /#[\da-f]{3,8}\b/i.test(line));
    for (const line of hexLines) expect(line).toMatch(/^ {2}--color-[\w-]+: #/);
  });
});

describe('cssVar', () => {
  it('возвращает ссылку на CSS-переменную токена', () => {
    expect(cssVar('accent')).toBe('var(--color-accent)');
  });
});

/*
 * Публичный API пакета токенов. Значения — в tokens.ts, CSS-переменные — в tokens.css (сгенерирован).
 */
import type { ColorToken } from './tokens';

export {
  breakpoints,
  colors,
  fontSizes,
  glows,
  palette,
  type ColorToken,
  type GlowPage,
  type PaletteColor,
} from './tokens';

/** Ссылка на CSS-переменную цветового токена, например для inline-стилей: `cssVar('accent')`. */
export const cssVar = (token: ColorToken): string => `var(--color-${token})`;

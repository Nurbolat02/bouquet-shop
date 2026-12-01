/** Имена семантических цветовых токенов (ADR-0002). Значения живут в tokens.css. */
export const colorTokens = ['bg', 'text', 'accent', 'accent-2', 'accent-3'] as const;

export type ColorToken = (typeof colorTokens)[number];

/** Ссылка на CSS-переменную токена, например для inline-стилей: `cssVar('accent')`. */
export const cssVar = (token: ColorToken): string => `var(--color-${token})`;

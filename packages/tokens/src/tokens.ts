/*
 * Дизайн-токены (ADR-0002). ЕДИНСТВЕННЫЙ источник значений: tokens.css и media.css генерируются
 * из этого файла командой `pnpm --filter @bouquet/tokens generate`.
 *
 * Сменить главные цвета сайта = поменять HEX в `palette` ниже и перегенерировать CSS.
 * Значения из docs/design-analysis.md, п. 4.
 */

/** Сырые цвета. Компоненты их не используют: только семантические токены из `colors`. */
export const palette = {
  // Основная палитра UI KIT
  'black-950': '#040a0a',
  'turquoise-400': '#43ffd2',
  'wine-700': '#7d2253',
  'pink-400': '#d978ac',
  white: '#fff',
  // Цвета вне палитры
  black: '#000',
  'green-600': '#31985a',
  'yellow-300': '#fcff50',
  'red-500': '#ff3a44',
  // Свечения страниц (сняты со скриншотов макета, приблизительно)
  'gold-400': '#e0b25e',
  'red-700': '#b43434',
  'orange-500': '#ff701c',
  'lilac-300': '#ce98b0',
  'blue-400': '#4a6292',
  'blue-600': '#1e58d8',
} as const;

export type PaletteColor = keyof typeof palette;

/** Семантические цвета: имя токена → цвет палитры. Компоненты берут только их. */
export const colors = {
  bg: 'black-950',
  text: 'white',
  accent: 'turquoise-400',
  'accent-2': 'wine-700',
  'accent-3': 'pink-400',
  'footer-bg': 'black',
  sale: 'green-600',
  rating: 'yellow-300',
  error: 'red-500',
} as const satisfies Record<string, PaletteColor>;

export type ColorToken = keyof typeof colors;

type GlowColor = ColorToken | PaletteColor;

/**
 * Фоновое свечение: два цвета на страницу (`--glow-1`, `--glow-2`).
 * `default` — главная, каталог, корзина и остальные страницы без своего свечения:
 * берёт семантические цвета, поэтому меняется вместе с палитрой.
 * Остальные включаются атрибутом `data-page` на <html>.
 */
export const glows = {
  default: ['accent', 'accent-2'],
  about: ['gold-400', 'gold-400'],
  contacts: ['red-700', 'red-700'],
  corporate: ['orange-500', 'orange-500'],
  delivery: ['lilac-300', 'lilac-300'],
  faq: ['blue-400', 'blue-400'],
  'not-found': ['blue-600', 'blue-600'],
} as const satisfies Record<string, readonly [GlowColor, GlowColor]>;

export type GlowPage = Exclude<keyof typeof glows, 'default'>;

/** Насколько ярко свечение проступает на фоне (доля цвета в color-mix). */
export const glowStrength = '50%';

export const fonts = {
  heading: "'Cormorant', 'Times New Roman', serif",
  text: "'Oswald', 'Arial Narrow', sans-serif",
} as const;

/**
 * Брейкпоинты в px (docs/conventions.md, раздел 4). База — мобилка от 320 px.
 * Из них генерируются `@custom-media --bp-*` в media.css.
 */
export const breakpoints = {
  sm: 480,
  md: 1024,
  lg: 1440,
  xl: 1920,
} as const;

/** Ширины макетов, между которыми заголовки плавно растут. */
export const fluidRange = { min: 320, max: 1440 } as const;

/**
 * Размеры шрифтов в px.
 * Cormorant (`display`, `h1`–`h3`): [мобилка 320, ПК 1440], растёт плавно через clamp().
 * Oswald (`xl`…`2xs`): одинаковый на всех экранах.
 */
export const fontSizes = {
  display: [50, 200],
  h1: [40, 100],
  h2: [20, 60],
  h3: [20, 40],
  xl: 20,
  lg: 18,
  md: 16,
  sm: 14,
  xs: 12,
  '2xs': 10,
} as const satisfies Record<string, number | readonly [number, number]>;

/** Межстрочные интервалы (сняты со скриншотов, приблизительно). */
export const lineHeights = {
  heading: 1.1,
  text: 1.5,
} as const;

/** Отступы в px, шаг 4 px. Ключ — множитель шага: `--space-4` = 16 px. */
export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  25: 100,
  30: 120,
} as const;

/** Углы в макете прямые; круг — для счётчика корзины и круглых кнопок. */
export const radii = {
  none: '0',
  round: '50%',
} as const;

/** Контейнер: 1110 px на ПК (отступы по 165 px при 1440), по 10 px по бокам на мобилке. */
export const container = {
  width: 1110,
  padding: 10,
} as const;

export const durations = {
  fast: '150ms',
  normal: '300ms',
} as const;

/** Обводка фокуса (`:focus-visible`) для всех интерактивных элементов. */
export const focusRing = {
  width: 2,
  offset: 2,
  color: 'accent',
} as const satisfies { width: number; offset: number; color: ColorToken };

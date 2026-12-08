/*
 * Сборка CSS из tokens.ts. Результат пишется в tokens.css и media.css тестом generate.test.ts
 * (`pnpm --filter @bouquet/tokens generate`), а в CI тот же тест падает, если CSS устарел.
 */
import {
  breakpoints,
  colors,
  container,
  durations,
  fluidRange,
  focusRing,
  fontSizes,
  fonts,
  glowStrength,
  glows,
  lineHeights,
  palette,
  radii,
  spacing,
} from './tokens';

const ROOT_FONT_SIZE = 16;

const HEADER =
  '/* Сгенерировано из src/tokens.ts командой `pnpm --filter @bouquet/tokens generate`. Не редактировать вручную. */';

/** Округляет до 4 знаков и убирает лишние нули: 0.6250 → 0.625. */
const round = (value: number): string => String(Number(value.toFixed(4)));

export const rem = (px: number): string => (px === 0 ? '0' : `${round(px / ROOT_FONT_SIZE)}rem`);

/** Размер, который плавно растёт от `minPx` на 320 до `maxPx` на 1440 и дальше не меняется. */
export const fluid = (minPx: number, maxPx: number): string => {
  const slope = (maxPx - minPx) / (fluidRange.max - fluidRange.min);
  const interceptPx = minPx - slope * fluidRange.min;
  return `clamp(${rem(minPx)}, ${rem(interceptPx)} + ${round(slope * 100)}vw, ${rem(maxPx)})`;
};

/** Семантические цвета и цвета палитры лежат в одном пространстве имён `--color-*`. */
const colorRef = (name: string): string => `var(--color-${name})`;

type Line = string | { comment: string };

const block = (selector: string, lines: Line[]): string => {
  const body = lines
    .map((line, index) => {
      if (typeof line === 'string') return `  ${line}`;
      const comment = `  /* ${line.comment} */`;
      return index === 0 ? comment : `\n${comment}`;
    })
    .join('\n');
  return `${selector} {\n${body}\n}\n`;
};

const rootLines = (): Line[] => {
  const [defaultGlow1, defaultGlow2] = glows.default;
  return [
    { comment: 'Палитра: сырые цвета, компоненты их не используют' },
    ...Object.entries(palette).map(([name, hex]) => `--color-${name}: ${hex};`),

    { comment: 'Семантические цвета' },
    ...Object.entries(colors).map(([name, ref]) => `--color-${name}: var(--color-${ref});`),

    { comment: 'Фоновое свечение страницы (переопределяется через data-page)' },
    `--glow-1: ${colorRef(defaultGlow1)};`,
    `--glow-2: ${colorRef(defaultGlow2)};`,
    `--glow-strength: ${glowStrength};`,

    { comment: 'Шрифты' },
    ...Object.entries(fonts).map(([name, family]) => `--font-${name}: ${family};`),

    { comment: 'Размеры шрифтов' },
    ...Object.entries(fontSizes).map(([name, size]) => {
      const value = typeof size === 'number' ? rem(size) : fluid(size[0], size[1]);
      return `--font-size-${name}: ${value};`;
    }),

    { comment: 'Межстрочные интервалы' },
    ...Object.entries(lineHeights).map(([name, value]) => `--line-height-${name}: ${value};`),

    { comment: 'Отступы' },
    ...Object.entries(spacing).map(([name, px]) => `--space-${name}: ${rem(px)};`),

    { comment: 'Скругления' },
    ...Object.entries(radii).map(([name, value]) => `--radius-${name}: ${value};`),

    { comment: 'Контейнер' },
    `--container-width: ${rem(container.width)};`,
    `--container-padding: ${rem(container.padding)};`,

    { comment: 'Анимации' },
    ...Object.entries(durations).map(([name, value]) => `--duration-${name}: ${value};`),

    { comment: 'Фокус' },
    `--focus-ring-width: ${focusRing.width}px;`,
    `--focus-ring-offset: ${focusRing.offset}px;`,
    `--focus-ring-color: var(--color-${focusRing.color});`,
  ];
};

export const buildTokensCss = (): string => {
  const pages = Object.entries(glows)
    .filter(([page]) => page !== 'default')
    .map(([page, [glow1, glow2]]) =>
      block(`[data-page='${page}']`, [
        `--glow-1: ${colorRef(glow1)};`,
        `--glow-2: ${colorRef(glow2)};`,
      ]),
    );
  return [`${HEADER}\n`, block(':root', rootLines()), ...pages].join('\n');
};

export const buildMediaCss = (): string => {
  const lines = Object.entries(breakpoints).map(
    ([name, px]) => `@custom-media --bp-${name} (width >= ${px}px);`,
  );
  return `${HEADER}\n\n${lines.join('\n')}\n`;
};

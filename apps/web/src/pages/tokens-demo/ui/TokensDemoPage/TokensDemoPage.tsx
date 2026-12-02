import { useEffect, useState } from 'react';

import { breakpoints, colors, fontSizes, glows, palette } from '@bouquet/tokens';
import type { GlowPage } from '@bouquet/tokens';

import styles from './TokensDemoPage.module.css';

type GlowOption = GlowPage | 'default';

const GLOW_LABELS: Record<GlowOption, string> = {
  default: 'Главная, каталог, корзина',
  about: 'О нас',
  contacts: 'Контакты',
  corporate: 'Корпоративным клиентам',
  delivery: 'Доставка и оплата',
  faq: 'FAQ',
  'not-found': '404',
};

const glowOptions = Object.keys(glows) as GlowOption[];

const headingSizes = ['display', 'h1', 'h2', 'h3'] as const;
const textSizes = ['xl', 'lg', 'md', 'sm', 'xs', '2xs'] as const;
const spaceKeys = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 25, 30] as const;

const formatSize = (size: number | readonly [number, number]): string =>
  typeof size === 'number' ? `${size} px` : `${size[0]} → ${size[1]} px`;

/** Демо-страница дизайн-токенов (/dev/tokens): палитра, свечения страниц, шрифты, отступы, брейкпоинты. */
export function TokensDemoPage() {
  const [glowPage, setGlowPage] = useState<GlowOption>('default');

  // Свечение страницы задаётся атрибутом data-page на <html>, как и на настоящих страницах.
  useEffect(() => {
    const root = document.documentElement;
    if (glowPage === 'default') delete root.dataset.page;
    else root.dataset.page = glowPage;
    return () => {
      delete root.dataset.page;
    };
  }, [glowPage]);

  return (
    <main className={styles.root}>
      <h1 className={styles.title}>Дизайн-токены</h1>
      <p className={styles.lead}>
        Все цвета, шрифты, отступы и брейкпоинты сайта задаются в одном файле{' '}
        <code>packages/tokens/src/tokens.ts</code>. Чтобы сменить палитру, поменяйте HEX в объекте{' '}
        <code>palette</code> и выполните <code>pnpm --filter @bouquet/tokens generate</code>.
      </p>

      <section className={styles.section} aria-labelledby="palette-title">
        <h2 id="palette-title" className={styles.sectionTitle}>
          Палитра
        </h2>
        <ul className={styles.swatches}>
          {Object.entries(palette).map(([name, hex]) => (
            <li key={name} className={styles.swatch}>
              <span
                className={styles.swatchColor}
                style={{ backgroundColor: `var(--color-${name})` }}
              />
              <code>--color-{name}</code>
              <span className={styles.muted}>{hex}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="colors-title">
        <h2 id="colors-title" className={styles.sectionTitle}>
          Семантические цвета
        </h2>
        <p className={styles.muted}>
          Компоненты используют только их. Каждый ссылается на цвет палитры.
        </p>
        <ul className={styles.swatches}>
          {Object.entries(colors).map(([name, ref]) => (
            <li key={name} className={styles.swatch}>
              <span
                className={styles.swatchColor}
                style={{ backgroundColor: `var(--color-${name})` }}
              />
              <code>--color-{name}</code>
              <span className={styles.muted}>→ {ref}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="glow-title">
        <h2 id="glow-title" className={styles.sectionTitle}>
          Свечение страниц
        </h2>
        <p className={styles.muted}>
          У каждой страницы свой цвет фона. Переключите, чтобы увидеть свечение этой страницы.
        </p>
        <div className={styles.glowButtons} role="group" aria-label="Свечение страницы">
          {glowOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={styles.glowButton}
              aria-pressed={glowPage === option}
              onClick={() => setGlowPage(option)}
            >
              {GLOW_LABELS[option]}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="type-title">
        <h2 id="type-title" className={styles.sectionTitle}>
          Типографика
        </h2>
        <p className={styles.muted}>
          Cormorant — заголовки, плавно растут от мобилки (320) к ПК (1440). Oswald — текст, один
          размер на всех экранах.
        </p>
        <ul className={styles.typeList}>
          {headingSizes.map((size) => (
            <li key={size} className={styles.typeRow}>
              <span className={styles.typeMeta}>
                <code>--font-size-{size}</code> {formatSize(fontSizes[size])}
              </span>
              <span
                className={styles.headingSample}
                style={{ fontSize: `var(--font-size-${size})` }}
              >
                Lover Flower
              </span>
            </li>
          ))}
          {textSizes.map((size) => (
            <li key={size} className={styles.typeRow}>
              <span className={styles.typeMeta}>
                <code>--font-size-{size}</code> {formatSize(fontSizes[size])}
              </span>
              <span style={{ fontSize: `var(--font-size-${size})` }}>
                Букеты с доставкой по Минску
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="space-title">
        <h2 id="space-title" className={styles.sectionTitle}>
          Отступы
        </h2>
        <ul className={styles.spaceList}>
          {spaceKeys.map((key) => (
            <li key={key} className={styles.spaceRow}>
              <code>--space-{key}</code>
              <span className={styles.spaceBar} style={{ inlineSize: `var(--space-${key})` }} />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="bp-title">
        <h2 id="bp-title" className={styles.sectionTitle}>
          Брейкпоинты
        </h2>
        <p>
          Сейчас активен: <strong className={styles.currentBreakpoint} />
        </p>
        <ul className={`${styles.muted} ${styles.plainList}`}>
          <li>база — телефоны от 320 px</li>
          {Object.entries(breakpoints).map(([name, px]) => (
            <li key={name}>
              <code>--bp-{name}</code> — от {px} px
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

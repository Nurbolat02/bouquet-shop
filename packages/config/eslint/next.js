// ESLint-конфиг для Next.js-приложений: база + React, хуки, доступность, импорты, FSD-слои.
import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import prettier from 'eslint-config-prettier';

import { base } from './base.js';

/**
 * Слои Feature-Sliced Design сверху вниз. Слой может импортировать только слои ниже себя.
 * Роутинг Next (папка app/ в корне приложения) стоит над всеми слоями и собирает страницы.
 */
const FSD_LAYERS = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];

/** Зоны для import/no-restricted-paths: каждому слою запрещены слои выше него. */
const fsdZones = FSD_LAYERS.flatMap((layer, index) =>
  FSD_LAYERS.slice(0, index).map((upper) => ({
    target: `./src/${layer}`,
    from: `./src/${upper}`,
    message: `FSD: слой «${layer}» не может импортировать из слоя «${upper}» (выше по иерархии).`,
  })),
);

/**
 * @param {{ rootDir: string }} options rootDir — папка приложения (import.meta.dirname).
 */
export function createNextConfig({ rootDir }) {
  return defineConfig(
    ...base,
    ...nextVitals,
    ...nextTs,
    {
      files: ['**/*.{ts,tsx,mts,cts}'],
      languageOptions: {
        parserOptions: { projectService: true, tsconfigRootDir: rootDir },
      },
    },
    {
      // Те же расширения, для которых eslint-config-next регистрирует свои плагины.
      files: ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
      rules: {
        // Доступность: полный recommended-набор jsx-a11y поверх базового из Next.
        ...jsxA11y.flatConfigs.recommended.rules,

        'import/no-restricted-paths': ['error', { basePath: rootDir, zones: fsdZones }],
        'import/no-cycle': 'error',
        'import/no-duplicates': 'error',
        'import/order': [
          'error',
          {
            groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index'], 'type'],
            pathGroups: [
              { pattern: '@bouquet/**', group: 'internal', position: 'before' },
              { pattern: '@/**', group: 'internal' },
            ],
            pathGroupsExcludedImportTypes: ['builtin'],
            'newlines-between': 'always',
            alphabetize: { order: 'asc', caseInsensitive: true },
          },
        ],

        'react/self-closing-comp': 'error',
        'react/jsx-no-useless-fragment': 'error',
      },
    },
    {
      // Тонкие файлы роутинга Next: тут обязательны default-экспорты.
      files: ['app/**/*.{ts,tsx}'],
      rules: { 'import/no-default-export': 'off' },
    },
    prettier,
  );
}

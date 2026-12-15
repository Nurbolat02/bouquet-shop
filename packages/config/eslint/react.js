// ESLint-конфиг для React-приложений на TanStack Start:
// база + React, хуки, доступность, импорты, TanStack Router, FSD-слои.
import tanstackRouter from '@tanstack/eslint-plugin-router';
import boundaries from 'eslint-plugin-boundaries';
import prettier from 'eslint-config-prettier';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

import { base } from './base.js';

/**
 * Слои Feature-Sliced Design сверху вниз. Слой может импортировать только слои ниже себя.
 * Роуты TanStack Router лежат в src/app/routes, то есть в самом верхнем слое.
 */
const FSD_LAYERS = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];

/** Зоны для import-x/no-restricted-paths: каждому слою запрещены слои выше него. */
const fsdZones = FSD_LAYERS.flatMap((layer, index) =>
  FSD_LAYERS.slice(0, index).map((upper) => ({
    target: `./src/${layer}`,
    from: `./src/${upper}`,
    message: `FSD: слой «${layer}» не может импортировать из слоя «${upper}» (выше по иерархии).`,
  })),
);

/** Слои, которые делятся на слайсы (app и shared делятся сразу на сегменты). */
const SLICED_LAYERS = ['pages', 'widgets', 'features', 'entities'];

/** Каждый слайс — отдельный элемент boundaries; имя слайса попадает в captured.slice. */
const fsdElements = SLICED_LAYERS.map((layer) => ({
  type: layer,
  pattern: `src/${layer}/*`,
  capture: ['slice'],
}));

/** Все связи boundaries между элементами, кроме «internal» (файл того же слайса). */
const NON_INTERNAL_RELATIONSHIPS = [
  'parent',
  'child',
  'descendant',
  'ancestor',
  'sibling',
  'uncle',
  'nephew',
];

/**
 * Правила импортов между слайсами (docs/conventions.md, раздел 2).
 * По умолчанию всё разрешено: порядок слоёв проверяет import-x/no-restricted-paths.
 */
const fsdPolicies = [
  {
    // Снаружи слайса — только через его index.ts.
    disallow: {
      to: { element: { types: SLICED_LAYERS, fileInternalPath: '!index.ts' } },
      // Импорт изнутри того же слайса (relationship «internal») разрешён; у чужого слайса связь null.
      dependency: { relationship: { to: [null, ...NON_INTERNAL_RELATIONSHIPS] } },
    },
    message:
      'FSD: слайс «{{ to.element.types.[0] }}/{{ to.element.captured.slice }}» импортируем только через его index.ts.',
  },
  {
    // Слайсы одного слоя не импортируют друг друга.
    from: { element: { types: SLICED_LAYERS } },
    disallow: {
      to: {
        element: {
          types: '{{ from.element.types.[0] }}',
          captured: { slice: '!{{ from.element.captured.slice }}' },
        },
      },
    },
    message:
      'FSD: слайс «{{ from.element.types.[0] }}/{{ from.element.captured.slice }}» не может импортировать соседний слайс «{{ to.element.captured.slice }}». Общий код переносим слоем ниже.',
  },
];

const CODE_FILES = ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'];

/**
 * @param {{ rootDir: string }} options rootDir — папка приложения (import.meta.dirname).
 */
export function createReactConfig({ rootDir }) {
  return defineConfig(
    ...base,
    {
      files: ['**/*.{ts,tsx,mts,cts}'],
      languageOptions: {
        parserOptions: { projectService: true, tsconfigRootDir: rootDir },
      },
    },
    {
      files: CODE_FILES,
      plugins: {
        react,
        'react-hooks': reactHooks,
        'jsx-a11y': jsxA11y,
        'import-x': importX,
        '@tanstack/router': tanstackRouter,
        boundaries,
      },
      languageOptions: {
        globals: { ...globals.browser },
        parserOptions: { ecmaFeatures: { jsx: true } },
      },
      settings: {
        react: { version: 'detect' },
        'import-x/resolver-next': [createTypeScriptImportResolver({ project: rootDir })],
        'import/resolver': { typescript: { project: rootDir } },
        'boundaries/root-path': rootDir,
        'boundaries/elements': fsdElements,
      },
      rules: {
        ...react.configs.flat.recommended.rules,
        ...react.configs.flat['jsx-runtime'].rules,
        ...reactHooks.configs.flat.recommended.rules,
        ...jsxA11y.flatConfigs.recommended.rules,
        ...tanstackRouter.configs['flat/recommended'][0].rules,
        'react/prop-types': 'off',
        'react/self-closing-comp': 'error',
        'react/jsx-no-useless-fragment': 'error',

        'import-x/no-restricted-paths': ['error', { basePath: rootDir, zones: fsdZones }],
        'boundaries/dependencies': ['error', { default: 'allow', policies: fsdPolicies }],
        'import-x/no-cycle': 'error',
        'import-x/no-duplicates': 'error',
        'import-x/no-self-import': 'error',
        'import-x/order': [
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
      },
    },
    prettier,
  );
}

// Базовый ESLint-конфиг для всех пакетов монорепо (flat config).
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Файлы, где вывод в консоль допустим: тесты, конфиги, служебные скрипты. */
export const nonProductionFiles = [
  '**/*.{test,spec}.{ts,tsx}',
  '**/e2e/**',
  '**/*.config.{js,mjs,cjs,ts}',
  '**/scripts/**',
];

/** @type {import('typescript-eslint').ConfigArray} */
export const base = tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.output/**',
      '**/.nitro/**',
      '**/.tanstack/**',
      '**/routeTree.gen.ts',
      '**/.turbo/**',
      '**/coverage/**',
      '**/playwright-report/**',
      '**/test-results/**',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.node },
    },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      // ТЗ: в production-коде не должно быть вывода в консоль.
      'no-console': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'prefer-const': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: { parserOptions: { projectService: true } },
  },
  {
    // JS-файлы (конфиги) не входят в tsconfig: проверяем их без типов.
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tseslint.configs.disableTypeChecked],
  },
  {
    files: nonProductionFiles,
    rules: { 'no-console': 'off' },
  },
  // Prettier отвечает за форматирование, ESLint за логику: отключаем конфликтующие правила.
  prettier,
);

export default base;

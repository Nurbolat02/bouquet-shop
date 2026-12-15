// Базовый ESLint-конфиг для всех пакетов монорепо (flat config).
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import checkFile from 'eslint-plugin-check-file';
import { importX } from 'eslint-plugin-import-x';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Файлы, где default-экспорт требует сам инструмент (Vite, Vitest, ESLint…), и объявления типов. */
const defaultExportAllowedFiles = ['**/*.config.{js,mjs,cjs,ts,mts,cts}', '**/*.d.ts'];

/**
 * Нейминг файлов компонентов: .tsx в указанных папках называются по компоненту (PascalCase).
 * Остальные файлы проекта — kebab-case (правило в base).
 *
 * @param {string[]} files Глобы файлов компонентов относительно папки eslint.config.js пакета.
 */
export function componentFileNaming(files) {
  return {
    files,
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.tsx': 'PASCAL_CASE' },
        { ignoreMiddleExtensions: true },
      ],
    },
  };
}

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
  {
    // Только именованный экспорт: имя одинаковое во всех импортах (docs/conventions.md, раздел 3).
    plugins: { 'import-x': importX },
    rules: { 'import-x/no-default-export': 'error' },
  },
  {
    files: defaultExportAllowedFiles,
    rules: { 'import-x/no-default-export': 'off' },
  },
  {
    // Нейминг файлов (docs/conventions.md, раздел 5). Средние расширения (.test, .module, .config, .d)
    // не учитываются: проверяется только имя до первой точки.
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    ignores: ['**/app/routes/**'],
    plugins: { 'check-file': checkFile },
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.{ts,tsx,js,mjs,cjs}': 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true },
      ],
    },
  },
  // В приложениях компоненты лежат в сегменте ui/ (слайса или shared).
  componentFileNaming(['**/src/**/ui/**/*.tsx']),
  // Prettier отвечает за форматирование, ESLint за логику: отключаем конфликтующие правила.
  prettier,
);

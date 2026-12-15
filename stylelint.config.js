/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-recess-order'],
  ignoreFiles: [
    '**/node_modules/**',
    '**/.output/**',
    '**/dist/**',
    '**/coverage/**',
    'assets-source/**',
  ],
  rules: {
    // Цвета только через токены (ADR-0002): ни HEX, ни цветовых функций, ни имён цветов.
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': [
      'rgb',
      'rgba',
      'hsl',
      'hsla',
      'hwb',
      'lab',
      'lch',
      'oklab',
      'oklch',
    ],

    // CSS Modules: классы в camelCase (styles.cardTitle), плюс :global и composes.
    'selector-class-pattern': [
      '^[a-z][a-zA-Z0-9]*$',
      { message: 'Классы CSS Modules пишем в camelCase (например, cardTitle)' },
    ],
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global', 'local'] }],
    'property-no-unknown': [true, { ignoreProperties: ['composes'] }],
    'import-notation': 'string',
    'at-rule-no-unknown': [true, { ignoreAtRules: ['custom-media'] }],

    // Единицы (docs/conventions.md, раздел 4): шрифт и отступы в rem, px только для рамок, теней и декора.
    'declaration-property-unit-disallowed-list': [
      {
        '/^font(-size)?$/': ['px'],
        '/^(margin|padding)(-.+)?$/': ['px'],
        '/^(row-|column-)?gap$/': ['px'],
      },
      { message: 'Размер шрифта и отступы пишем в rem, px только для рамок, теней и декора' },
    ],

    // Mobile-first (docs/conventions.md, раздел 4): ширина экрана только через брейкпоинты --bp-*,
    // без чисел и max-width. Плюс медиафичи пользовательских настроек и устройства ввода.
    'media-feature-name-allowed-list': [
      ['/^--bp-/', 'prefers-reduced-motion', 'prefers-color-scheme', 'hover', 'pointer'],
      {
        message:
          'В медиазапросе только брейкпоинты (--bp-sm…--bp-xl) или prefers-reduced-motion, prefers-color-scheme, hover, pointer',
      },
    ],
  },
  overrides: [
    {
      // Единственное место, где объявляются сырые значения цветов.
      files: ['packages/tokens/src/**/*.css'],
      rules: {
        'color-no-hex': null,
        'color-named': null,
        'function-disallowed-list': null,
        'custom-property-pattern': null,
      },
    },
    {
      // Здесь брейкпоинты объявляются числами, один раз на весь проект.
      files: ['packages/tokens/src/media.css'],
      rules: { 'media-feature-name-allowed-list': null },
    },
  ],
};

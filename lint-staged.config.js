// Pre-commit: проверяем и форматируем только застейдженные файлы.
// Флаг ESLint ищет eslint.config.js рядом с каждым файлом, а не в корне (у пакетов свои конфиги).
export default {
  '*.{js,mjs,cjs,ts,tsx}': [
    'eslint --flag v10_config_lookup_from_file --fix --max-warnings=0 --no-warn-ignored',
    'prettier --write',
  ],
  '*.css': ['stylelint --fix', 'prettier --write'],
  '*.{json,md,yml,yaml}': 'prettier --write',
};

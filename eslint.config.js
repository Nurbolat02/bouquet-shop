// Конфиг для файлов в корне репозитория. У каждого пакета в apps/ и packages/ свой eslint.config.js.
import { base } from '@bouquet/config/eslint/base';

export default [{ ignores: ['apps/**', 'packages/**', 'assets-source/**'] }, ...base];

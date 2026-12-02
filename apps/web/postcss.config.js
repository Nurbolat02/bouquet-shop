// PostCSS для Vite. Брейкпоинты объявлены один раз как @custom-media в @bouquet/tokens/media.css:
// global-data подмешивает этот файл в каждый CSS-модуль, custom-media превращает
// `@media (--bp-md)` в обычный медиазапрос `@media (width >= 1024px)`.
import { fileURLToPath } from 'node:url';

import postcssGlobalData from '@csstools/postcss-global-data';
import postcssCustomMedia from 'postcss-custom-media';

const mediaCss = fileURLToPath(import.meta.resolve('@bouquet/tokens/media.css'));

export default {
  plugins: [postcssGlobalData({ files: [mediaCss] }), postcssCustomMedia()],
};

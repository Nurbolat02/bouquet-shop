# Ассеты

Все ассеты лежат в `assets/` в корне репозитория. Это временное место, итоговая структура решается в задаче «Соглашения по коду».
Оригиналы из Figma (тяжёлые PNG и исходные шрифты) лежат в `assets-source/`. Эта папка в `.gitignore` и в репозиторий не попадает.

Сверено с [design-analysis.md](design-analysis.md) (ветка `docs/design-analysis`).

## Правила

- Имена файлов на латинице в kebab-case. У ретина-версии суффикс `@2x`: `product-yellow-roses@2x.webp`.
- **SVG** прогнаны через SVGO (preset-default, multipass), цвет задан через `currentColor`. Красить их нужно через `color` и токены. Исходный цвет из макета указан в таблице.
- **Растр** хранится в двух форматах: основной WebP (q90, smartSubsample, у прозрачных alphaQuality 100) и запасной формат. Для фото без прозрачности это JPG (mozjpeg, q90, 4:4:4), для вырезанных объектов с прозрачностью PNG (палитра, q90), потому что JPG прозрачность не поддерживает. У каждого формата две версии: `1x` и `@2x`. Размер `@2x` равен исходнику, но не больше лимита раздела, а `1x` вдвое меньше `@2x`.
- **Качество проверено** сравнением с оригиналом (PSNR на фоне #040A0A). WebP: медиана 42 дБ, минимум 36,5 дБ. PNG: медиана 47 дБ. JPG: медиана 38 дБ. Выше 40 дБ разница на глаз не видна. Цветовой профиль везде sRGB, Display P3 среди оригиналов нет, так что цвета не сдвигаются.
- **Шрифты** в формате woff2, вариативные (одним файлом покрывают все веса). Сабсет: латиница (U+0000–00FF), весь блок кириллицы U+0400–04FF (русский и казахский), типографские знаки U+2000–206F, а также ₽ ₸ € № ™ и стрелки.

Пример подключения растра:

```html
<picture>
  <source type="image/webp" srcset="product-yellow-roses.webp 1x, product-yellow-roses@2x.webp 2x">
  <img src="product-yellow-roses.jpg" srcset="product-yellow-roses@2x.jpg 2x" width="300" height="400" alt="…">
</picture>
```

## Иконки — `assets/icons/` (SVG)

| Ассет | Где используется | Формат | Цвет в макете |
|---|---|---|---|
| icon-cart | шапка, кнопка корзины | SVG, 18×16 | white |
| icon-search | шапка, поиск | SVG, 18×18 | white |
| icon-burger | шапка, мобильное меню | SVG | #43FFD2 |
| icon-close | закрытие меню, модалок и корзины | SVG | — |
| icon-arrow-left / icon-arrow-right | стрелки слайдеров | SVG, 80×6 | #43FFD2 |
| icon-arrow-curved | декоративная стрелка у CTA | SVG | #43FFD2 |
| icon-arrow-up | кнопка «наверх» | SVG | #43FFD2 |
| icon-instagram / icon-whatsapp / icon-viber | соцсети в шапке, футере и контактах | SVG | #43FFD2 |
| icon-phone | телефон в шапке и контактах | SVG | #43FFD2 |
| icon-star-outline | рейтинг в отзывах (показ и ввод); без заливки, активная `#FCFF50`, неактивная серая (через `color`) | SVG | — |
| icon-radio / icon-radio-checked | фильтры каталога, оформление заказа | SVG | — |

## Логотип и декор

| Ассет | Где используется | Формат | Примечание |
|---|---|---|---|
| logo/logo-script | шапка и футер, рукописное «Lover Flower» | SVG | был #1F3A3A |
| logo/logo-mark | знак логотипа «LF» | SVG, 34×68 | двухцветный (L #8A8686, F #FFFFFF), поэтому цвета оставлены из макета, а не `currentColor` |
| decor/script-have-any-questions | блок «Остались вопросы?» | SVG | был #0E2C2C |
| decor/script-our-social-networks | блок «Наши соцсети» | SVG | был white |
| decor/script-payment | страница оплаты | SVG | был #D978AC |
| decor/bg-word-bouquets | фоновое слово, раздел «Букеты» | PNG + WebP, @2x 648×195 | решили оставить картинкой |
| decor/bg-word-extras | фоновое слово, раздел «Дополнения» | PNG + WebP, @2x 787×200 | решили оставить картинкой |
| decor/bg-word-instagram | фоновое слово, Instagram-блок | PNG + WebP, @2x 990×167 | решили оставить картинкой |

### Декоративные цветы — `assets/decor/` (WebP + PNG с прозрачностью, лимит @2x 1600 px)

| Ассет | Где используется | 1x / @2x |
|---|---|---|
| flower-home-peonies | главная, hero | 800×1202 / 1600×2404 |
| flower-home-hand-bouquet | главная | 800×534 / 1600×1067 |
| flower-home-ivy-branch | главная | 800×1200 / 1600×2400 |
| flower-catalog-dahlia | каталог | 800×534 / 1600×1068 |
| flower-catalog-greenery | каталог | 800×1201 / 1600×2401 |
| flower-bouquets-lily | раздел «Букеты» | 800×500 / 1600×1000 |
| flower-about-orchids | О нас | 800×596 / 1600×1192 |
| flower-delivery-peonies | Доставка | 800×534 / 1600×1067 |
| flower-faq-hydrangea | FAQ | 800×534 / 1600×1067 |
| flower-contacts-red-roses | Контакты | 800×573 / 1600×1146 |
| flower-checkout-blossom-branch | Оформление заказа | 800×1200 / 1600×2400 |
| flower-payment-success-aquilegia | Оплата прошла | 800×603 / 1600×1206 |
| flower-payment-error-dried-roses | Ошибка оплаты | 800×1000 / 1600×2000 |
| flower-not-found-anemone | 404 | 800×533 / 1600×1065 |

## Фото

### Товары — `assets/images/products/` (моковые данные; WebP + JPG, 300×400 / 600×800)

product-crimson-roses, product-flower-cups, product-hydrangea-roses, product-lavender-kraft, product-orange-roses-box, product-peony-roses-mesh, product-pink-dried-lavender, product-pink-roses-callas, product-protea-box-1, product-protea-box-2, product-protea-box-3, product-white-gladiolus, product-white-roses-blue-wrap, product-yellow-gladiolus, product-yellow-roses. Используются в карточках товаров, в каталоге, на главной и в корзине.

### Дополнения — `assets/images/extras/` (WebP + JPG, 300×400 / 600×800)

| Ассет | Где используется |
|---|---|
| extra-balloon-heart, extra-balloons-stars | карточки дополнений (шары) в каталоге и корзине |

### Главная — `assets/images/home/` (WebP + JPG, лимит @2x 1200 px)

| Ассет | Где используется | 1x / @2x |
|---|---|---|
| home-bw-roses, home-bw-roses-box, home-bw-lavender | ч/б фото, разделы каталога | 175×225 / 350×450 |
| home-fruit-flower-arrangement | «Особенный повод» | 532×665 / 1064×1330 |
| home-roses-greeting-card | «Особенный повод» | 518×690 / 1035×1380 |
| home-xmas-wreath | «Особенный повод» | 518×690 / 1035×1380 |
| home-gifts-kraft | «Особенный повод» | 494×741 / 987×1481 |
| home-florist-xmas-basket, home-golden-box-arrangement, home-xmas-candle-arrangement, home-xmas-tree-arrangement | Instagram-сетка | ~290×290 / ~580×580 |

## Шрифты — `apps/web/src/shared/assets/fonts/`

Перенесены в приложение в задаче «Дизайн-токены и темизация», `@font-face` — в `apps/web/src/app/styles/fonts.css`.

| Ассет | Где используется | Формат | Оси | Вес |
|---|---|---|---|---|
| cormorant-variable | заголовки, акцентный текст | woff2, variable | wght 300–700 | 104 КБ (было 168) |
| cormorant-italic-variable | курсивные акценты | woff2, variable | wght 300–700 | 76 КБ (было 119) |
| oswald-variable | основной текст, навигация, кнопки | woff2, variable | wght 200–700 | 49 КБ (было 71) |

Лицензия у обоих шрифтов SIL Open Font License 1.1 (Google Fonts), тексты лежат в `OFL-cormorant.txt` и `OFL-oswald.txt`. Когда будут известны точные веса из макета, ось `wght` можно сузить через `fontTools.varLib.instancer`, и файлы станут ещё легче.

Пример `@font-face`:

```css
@font-face {
  font-family: "Cormorant";
  src: url("cormorant-variable.woff2") format("woff2");
  font-weight: 300 700;
  font-style: normal;
  font-display: swap;
}
```

## Фоновые градиентные пятна

Решение: делаем CSS-градиентами (`radial-gradient` + `filter: blur()`), без картинок, чтобы цвет брался из темы. Отдельных файлов нет.
У каждой страницы своё свечение (см. design-analysis, п. 4): главная, каталог и корзина — бирюза + бордо, «О нас» — золото, «Контакты» — красный, «Корпоративным клиентам» — оранжевый, «Доставка и оплата» — пыльно-сиреневый, FAQ и 404 — синий. Цвета выносим в токен страницы.

## Фавикон и иконки приложения — `assets/favicon/`

Собраны из `logo-mark.svg`: знак на квадрате цвета фона сайта `#040A0A` (токен `bg`), потому что белая «F» на прозрачном фоне не видна в светлой вкладке.

| Ассет | Где используется | Формат |
|---|---|---|
| favicon.svg | вкладка браузера (современные браузеры) | SVG, со скруглёнными углами |
| favicon.ico | вкладка браузера (запасной вариант) | ICO 16/32/48 |
| apple-touch-icon.png | иконка на домашнем экране iOS | PNG 180×180 |
| icon-192.png, icon-512.png | иконки PWA / Android | PNG |
| site.webmanifest | манифест: имя «Lover Flower», цвет темы #040A0A | JSON |

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

## Решили не делать

- Спиннер и чекбокс: не нужны.
- Заполненная звезда: не нужна, рейтинг показываем цветом одной контурной звезды.
- Ретина-версии крупнее исходников из Figma: пока не делаем.

## Нет в макете (нужно нарисовать или решить отдельно)

| Ассет | Где нужен |
|---|---|
| пустая корзина (иллюстрация или иконка) | корзина без товаров |
| заглушка фото товара | карточка, если у товара нет фото |
| og-image (1200×630) | превью ссылок в соцсетях и мессенджерах |

## Проверить в макете

По design-analysis в интерфейсе есть элементы, иконок для которых среди выгруженного нет. Возможно, они нарисованы текстом или CSS, но это нужно посмотреть в Figma:

| Что | Где (design-analysis) |
|---|---|
| логотипы способов оплаты (карты, Apple Pay, Google Pay и др.) | «Доставка и оплата», оформление заказа |
| шеврон / стрелка вниз | выпадающие списки (сортировка, город), аккордеон FAQ, мобильные блоки фильтра |
| иконка «!» ошибки поля | поле ввода в состоянии ошибки |
| «−» / «+» | счётчик количества |

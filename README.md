# bouquet-shop

Интернет-магазин букетов **Lover Flower**: витрина с каталогом, карточкой товара, корзиной и оформлением заказа, плюс админка (Sprint 5). Вёрстка по макету Figma (ПК 1440, мобилка 320), SEO через SSR, темизация через дизайн-токены.

Бэкенда пока нет: данные отдаёт слой `@bouquet/data` (репозитории и мок-БД, Sprint 2), реальный API подключится позже через тот же слой.

## Стек

| Что                | Чем                                                          | Решение                                                     |
| ------------------ | ------------------------------------------------------------ | ----------------------------------------------------------- |
| Фреймворк          | TanStack Start (React 19, SSR, Vite) + TypeScript strict     | [ADR-0001](docs/adr/0001-framework-tanstack-start.md)       |
| Стили              | CSS Modules + дизайн-токены на CSS-переменных                | [ADR-0002](docs/adr/0002-styling-css-modules-and-tokens.md) |
| Состояние и данные | Zustand для корзины, loaders роутов для данных, Zod-схемы    | [ADR-0003](docs/adr/0003-state-zustand-cart-and-data.md)    |
| Тесты              | Vitest + Testing Library, Playwright, Lighthouse CI          | [ADR-0004](docs/adr/0004-testing-vitest-playwright.md)      |
| Монорепо           | pnpm workspaces + Turborepo                                  | [ADR-0005](docs/adr/0005-monorepo-pnpm-turborepo.md)        |
| Качество кода      | ESLint, Stylelint, Prettier, commitlint, husky + lint-staged | [conventions.md](docs/conventions.md)                       |
| Хостинг            | Vercel: staging из `dev`, production из `main`               | [Деплой и релизы](#деплой-и-релизы)                         |

## Быстрый старт

Нужны **Node.js 24** (версия в [`.nvmrc`](.nvmrc)) и **Git**. pnpm ставить не нужно, его версию из `packageManager` в `package.json` берёт Corepack, встроенный в Node.

```bash
git clone https://github.com/Nurbolat02/bouquet-shop.git
cd bouquet-shop

nvm use              # или любой другой способ поставить Node 24
corepack enable      # один раз на машину: включает pnpm нужной версии
pnpm install         # зависимости всех пакетов + git-хуки (husky)

pnpm dev             # сайт: http://localhost:3000, админка: http://localhost:3001
```

Если `corepack enable` падает с `EACCES: permission denied` (Node поставлен в системную папку, например `/usr/local`), включи pnpm в домашнюю папку: `corepack enable --install-directory ~/.local/bin` (папка должна быть в `PATH`). С Node через `nvm` такой проблемы нет.

Переменные окружения для локального запуска не нужны, подробности в [`.env.example`](.env.example). Файл `apps/web/.env.local` с `VERCEL_OIDC_TOKEN` создаёт Vercel CLI (`vercel env pull`), для запуска он не нужен.

Страница всех дизайн-токенов и компонентов — http://localhost:3000/dev/tokens ([ADR-0006](docs/adr/0006-tokens-demo-page.md)).

### Перед первым E2E-прогоном

Playwright использует свои браузеры, их нужно скачать один раз:

```bash
pnpm --filter @bouquet/web exec playwright install --with-deps
```

### Редактор

Проект настроен под VS Code: при открытии он предложит рекомендованные расширения ([`.vscode/extensions.json`](.vscode/extensions.json)) — ESLint, Prettier, Stylelint, EditorConfig, Vitest, Playwright. С ними код форматируется и исправляется линтерами при сохранении ([`.vscode/settings.json`](.vscode/settings.json)).

## Команды

Запускаются из корня. Turborepo выполняет задачу во всех пакетах, где она есть, и кэширует результат.

| Команда                             | Что делает                                                             |
| ----------------------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`                          | dev-серверы сайта (3000) и админки (3001)                              |
| `pnpm build`                        | production-сборка приложений (`apps/*/.output`)                        |
| `pnpm start`                        | запуск собранных приложений (после `pnpm build`)                       |
| `pnpm lint`                         | ESLint во всех пакетах + Stylelint для всех `.css`                     |
| `pnpm lint:fix`                     | то же с автоисправлением                                               |
| `pnpm format` / `pnpm format:check` | Prettier: отформатировать / проверить                                  |
| `pnpm typecheck`                    | `tsc --noEmit` во всех пакетах                                         |
| `pnpm test`                         | unit-тесты (Vitest)                                                    |
| `pnpm test:coverage`                | unit-тесты с покрытием и порогом                                       |
| `pnpm test:e2e`                     | E2E-тесты (Playwright) против production-сборки, build запускается сам |
| `pnpm lhci`                         | Lighthouse CI по собранному сайту (сначала `pnpm build`)               |

Команда для одного пакета — через фильтр: `pnpm --filter @bouquet/web test`. Токены после правки `packages/tokens/src/tokens.ts` пересобираются командой `pnpm --filter @bouquet/tokens generate`.

Те же проверки запускает CI на каждый PR в `dev` и `main` ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)): format, lint, typecheck, unit-тесты с покрытием, build. Перед коммитом husky прогоняет ESLint, Stylelint и Prettier по изменённым файлам и проверяет сообщение коммита (Conventional Commits).

## Структура монорепо

```
apps/
  web/        витрина магазина (TanStack Start), внутри — слои Feature-Sliced Design
  admin/      админка (TanStack Start), разработка в Sprint 5
packages/
  tokens/     дизайн-токены: CSS-переменные, брейкпоинты, их имена в TS
  ui/         общие UI-компоненты (UI kit) для web и admin
  types/      модели и Zod-схемы
  data/       слой данных: репозитории, мок-БД
  config/     общие конфиги ESLint, TypeScript, Vitest
assets/       ассеты из Figma, переносятся в пакеты по мере использования
docs/         документация и ADR
```

Пакеты подключаются по имени (`import { VisuallyHidden } from '@bouquet/ui'`). Как устроен `apps/web` и куда класть новый код — в [соглашениях по коду](docs/conventions.md).

## Документация

- [Анализ макета](docs/design-analysis.md) — страницы, компоненты, изменяемые элементы
- [ADR](docs/adr/README.md) — архитектурные решения: что выбрали и почему
- [Соглашения по коду](docs/conventions.md) — структура папок, нейминг, компоненты, стили, ассеты, доступность
- [Git-процесс](docs/git-flow.md) — ветки, коммиты, PR, защита веток
- [Ассеты](docs/assets.md) — что лежит в `assets/`, где используется, форматы

## Работа над задачей

Задачи ведутся по спринтам в ClickUp. Одна задача — одна ветка от `dev` — один PR в `dev`; в `main` напрямую не пушим. Подробно — в [git-flow.md](docs/git-flow.md).

## Деплой и релизы

Хостинг — [Vercel](https://vercel.com). Сайт (`apps/web`) и админка (`apps/admin`) — два отдельных проекта Vercel из одного репозитория, деплоятся независимо.

| Окружение  | Откуда       | Сайт                                        | Админка                                       |
| ---------- | ------------ | ------------------------------------------- | --------------------------------------------- |
| Preview    | каждый PR    | ссылка в комментарии Vercel к PR            | ссылка в комментарии Vercel к PR              |
| Staging    | ветка `dev`  | https://bouquet-shop-web-staging.vercel.app | https://bouquet-shop-admin-staging.vercel.app |
| Production | ветка `main` | https://bouquet-shop-web.vercel.app         | https://bouquet-shop-admin.vercel.app         |

### Процесс релиза

1. Задача делается в своей ветке → PR в `dev`. CI проверяет код, Vercel выкладывает preview-ссылку на PR.
2. После мержа в `dev` изменения автоматически попадают на **staging**. Там проверяем руками.
3. Когда staging проверен — PR `dev` → `main`. Мерж этого PR и есть **ручной апрув релиза**.
4. После мержа в `main` Vercel выкладывает **production**.
5. Откат: в Vercel → Deployments → у прошлого рабочего деплоя «Promote to Production» (секунды, без пересборки).

Если в PR не менялись ни приложение, ни пакеты, от которых оно зависит, Vercel пропускает его сборку. Это встроенная настройка проекта Vercel: **Settings → Build and Deployment**, пропуск деплоев для незатронутых проектов монорепо (в API Vercel поле `enableAffectedProjectsDeployments`). Включена у обоих проектов.

### Подключение проекта в Vercel (один раз)

Для каждого приложения — отдельный проект: **Add New → Project → репозиторий `bouquet-shop`**.

| Настройка        | Сайт               | Админка              |
| ---------------- | ------------------ | -------------------- |
| Project Name     | `bouquet-shop-web` | `bouquet-shop-admin` |
| Root Directory   | `apps/web`         | `apps/admin`         |
| Framework Preset | Other              | Other                |

Остальное берётся из `apps/*/vercel.json`. Затем в настройках каждого проекта:

- **Settings → Environment Variables:** `ENABLE_EXPERIMENTAL_COREPACK` = `1` (все окружения) — чтобы Vercel взял pnpm той же версии, что в `packageManager`.
- **Settings → Git → Production Branch:** `main`.
- **Settings → Domains:** добавить домен для staging и привязать его к ветке `dev` (например, `bouquet-shop-web-staging.vercel.app`).
- **Settings → Deployment Protection:** по умолчанию preview и staging открываются только после входа в Vercel. Чтобы делиться ссылками, отключить защиту для preview.

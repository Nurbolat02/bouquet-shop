# bouquet-shop

## Документация

- [Git-процесс](docs/git-flow.md) — ветки, коммиты, PR, защита веток
- [Ассеты](docs/assets.md) — что лежит в `assets/`, где используется, форматы
- [Соглашения по коду](docs/conventions.md) — структура папок, нейминг, компоненты, стили, ассеты, доступность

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

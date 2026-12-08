# Git-процесс

Как задача из ClickUp превращается в код в `main`. Правила ниже уже используются в репозитории, этот файл их фиксирует.

## Ветки

| Ветка | Зачем | Кто пишет |
|---|---|---|
| `main` | только релизы, отсюда деплоится **production** | только мерж PR из `dev` |
| `dev` | общая рабочая ветка, отсюда деплоится **staging** | только мерж PR из веток задач |
| `<тип>/<кратко>` | одна задача | автор задачи |

Напрямую в `main` и `dev` не пушим, это запрещено защитой веток (см. ниже).

### Имя ветки задачи

`<тип>/<кратко-в-kebab-case>`, на английском. Тип тот же, что у коммитов:

| Тип | Когда | Пример |
|---|---|---|
| `feat/` | новая функциональность или вёрстка | `feat/design-tokens`, `feat/catalog-page` |
| `fix/` | исправление бага | `fix/cart-total-rounding` |
| `docs/` | только документация | `docs/git-flow` |
| `chore/` | настройка, зависимости, ассеты | `chore/monorepo-init` |
| `ci/` | CI/CD | `ci/pipeline` |
| `refactor/` | переделка без изменения поведения | `refactor/cart-store` |
| `test/` | только тесты | `test/checkout-e2e` |

## Порядок работы над задачей

1. Взять задачу в ClickUp и перевести её в **in progress**.
2. Создать ветку от свежего `dev`:
   ```bash
   git switch dev
   git pull
   git switch -c feat/catalog-page
   ```
3. Делать коммиты (формат ниже), запушить ветку:
   ```bash
   git push -u origin feat/catalog-page
   ```
4. Открыть PR **в `dev`** (не в `main`). Заполнить шаблон: что сделано, ссылка на задачу, как проверить.
5. Дождаться зелёного CI и preview-ссылки от Vercel в PR.
6. Проверяющий (преподаватель) смотрит PR и ставит **Approve**. Без одобрения смержить нельзя.
7. Смержить PR кнопкой **Merge pull request** (merge commit). Ветка задачи после мержа остаётся в репозитории.
8. Перевести задачу в ClickUp в **complete** и оставить комментарий со ссылкой на PR.

Одна задача = одна ветка = один PR. Файлы разных задач в одном PR не смешиваем.

## Релиз

1. Изменения в `dev` проверены на staging.
2. PR `dev` → `main` с заголовком `release: <что вошло>`.
3. Approve и мерж этого PR — это и есть ручное подтверждение релиза. После мержа Vercel выкладывает production (см. [README](../README.md), раздел «Деплой и релизы»).

## Коммиты: Conventional Commits

```
<тип>(<область>): <что сделано>
```

- **Тип** — из таблицы выше, плюс `perf`, `style`, `build`, `revert`.
- **Область** — необязательно: пакет или фича, например `tokens`, `cart`, `web`.
- **Описание** — на английском, в повелительном наклонении, без точки в конце, до 100 символов вместе с типом.

```
feat(cart): persist cart between tabs
fix(catalog): keep filters after page reload
docs: add git flow
chore(deps): update vite to 8.4
```

Формат проверяет **commitlint** в хуке `commit-msg` (Husky). Коммит с неправильным заголовком не создастся. Перед коммитом хук `pre-commit` прогоняет ESLint, Stylelint и Prettier по изменённым файлам (lint-staged).

Если нужно объяснить «почему», пишем тело коммита после пустой строки.

## Pull request

- Шаблон подставляется автоматически: [.github/pull_request_template.md](../.github/pull_request_template.md).
- Заголовок PR — в том же формате, что коммит: `feat(catalog): catalog page layout`.
- В описании обязательно ID задачи ClickUp в формате `CU-<id>`, например `CU-1amhxucvuqv`.
- PR должен быть небольшим и про одно. Если задача большая, её лучше разбить в ClickUp.

**Способ мержа — только merge commit.** Все коммиты ветки сохраняются в истории, плюс коммит «Merge pull request #N». Squash и rebase отключены в настройках репозитория.

## Защита веток (настройка на GitHub)

Делается один раз владельцем репозитория в интерфейсе GitHub.

### 1. Оставить только merge commit

**Settings → General → Pull Requests:**
- ✅ Allow merge commits
- ⬜ Allow squash merging
- ⬜ Allow rebase merging
- ⬜ Automatically delete head branches (ветки задач после мержа не удаляем)

### 2. Добавить проверяющего

**Settings → Collaborators → Add people** — пригласить преподавателя. В личном репозитории выбирать роль не нужно: у collaborator уже есть права на запись и на Approve. Приглашение он должен принять (в списке будет «Collaborator», а не «Pending invite»). Без этого он не сможет одобрить PR, а свой PR автор одобрить не может.

### 3. Правило для `main` и `dev`

**Settings → Rules → Rulesets → New ruleset → New branch ruleset:**

- **Ruleset name:** `protect dev and main`
- **Enforcement status:** Active
- **Bypass list:** пусто (правила действуют и на владельца)
- **Target branches → Add target → Include by pattern:** `main`, затем ещё раз `dev`
- **Rules:**
  - ✅ Restrict deletions — ветку нельзя удалить
  - ✅ Block force pushes — нельзя переписать историю
  - ✅ Require a pull request before merging
    - Required approvals: **1**
    - ✅ Dismiss stale pull request approvals when new commits are pushed — после новых коммитов нужно одобрение заново
    - Allowed merge methods: только **Merge**
  - ✅ Require status checks to pass — включить **после** того, как CI (PR «ci/pipeline») смержен в `dev` и хотя бы раз отработал. Добавить проверку **`checks`**.

Нажать **Create**.

### Как проверить, что защита работает

```bash
git switch dev
git commit --allow-empty -m "test: direct push"
git push   # должно отклониться: "Changes must be made through a pull request"
git reset --hard origin/dev
```

# Architecture Decision Records

Здесь записаны архитектурные решения проекта: что выбрали, почему и от чего отказались.

| № | Решение | Статус |
|---|---|---|
| [0001](0001-framework-tanstack-start.md) | Фреймворк: TanStack Start + TypeScript | Принято |
| [0002](0002-styling-css-modules-and-tokens.md) | Стили: CSS Modules + дизайн-токены на CSS-переменных | Принято |
| [0003](0003-state-zustand-cart-and-data.md) | Состояние: Zustand для корзины, loaders роутов для данных | Принято |
| [0004](0004-testing-vitest-playwright.md) | Тесты: Vitest + Testing Library, Playwright, Lighthouse CI | Принято |
| [0005](0005-monorepo-pnpm-turborepo.md) | Монорепо: pnpm workspaces + Turborepo | Принято |
| [0007](0007-admin-tanstack-start-app.md) | Админка: своё приложение `apps/admin` на TanStack Start, отдельный проект Vercel | Принято |
| [0006](0006-tokens-demo-page.md) | Демонстрация токенов: страница `/dev/tokens`, без Storybook | Принято |

## Как писать ADR

- Один файл на одно решение: `NNNN-kebab-case-title.md`, номера идут по порядку.
- Структура: **Статус → Контекст → Решение → Альтернативы → Последствия**.
- Принятый ADR не переписывают. Если решение меняется, пишут новый ADR, а у старого ставят статус «Заменён ADR-NNNN».
- Статусы: Предложено, Принято, Отклонено, Заменён.

## Общий контекст проекта

- Интернет-магазин букетов Lover Flower, макет в Figma (ПК 1440, мобилка 320), разбор в [design-analysis.md](../design-analysis.md).
- Требования из плана: SEO, быстрая смена главных цветов (темизация), корзина с сохранением и синхронизацией между страницами, админка в `apps/admin` (Sprint 5), 100% unit/integration-покрытие критичных функций и E2E (Sprint 6), Lighthouse: Performance ≥75, остальные категории ≥90 на mobile и desktop.
- Бэкенда пока нет: в Sprint 2 будет слой данных с репозиториями и мок-БД, а реальный API подключится позже через тот же слой.

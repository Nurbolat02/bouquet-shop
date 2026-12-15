import { Link } from '@tanstack/react-router';

// Заглушка: вёрстка 404 — задача Sprint 5.
export function NotFoundPage() {
  return (
    <main>
      <h1>Страница не найдена</h1>
      <Link to="/">На главную</Link>
    </main>
  );
}

import { createFileRoute } from '@tanstack/react-router';

import { colorTokens } from '@bouquet/tokens';

// Заглушка: функции админки решаются в задаче «Решение по админке».
export const Route = createFileRoute('/')({
  component: AdminHomePage,
});

function AdminHomePage() {
  return (
    <main>
      <h1>Админка</h1>
      <p>Цветовые токены темы: {colorTokens.join(', ')}</p>
    </main>
  );
}

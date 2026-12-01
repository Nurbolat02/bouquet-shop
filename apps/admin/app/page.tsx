import { colorTokens } from '@bouquet/tokens';

// Заглушка: стек и функции админки решаются в задаче «Решение по админке».
export default function AdminHomePage() {
  return (
    <main>
      <h1>Админка</h1>
      <p>Цветовые токены темы: {colorTokens.join(', ')}</p>
    </main>
  );
}

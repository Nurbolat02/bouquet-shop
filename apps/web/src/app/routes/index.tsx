import { createFileRoute } from '@tanstack/react-router';

import { HomePage } from '@/pages/home';

// Файл роута тонкий: только URL, метаданные и загрузка данных. Сама страница — в слое pages.
export const Route = createFileRoute('/')({
  component: HomePage,
});

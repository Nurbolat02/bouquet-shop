import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { render, screen } from '@testing-library/react';

import type { ReactElement } from 'react';

// Рендерит компонент внутри роутера в памяти: без него <Link> из TanStack Router падает.
// Роутер монтирует корневой маршрут асинхронно, поэтому функция ждёт появления разметки.
export async function renderWithRouter(ui: ReactElement) {
  const rootRoute = createRootRoute({
    component: () => <div data-testid="router-root">{ui}</div>,
  });
  const router = createRouter({
    routeTree: rootRoute,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  const result = render(<RouterProvider router={router} />);
  await screen.findByTestId('router-root');
  return result;
}

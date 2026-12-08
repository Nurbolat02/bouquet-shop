// Общие настройки Vitest. Пакеты подмешивают их через mergeConfig.
import { defineConfig } from 'vitest/config';

export const baseVitestConfig = defineConfig({
  test: {
    passWithNoTests: true,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.{test,spec}.{ts,tsx}',
        'src/**/index.ts',
        // Обвязка роутера приложений (роуты, router, сгенерированный routeTree.gen.ts):
        // её проверяют E2E-тесты Playwright, а не unit-тесты (ADR-0004).
        'src/app/**',
      ],
      // Общий стартовый порог для всего кода (ADR-0004). Поднимаем по мере роста тестов.
      thresholds: {
        lines: 50,
        functions: 50,
        branches: 50,
        statements: 50,
      },
      // Для критических модулей порог 100%, задаётся в конфиге пакета, когда модуль появится:
      //   coverage: { thresholds: { 'src/entities/cart/**': { lines: 100, functions: 100, branches: 100, statements: 100 } } }
      // CI запускает `pnpm test:coverage`: если покрытие ниже порога, шаг падает и PR не мержится.
    },
  },
});

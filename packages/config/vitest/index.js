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
      exclude: ['src/**/*.{test,spec}.{ts,tsx}', 'src/**/index.ts'],
      // Порог задаётся только для критических модулей (ADR-0004), в конфиге пакета:
      //   coverage: { thresholds: { 'src/entities/cart/**': { lines: 100, functions: 100, branches: 100, statements: 100 } } }
      // CI запускает `pnpm test:coverage`: если покрытие ниже порога, шаг падает и PR не мержится.
    },
  },
});

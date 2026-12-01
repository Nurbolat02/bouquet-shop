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
    },
  },
});

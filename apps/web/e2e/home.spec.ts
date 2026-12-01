import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('главная открывается и не имеет нарушений доступности', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});

import { expect, test } from '@playwright/test';

// Все страницы магазина открываются по прямому адресу (SSR, ответ 200) и показывают свой заголовок.
const PAGES = [
  { path: '/catalog', heading: 'Каталог букетов' },
  { path: '/catalog/rose-bouquet', heading: 'Карточка товара' },
  { path: '/checkout', heading: 'Оформление заказа' },
  { path: '/checkout/success', heading: 'Оплата прошла успешно' },
  { path: '/checkout/error', heading: 'Ошибка платежа' },
  { path: '/delivery', heading: 'Доставка и оплата' },
  { path: '/about', heading: 'О нас' },
  { path: '/contacts', heading: 'Контакты' },
  { path: '/faq', heading: 'FAQ' },
  { path: '/corporate', heading: 'Корпоративным клиентам' },
  { path: '/search', heading: 'Поиск' },
];

for (const { path, heading } of PAGES) {
  test(`${path} открывается по прямому адресу`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
  });
}

for (const path of ['/no-such-page', '/catalog/Not-A-Slug', '/catalog/a/b']) {
  test(`${path} отдаёт 404`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Страница не найдена');
  });
}

test('с 404 можно вернуться на главную', async ({ page }) => {
  await page.goto('/no-such-page');
  await page.getByRole('link', { name: 'На главную' }).click();
  await expect(page).toHaveURL('/');
});

test('временное меню ведёт на все страницы', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Временная навигация' });

  for (const { path, heading } of PAGES) {
    await nav.locator(`a[href="${path}"]`).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
  }
});

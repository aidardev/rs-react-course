import { expect, test } from '@playwright/test';

import { mockProductsApi } from './mocks/products';
import { ShopPage } from './pages/shop.page';

test.describe('Theme', () => {
  test.beforeEach(async ({ page }) => {
    await mockProductsApi(page);
  });

  test('toggles the theme and restores it after reload', async ({ page }) => {
    const shop = new ShopPage(page);

    await shop.goto();
    await expect(shop.root).toHaveAttribute('data-theme', 'light');

    await shop.themeToggle.click();
    await expect(shop.root).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(shop.root).toHaveAttribute('data-theme', 'dark');

    await shop.themeToggle.click();
    await expect(shop.root).toHaveAttribute('data-theme', 'light');
  });
});

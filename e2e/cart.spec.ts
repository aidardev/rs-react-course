import { expect, test } from '@playwright/test';

import { mockProductsApi } from './mocks/products';
import { ShopPage } from './pages/shop.page';

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await mockProductsApi(page);
  });

  test('adds the selected product to the cart', async ({ page }) => {
    const shop = new ShopPage(page);

    await shop.goto();
    await shop.addProduct('Mug');
    await expect(shop.cartButton).toHaveAccessibleName('Cart (1), $12.50');
    await shop.cartButton.click();

    await expect(shop.cart).toBeVisible();
    await expect(shop.getCartItem('Mug')).toBeVisible();
    await expect(shop.getCartItem('Plate')).not.toBeVisible();
    await expect(shop.getQuantity('Mug')).toHaveText('1');
  });

  test('updates the quantity and total in both directions', async ({ page }) => {
    const shop = new ShopPage(page);

    await shop.goto();
    await shop.addProduct('Mug');
    await shop.cartButton.click();
    await shop.getIncreaseButton('Mug').click();

    await expect(shop.getQuantity('Mug')).toHaveText('2');
    await expect(shop.cartTotal).toHaveText('$25.00');

    await shop.getDecreaseButton('Mug').click();

    await expect(shop.getQuantity('Mug')).toHaveText('1');
    await expect(shop.getDecreaseButton('Mug')).toBeDisabled();
    await expect(shop.cartTotal).toHaveText('$12.50');
  });

  test('removes only the selected product', async ({ page }) => {
    const shop = new ShopPage(page);

    await shop.goto();
    await shop.addProduct('Mug');
    await shop.addProduct('Plate');
    await shop.cartButton.click();

    await expect(shop.cartTotal).toHaveText('$17.50');
    await shop.getRemoveButton('Mug').click();

    await expect(shop.getCartItem('Mug')).not.toBeVisible();
    await expect(shop.getCartItem('Plate')).toBeVisible();
    await expect(shop.cartTotal).toHaveText('$5.00');

    await shop.closeCartButton.click();
    await expect(shop.cart).toBeHidden();
    await expect(shop.cartButton).toHaveAccessibleName('Cart (1), $5.00');
  });

  test('keeps the cart when navigating to About', async ({ page }) => {
    const shop = new ShopPage(page);

    await shop.goto();
    await shop.addProduct('Mug');
    await shop.aboutLink.click();

    await expect(page).toHaveURL(/\/about\/?$/u);
    await shop.cartButton.click();
    await expect(shop.getCartItem('Mug')).toBeVisible();
    await expect(shop.getQuantity('Mug')).toHaveText('1');
  });

  test('restores the saved quantity after reload', async ({ page }) => {
    const shop = new ShopPage(page);

    await shop.goto();
    await shop.addProduct('Mug');
    await shop.cartButton.click();
    await shop.getIncreaseButton('Mug').click();
    await expect(shop.getQuantity('Mug')).toHaveText('2');

    await page.reload();
    await expect(shop.cartButton).toHaveAccessibleName('Cart (2), $25.00');
    await shop.cartButton.click();

    await expect(shop.getQuantity('Mug')).toHaveText('2');
    await expect(shop.cartTotal).toHaveText('$25.00');
  });
});

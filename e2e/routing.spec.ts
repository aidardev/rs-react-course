import { test, expect } from '@playwright/test';
import { mockCharactersApi } from './mocks/characters';

test('renders a 404 page and allows returning to the catalog', async ({ page }) => {
  await mockCharactersApi(page);

  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: '404' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to characters' }).click();

  await expect(page).toHaveURL(/\?page=1$/u);

  await expect(page.getByRole('heading', { level: 1, name: /characters/iu })).toBeVisible();
});

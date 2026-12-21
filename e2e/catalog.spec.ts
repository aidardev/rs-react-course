import { test, expect } from '@playwright/test';
import { CatalogPage } from './pages/catalog.page';
import { mockCharactersApi } from './mocks/characters';

test.describe('Catalog', () => {
  test.beforeEach(async ({ page }) => {
    await mockCharactersApi(page);
  });

  test('navigates between catalog pages', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.goto();

    await expect(page).toHaveURL(/\?page=1$/u);
    await expect(catalog.getCharacter('Rick Sanchez')).toBeVisible();

    await catalog.nextPageLink.click();

    await expect(page).toHaveURL(/\?page=2$/u);
    await expect(catalog.getCharacter('Rick Sanchez')).not.toBeVisible();
    await expect(catalog.getCharacter('Morty Smith')).toBeVisible();

    await catalog.previousPageLink.click();

    await expect(page).toHaveURL(/\?page=1$/u);
    await expect(catalog.getCharacter('Rick Sanchez')).toBeVisible();
  });

  test('filters characters and resets pagination', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.goto();
    await catalog.nextPageLink.click();

    await expect(catalog.getCharacter('Morty Smith')).toBeVisible();

    await catalog.searchInput.fill('rick');

    await expect(page).toHaveURL((url) => {
      return url.searchParams.get('page') === '1' && url.searchParams.get('search') === 'rick';
    });

    await expect(catalog.getCharacter('Rick Sanchez')).toBeVisible();
    await expect(catalog.getCharacter('Morty Smith')).not.toBeVisible();
    await expect(catalog.getCharacter('Summer Smith')).not.toBeVisible();
  });

  test('opens and closes character details', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.goto();
    await catalog.nextPageLink.click();

    await catalog.getCharacter('Morty Smith').click();

    await expect(page).toHaveURL(/\/character\/2\?page=2$/u);
    await expect(catalog.details).toBeVisible();
    await expect(catalog.details.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
    await expect(catalog.getCharacter('Morty Smith')).toBeVisible();

    await catalog.closeDetailsButton.click();

    await expect(catalog.details).not.toBeVisible();
    await expect(page).toHaveURL(/\?page=2$/u);
  });
});

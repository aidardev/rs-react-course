import type { Page } from '@playwright/test';
import {
  rick,
  morty,
  firstPageCharactersResponse,
  rickCharactersResponse,
  mortyCharactersResponse,
} from '../../src/test/fixtures/characters';

const API_URL = 'https://rickandmortyapi.com/api';

export async function mockCharactersApi(page: Page) {
  await page.route(`${API_URL}/character?*`, async (route) => {
    const url = new URL(route.request().url());

    const pageNumber = url.searchParams.get('page');
    const search = url.searchParams.get('name');

    if (search === 'rick' && pageNumber === '1') {
      await route.fulfill({ json: rickCharactersResponse });
      return;
    }

    if (!search && pageNumber === '1') {
      await route.fulfill({ json: firstPageCharactersResponse });
      return;
    }

    if (!search && pageNumber === '2') {
      await route.fulfill({ json: mortyCharactersResponse });
      return;
    }

    await route.fulfill({
      status: 404,
      json: { error: 'Character not found' },
    });
  });

  await page.route(`${API_URL}/character/1`, async (route) => {
    await route.fulfill({ json: rick });
  });

  await page.route(`${API_URL}/character/2`, async (route) => {
    await route.fulfill({ json: morty });
  });
}

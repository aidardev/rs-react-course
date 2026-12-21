import type { Locator, Page } from '@playwright/test';

export class CatalogPage {
  readonly page: Page;
  readonly characterList: Locator;
  readonly previousPageLink: Locator;
  readonly nextPageLink: Locator;
  readonly searchInput: Locator;
  readonly details: Locator;
  readonly closeDetailsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.characterList = page.getByRole('list', { name: 'Characters' });
    this.nextPageLink = page.getByRole('link', {
      name: 'Next page',
    });
    this.previousPageLink = page.getByRole('link', {
      name: 'Previous page',
    });
    this.searchInput = page.getByRole('searchbox', {
      name: 'Search by name',
    });
    this.details = page.getByRole('dialog', {
      name: 'Character details',
    });
    this.closeDetailsButton = this.details.getByRole('button', {
      name: 'Close details',
    });
  }

  async goto() {
    await this.page.goto('/');
  }

  getCharacter(name: string): Locator {
    return this.characterList.getByRole('heading', {
      name,
      exact: true,
    });
  }
}

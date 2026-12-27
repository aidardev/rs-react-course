import type { Locator, Page } from '@playwright/test';

export class ShopPage {
  readonly page: Page;
  readonly root: Locator;
  readonly aboutLink: Locator;
  readonly themeToggle: Locator;
  readonly cartButton: Locator;
  readonly cart: Locator;
  readonly cartTotal: Locator;
  readonly closeCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.locator('html');
    this.aboutLink = page.getByRole('link', { name: 'About', exact: true });
    this.themeToggle = page.getByRole('button', { name: /^Switch to (dark|light) theme$/u });
    this.cartButton = page.getByRole('button', { name: /^Cart \(/u });
    this.cart = page.getByRole('dialog', { name: /^Your cart/u });
    this.cartTotal = this.cart.locator('strong');
    this.closeCartButton = this.cart.getByRole('button', { name: 'Close cart' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async addProduct(name: string) {
    await this.page.getByRole('button', { name: `Add to cart — ${name}`, exact: true }).click();
  }

  getCartItem(name: string): Locator {
    return this.cart.getByRole('heading', { name, exact: true });
  }

  getQuantity(name: string): Locator {
    return this.cart.getByRole('group', { name: `Quantity of ${name}`, exact: true });
  }

  getIncreaseButton(name: string): Locator {
    return this.cart.getByRole('button', { name: `Increase quantity of ${name}`, exact: true });
  }

  getDecreaseButton(name: string): Locator {
    return this.cart.getByRole('button', { name: `Decrease quantity of ${name}`, exact: true });
  }

  getRemoveButton(name: string): Locator {
    return this.cart.getByRole('button', { name: `Remove ${name}`, exact: true });
  }
}

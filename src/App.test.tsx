import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { App } from './App';
import { ThemeProvider } from './context/theme/theme-provider';
import { STORAGE_THEME_KEY } from './context/theme/theme-storage';
import cartReducer from './features/cart/cart-slice';
import productsReducer from './features/products/products-slice';
import { fetchAllProducts } from './services/products';
import { createProduct } from './test/create-product';

vi.mock('./services/products');

const fetchMock = vi.mocked(fetchAllProducts);
const catalogHeading = { name: /all products\s*\(1\)/iu };

function renderApp() {
  const user = userEvent.setup();
  const store = configureStore({
    reducer: { cart: cartReducer, products: productsReducer },
  });

  render(
    <Provider store={store}>
      <ThemeProvider>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </ThemeProvider>
    </Provider>,
  );

  return user;
}

afterEach(() => {
  fetchMock.mockReset();
  localStorage.removeItem(STORAGE_THEME_KEY);
  delete document.documentElement.dataset.theme;
});

describe('App', () => {
  it('shows products after retrying a failed request', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce([createProduct()]);
    const user = renderApp();

    expect(await screen.findByText('Could not load products.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('heading', catalogHeading)).toBeInTheDocument();
    expect(screen.queryByText('Could not load products.')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
  });

  it('keeps the previous catalog visible when a refresh fails', async () => {
    fetchMock.mockResolvedValueOnce([createProduct()]).mockRejectedValueOnce(new Error('Offline'));
    const user = renderApp();

    const refresh = await screen.findByRole('button', { name: 'Refresh' });
    await user.click(refresh);

    expect(
      await screen.findByText('Could not update products. Showing previous results.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', catalogHeading)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
  });
});

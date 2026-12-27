import { configureStore } from '@reduxjs/toolkit';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';

import cartReducer from '@/features/cart/cart-slice';
import productsReducer from '@/features/products/products-slice';
import { createProduct } from '@/test/create-product';
import { createState } from '@/test/create-state';

import { CartList } from './cart-list';

function renderCart() {
  const user = userEvent.setup();
  const store = configureStore({
    reducer: { products: productsReducer, cart: cartReducer },
    preloadedState: createState(
      [
        { productId: 7, quantity: 1 },
        { productId: 42, quantity: 2 },
      ],
      [createProduct({ id: 7, title: 'Plate' }), createProduct({ id: 42, title: 'Mug' })],
    ),
  });

  render(
    <Provider store={store}>
      <CartList />
    </Provider>,
  );

  return user;
}

describe('CartList', () => {
  it('updates only the selected item after a quantity change', async () => {
    const user = renderCart();

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Mug' }));

    const mug = screen.getByRole('group', { name: 'Quantity of Mug' });
    const plate = screen.getByRole('group', { name: 'Quantity of Plate' });
    expect(within(mug).getByText('3')).toBeInTheDocument();
    expect(within(plate).getByText('1')).toBeInTheDocument();
  });

  it('removes items individually until the cart is empty', async () => {
    const user = renderCart();

    await user.click(screen.getByRole('button', { name: 'Remove Mug' }));
    expect(screen.queryByRole('heading', { name: 'Mug' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Plate' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove Plate' }));
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});

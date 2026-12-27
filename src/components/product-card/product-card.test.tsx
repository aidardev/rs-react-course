import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createProduct } from '@/test/create-product';

import { ProductCard } from './product-card';

function renderCard() {
  vi.useFakeTimers();
  const product = createProduct({ id: 42, title: 'Mug' });
  const onAddToCart = vi.fn<() => void>();

  render(
    <ul>
      <ProductCard
        id={product.id}
        title={product.title}
        category={product.category}
        price="$10.00"
        src={product.image}
        alt={product.title}
        onAddToCart={onAddToCart}
      />
    </ul>,
  );

  const button = screen.getByRole('button', { name: 'Add to cart — Mug' });
  return { button, onAddToCart };
}

function advanceTime(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('ProductCard', () => {
  it('adds the selected product and confirms the action for two seconds', () => {
    const { button, onAddToCart } = renderCard();

    fireEvent.click(button);

    expect(onAddToCart).toHaveBeenCalledTimes(1);
    expect(onAddToCart).toHaveBeenCalledWith(42);
    expect(button).toHaveAccessibleName('Added — Mug');

    advanceTime(2000);
    expect(button).toHaveAccessibleName('Add to cart — Mug');
  });

  it('restarts the confirmation timer on the next click', () => {
    const { button, onAddToCart } = renderCard();

    fireEvent.click(button);
    advanceTime(1000);
    fireEvent.click(button);
    advanceTime(1000);

    expect(onAddToCart).toHaveBeenCalledTimes(2);
    expect(button).toHaveAccessibleName('Added — Mug');

    advanceTime(1000);
    expect(button).toHaveAccessibleName('Add to cart — Mug');
  });
});

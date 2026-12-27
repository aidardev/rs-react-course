import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { createProduct } from '@/test/create-product';

import { Catalog } from './catalog';

describe('Catalog', () => {
  it('shows the empty result only after loading finishes', () => {
    const props = {
      products: [],
      onRefresh: vi.fn<() => void>(),
      onAddToCart: vi.fn<() => void>(),
    };
    const { rerender } = render(<Catalog {...props} status="loading" />);

    expect(screen.queryByText('No products found.')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Loading…' })).toBeDisabled();

    rerender(<Catalog {...props} status="success" />);
    expect(screen.getByText('No products found.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeEnabled();
  });

  it('keeps existing products visible and blocks another refresh while updating', () => {
    render(
      <Catalog
        products={[createProduct({ title: 'Mug' })]}
        status="loading"
        onRefresh={vi.fn<() => void>()}
        onAddToCart={vi.fn<() => void>()}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Mug' })).toBeInTheDocument();
    expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('button', { name: 'Updating…' })).toBeDisabled();
  });
});

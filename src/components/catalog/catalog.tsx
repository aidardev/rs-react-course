import type { RequestState } from '@/features/products/products-slice';
import type { Product, ProductId } from '@/types/product';
import { formatPrice } from '@/utils/format-price';

import { ProductCard } from '../product-card/product-card';
import { ProductSkeleton } from '../product-skeleton/product-skeleton';

import styles from './catalog.module.css';
import shared from '@/styles/shared.module.css';

interface CatalogProps {
  products: Product[];
  status: RequestState['status'];
  onRefresh: () => void;
  onAddToCart: (id: ProductId) => void;
}

const skeletons = Array.from({ length: 12 }, (_, index) => <ProductSkeleton key={index} />);

export function Catalog({ products, status, onRefresh, onAddToCart }: CatalogProps) {
  const busy = status === 'idle' || status === 'loading';
  const count = products.length;
  const hasProducts = count > 0;

  let label = 'Refresh';
  if (busy) label = hasProducts ? 'Updating…' : 'Loading…';
  if (status === 'error') label = 'Try again';

  return (
    <section aria-labelledby="products-heading">
      <div className={styles.header}>
        <h1 className={`${shared.heading} ${styles.heading}`} id="products-heading">
          All products
          {(hasProducts || status === 'success') && (
            <span className={`${shared.count} ${styles.count}`}>({count})</span>
          )}
        </h1>
        <button type="button" className={styles.refresh} disabled={busy} onClick={onRefresh}>
          {label}
        </button>
      </div>

      {status === 'error' && (
        <p role="alert" className={styles.message}>
          {hasProducts
            ? 'Could not update products. Showing previous results.'
            : 'Could not load products.'}
        </p>
      )}

      {status === 'success' && !hasProducts && (
        <output className={styles.message}>No products found.</output>
      )}

      {(hasProducts || busy) && (
        <ul className={styles.grid} aria-busy={busy}>
          {hasProducts
            ? products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  src={product.image}
                  title={product.title}
                  category={product.category}
                  price={formatPrice(product.price)}
                  size={product.category === 'jewelery' ? 'small' : undefined}
                  loading={index < 4 ? 'eager' : 'lazy'}
                  alt={product.title}
                  onAddToCart={onAddToCart}
                />
              ))
            : skeletons}
        </ul>
      )}
    </section>
  );
}

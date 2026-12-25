import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Catalog } from '@/components/catalog/catalog';
import { ProductCard } from '@/components/product-card/product-card';
import { addItem } from '@/features/cart/cart-slice';
import { selectProducts } from '@/features/products/products-selectors';
import type { ProductId } from '@/types/product';
import { formatPrice } from '@/utils/format-price';

export function HomePage() {
  const products = useAppSelector(selectProducts);
  const dispatch = useAppDispatch();

  function handleAddToCart(id: ProductId) {
    dispatch(addItem(id));
  }

  return (
    <Catalog count={`(${products.length})`}>
      {products.map((product, index) => (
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
          onAddToCart={handleAddToCart}
        />
      ))}
    </Catalog>
  );
}

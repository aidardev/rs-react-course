import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Catalog } from '@/components/catalog/catalog';
import { addItem } from '@/features/cart/cart-slice';
import { selectProducts, selectProductsRequest } from '@/features/products/products-selectors';
import { fetchProducts } from '@/features/products/products-slice';
import type { ProductId } from '@/types/product';

export function HomePage() {
  const products = useAppSelector(selectProducts);
  const request = useAppSelector(selectProductsRequest);
  const dispatch = useAppDispatch();

  function handleAddToCart(id: ProductId) {
    dispatch(addItem(id));
  }

  function handleRefresh() {
    dispatch(fetchProducts());
  }

  return (
    <Catalog
      products={products}
      status={request.status}
      onRefresh={handleRefresh}
      onAddToCart={handleAddToCart}
    />
  );
}

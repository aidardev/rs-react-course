import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectCartItemsWithProducts } from '@/features/cart/cart-selectors';
import { removeItem, setQuantity } from '@/features/cart/cart-slice';
import type { ProductId } from '@/types/product';
import { formatPrice } from '@/utils/format-price';

import { CartItem } from '../cart-item/cart-item';
import { EmptyCart } from '../empty-cart/empty-cart';

export function CartList() {
  const items = useAppSelector(selectCartItemsWithProducts);
  const dispatch = useAppDispatch();

  function handleRemove(id: ProductId) {
    dispatch(removeItem(id));
  }

  function handleQuantityChange(id: ProductId, quantity: number) {
    dispatch(
      setQuantity({
        productId: id,
        quantity,
      }),
    );
  }

  return items.length > 0 ? (
    <ul>
      {items.map(({ product, quantity }) => (
        <CartItem
          id={product.id}
          name={product.title}
          price={formatPrice(product.price)}
          quantity={quantity}
          src={product.image}
          key={product.id}
          onRemove={handleRemove}
          onQuantityChange={handleQuantityChange}
        />
      ))}
    </ul>
  ) : (
    <EmptyCart />
  );
}

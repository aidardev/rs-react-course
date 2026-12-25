import type { ProductId } from '@/types/product';

import { Button } from '../button/button';
import { Icon } from '../icon/icon';
import { ProductPhoto } from '../product-photo/product-photo';
import { Quantity } from '../quantity/quantity';

import styles from './cart-item.module.css';
import shared from '@/styles/shared.module.css';

interface CartItemProps {
  id: ProductId;
  src: string;
  size?: 'small';
  name: string;
  price: string;
  quantity: number;
  onRemove: (id: ProductId) => void;
  onQuantityChange: (id: ProductId, quantity: number) => void;
}

export function CartItem({
  id,
  src,
  size,
  name,
  price,
  quantity,
  onRemove,
  onQuantityChange,
}: CartItemProps) {
  return (
    <li className={styles.root}>
      <ProductPhoto layout="cart" src={src} size={size} />
      <div className={styles.details}>
        <h3 className={`${shared.productTitle} ${styles.title}`}>{name}</h3>
        <p className={styles.price}>{price}</p>
        <Quantity
          name={name}
          value={quantity}
          onChange={(newQuantity) => onQuantityChange(id, newQuantity)}
        />
      </div>
      <Button className={styles.remove} aria-label={'Remove ' + name} onClick={() => onRemove(id)}>
        <Icon name="trash" />
      </Button>
    </li>
  );
}

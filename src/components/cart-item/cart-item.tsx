import { Button } from '../button/button';
import { Icon } from '../icon/icon';
import { ProductPhoto } from '../product-photo/product-photo';
import { Quantity } from '../quantity/quantity';

import styles from './cart-item.module.css';
import shared from '@/styles/shared.module.css';

interface CartItemProps {
  src: string;
  size?: 'small';
  name: string;
  price: string;
  quantity: number;
  decreaseDisabled?: boolean;
}

export function CartItem({ src, size, name, price, quantity, decreaseDisabled }: CartItemProps) {
  return (
    <li className={styles.root}>
      <ProductPhoto layout="cart" src={src} size={size} />
      <div className={styles.details}>
        <h3 className={`${shared.productTitle} ${styles.title}`}>{name}</h3>
        <p className={styles.price}>{price}</p>
        <Quantity name={name} value={quantity} decreaseDisabled={decreaseDisabled} />
      </div>
      <Button className={styles.remove} aria-label={'Remove ' + name}>
        <Icon name="trash" />
      </Button>
    </li>
  );
}

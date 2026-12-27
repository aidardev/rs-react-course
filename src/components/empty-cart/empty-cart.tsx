import { Icon } from '../icon/icon';

import styles from './empty-cart.module.css';

export function EmptyCart() {
  return (
    <div className={styles.root}>
      <Icon name="bag" />
      <h3 className={styles.title}>Your cart is empty</h3>
      <p>Add something you like from the shop.</p>
    </div>
  );
}

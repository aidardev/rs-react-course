import type { ReactNode, Ref } from 'react';

import { Button } from '../button/button';
import { Icon } from '../icon/icon';

import styles from './cart.module.css';
import shared from '@/styles/shared.module.css';

interface CartProps {
  ref: Ref<HTMLDialogElement>;
  children: ReactNode;
  count?: number;
  total: string | null;
}

export function Cart({ ref, children, count = 0, total = '$0.00' }: CartProps) {
  const quantityLabel = count === 1 ? '1 item' : `${count} items`;

  return (
    <dialog
      ref={ref}
      className={styles.root}
      id="cart"
      aria-labelledby="cart-heading"
      closedby="any"
    >
      <div className={styles.header}>
        <h2 className={`${shared.heading} ${styles.title}`} id="cart-heading">
          Your cart <span className={shared.count}>({count})</span>
        </h2>
        <form method="dialog">
          <Button type="submit" aria-label="Close cart">
            <Icon name="close" />
          </Button>
        </form>
      </div>
      <div className={styles.body}>{children}</div>
      <div className={styles.summary} aria-live="polite" aria-atomic="true">
        <span>Total ({quantityLabel})</span>
        <strong className={styles.total}>{total}</strong>
      </div>
    </dialog>
  );
}

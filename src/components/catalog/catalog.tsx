import type { ReactNode } from 'react';

import styles from './catalog.module.css';
import shared from '@/styles/shared.module.css';

export function RetryButton() {
  return (
    <button className={styles.retry} type="button">
      Try again
    </button>
  );
}

interface CatalogProps {
  children?: ReactNode;
  count?: string;
  busy?: boolean;
  message?: string;
  retry?: ReactNode;
}

export function Catalog({ children, count, busy = false, message, retry }: CatalogProps) {
  return (
    <section aria-labelledby="products-heading">
      <h1 className={`${shared.heading} ${styles.heading}`} id="products-heading">
        All products <span className={`${shared.count} ${styles.count}`}>{count}</span>
      </h1>
      <ul className={styles.grid} aria-busy={busy}>
        {children}
      </ul>
      <div className={styles.status}>
        <output className={styles.message}>{message}</output>
        {retry}
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';

import styles from './catalog.module.css';
import shared from '@/styles/shared.module.css';

interface CatalogProps {
  children?: ReactNode;
  count?: string;
  busy?: boolean;
  message?: string;
  onRetry?: () => void;
}

export function Catalog({ children, count, busy = false, message, onRetry }: CatalogProps) {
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
        {onRetry && (
          <button className={styles.retry} type="button" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    </section>
  );
}

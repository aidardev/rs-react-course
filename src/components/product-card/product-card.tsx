import type { ProductId } from '@/types/product';

import { Button } from '../button/button';
import { Icon } from '../icon/icon';
import { ProductPhoto } from '../product-photo/product-photo';

import styles from './product-card.module.css';
import shared from '@/styles/shared.module.css';

interface ProductCardProps {
  id: ProductId;
  src: string;
  alt: string;
  size?: 'small';
  loading?: 'lazy' | 'eager';
  category: string;
  title: string;
  price: string;
  added?: boolean;
  icon?: 'plus' | 'check';
  label?: string;
  onAddToCart: (id: ProductId) => void;
}

export function ProductCard({
  id,
  src,
  alt,
  size,
  loading = 'lazy',
  category,
  title,
  price,
  added,
  icon = 'plus',
  label = 'Add to cart',
  onAddToCart,
}: ProductCardProps) {
  return (
    <li className={styles.root}>
      <ProductPhoto src={src} alt={alt} size={size} loading={loading} />
      <p className={styles.category}>{category}</p>
      <h2 className={`${shared.productTitle} ${styles.title}`}>{title}</h2>
      <div className={styles.bottom}>
        <span className={styles.price}>${price}</span>
        <Button
          variant="add"
          data-added={added}
          aria-label={label + ' — ' + title}
          onClick={() => onAddToCart(id)}
        >
          <Icon name={icon} size="small" />
          <span>{label}</span>
        </Button>
      </div>
    </li>
  );
}

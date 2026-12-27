import { useEffect, useRef, useState } from 'react';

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
  onAddToCart,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const icon = added ? 'check' : 'plus';
  const label = added ? 'Added' : 'Add to cart';

  function handleAddToCart(productId: ProductId) {
    onAddToCart(productId);
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    setAdded(true);
    timerRef.current = setTimeout(() => {
      setAdded(false);
    }, 2000);
  }

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <li className={styles.root}>
      <ProductPhoto src={src} alt={alt} size={size} loading={loading} />
      <p className={styles.category}>{category}</p>
      <h2 className={`${shared.productTitle} ${styles.title}`}>{title}</h2>
      <div className={styles.bottom}>
        <span className={styles.price}>{price}</span>
        <Button
          variant="add"
          data-added={added}
          aria-label={label + ' — ' + title}
          onClick={() => handleAddToCart(id)}
        >
          <Icon name={icon} size="small" />
          <span>{label}</span>
        </Button>
      </div>
    </li>
  );
}

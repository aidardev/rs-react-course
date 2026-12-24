import styles from './product-photo.module.css';

export function ProductSkeleton() {
  return <li className={styles.skeleton} aria-hidden="true" />;
}

interface ProductPhotoProps {
  src: string;
  alt?: string;
  size?: 'small';
  layout?: 'card' | 'cart';
  loading?: 'lazy' | 'eager';
}

export function ProductPhoto({ src, alt = '', size, layout = 'card', loading }: ProductPhotoProps) {
  return (
    <div className={styles.root} data-layout={layout}>
      <img className={styles.image} src={src} alt={alt} data-size={size} loading={loading} />
    </div>
  );
}

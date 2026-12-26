import styles from './product-skeleton.module.css';

export function ProductSkeleton() {
  return (
    <li className={styles.root} aria-hidden="true">
      <div className={styles.photo} />
      <div className={styles.category} />
      <div className={styles.title} />
      <div className={styles.line} />
      <div className={styles.bottom}>
        <div className={styles.price} />
        <div className={styles.button} />
      </div>
    </li>
  );
}

import styles from './header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Weather</h1>
    </header>
  );
}

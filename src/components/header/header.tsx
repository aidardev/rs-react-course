import { Link, NavLink, useMatch } from 'react-router';
import styles from './header.module.css';
import wordmark from '@/assets/wordmark.svg';

export function Header() {
  const catalogMatch = useMatch('/');
  const detailsMatch = useMatch('/character/:id');

  const isCatalogActive = Boolean(catalogMatch || detailsMatch);

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <Link className={styles.home} to="/">
          <img
            className={styles.logo}
            src={wordmark}
            alt="Rick and Morty home"
            width={164}
            height={50}
          />
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <Link className={styles.link} to="/" aria-current={isCatalogActive ? 'page' : undefined}>
            Characters
          </Link>
          <NavLink className={styles.link} to="/about">
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

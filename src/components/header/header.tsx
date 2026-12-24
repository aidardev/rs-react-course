import { Link, NavLink } from 'react-router';

import mark from '@/assets/icons/mark.svg';

import { Button } from '../button/button';
import { Icon } from '../icon/icon';

import styles from './header.module.css';
import shared from '@/styles/shared.module.css';

type HeaderProps = {
  count?: number;
  total?: string;
  themeLabel?: string;
  onOpenCart: () => void;
};

export function Header({
  count = 0,
  total = '$0.00',
  themeLabel = 'Switch to dark theme',
  onOpenCart,
}: HeaderProps) {
  return (
    <header className={styles.root}>
      <div className={`${shared.container} ${styles.inner}`}>
        <Link className={styles.brand} to="/" aria-label="Minishop home">
          <img className={styles.mark} src={mark} alt="" width="36" height="36" />
          <span className={styles.name}>minishop</span>
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <NavLink className={styles.link} to="/">
            Shop
          </NavLink>
          <NavLink className={styles.link} to="/about">
            About
          </NavLink>
        </nav>
        <div className={styles.actions}>
          <Button className={styles.theme} aria-label={themeLabel}>
            <Icon name="moon" />
            <Icon name="sun" />
          </Button>
          <button
            className={styles.cart}
            type="button"
            aria-label={'Cart (' + count + '), ' + total}
            aria-haspopup="dialog"
            aria-controls="cart"
            onClick={onOpenCart}
          >
            <Icon name="bag" />
            <span className={styles.count}>{count}</span>
            <span className={styles.total}>{total}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

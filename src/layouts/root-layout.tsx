import { useRef } from 'react';
import { Outlet } from 'react-router';

import { useAppSelector } from '@/app/hooks';
import { CartList } from '@/components/cart-list/cart-list';
import { Cart } from '@/components/cart/cart';
import { Garland } from '@/components/garland/garland';
import { Header } from '@/components/header/header';
import { IconSprite } from '@/components/icon/icon';
import { selectCartTotalPrice, selectCartTotalQuantity } from '@/features/cart/cart-selectors';
import { formatPrice } from '@/utils/format-price';

import shared from '../styles/shared.module.css';
import styles from './root-layout.module.css';

export function RootLayout() {
  const cartRef = useRef<HTMLDialogElement>(null);

  const count = useAppSelector(selectCartTotalQuantity);
  const total = formatPrice(useAppSelector(selectCartTotalPrice));

  function openCart() {
    cartRef.current?.showModal();
  }

  return (
    <>
      <IconSprite />
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <Header count={count} onOpenCart={openCart} total={total} />
      <Garland />
      <main className={`${shared.container} ${styles.main}`} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Cart ref={cartRef} total={total} count={count}>
        <CartList />
      </Cart>
    </>
  );
}

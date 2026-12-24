import { useRef } from 'react';
import { Outlet } from 'react-router';

import { Cart } from '@/components/cart/cart';
import { EmptyCart } from '@/components/empty-cart/empty-cart';
import { Garland } from '@/components/garland/garland';
import { Header } from '@/components/header/header';
import { IconSprite } from '@/components/icon/icon';

import shared from '../styles/shared.module.css';
import styles from './root-layout.module.css';

export function RootLayout() {
  const cartRef = useRef<HTMLDialogElement>(null);

  function openCart() {
    cartRef.current?.showModal();
  }

  return (
    <>
      <IconSprite />
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <Header onOpenCart={openCart} />
      <Garland />
      <main className={`${shared.container} ${styles.main}`} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Cart ref={cartRef}>
        <EmptyCart />
      </Cart>
    </>
  );
}

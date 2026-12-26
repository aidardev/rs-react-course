import { useEffect, useRef } from 'react';
import { Outlet } from 'react-router';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { CartList } from '@/components/cart-list/cart-list';
import { Cart } from '@/components/cart/cart';
import { Garland } from '@/components/garland/garland';
import { Header } from '@/components/header/header';
import { IconSprite } from '@/components/icon/icon';
import { selectCartTotalPrice, selectCartTotalQuantity } from '@/features/cart/cart-selectors';
import { selectProductsRequest } from '@/features/products/products-selectors';
import { fetchProducts } from '@/features/products/products-slice';
import { formatPrice } from '@/utils/format-price';

import shared from '../styles/shared.module.css';
import styles from './root-layout.module.css';

export function RootLayout() {
  const cartRef = useRef<HTMLDialogElement>(null);

  const dispatch = useAppDispatch();

  const count = useAppSelector(selectCartTotalQuantity);
  const price = useAppSelector(selectCartTotalPrice);
  const { status } = useAppSelector(selectProductsRequest);

  const loadingTotal = price === null && (status === 'idle' || status === 'loading');
  const total = price === null ? null : formatPrice(price);

  function openCart() {
    cartRef.current?.showModal();
  }

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <>
      <IconSprite />
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <Header count={count} total={total} loadingTotal={loadingTotal} onOpenCart={openCart} />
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

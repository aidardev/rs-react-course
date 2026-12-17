import { Outlet } from 'react-router';
import { Hero } from '../hero/hero';
import styles from './catalog.module.css';
import { Card } from '../card/card';

export function Catalog() {
  return (
    <section className={styles.root} aria-labelledby="characters">
      <Hero />
      <output className={styles.announcement}>826 results. Page 1 of 42</output>
      <div className={styles.layout}>
        <div>
          <ul className={styles.grid} aria-label="Characters" aria-busy="false">
            <Card />
          </ul>
          {/* <div className={styles.notice}>
            <h2 className={styles.message}>Couldn’t load characters. Check your connection.</h2>
            <button type="button" className={styles.action}>
              Try again
            </button>
          </div> */}
        </div>
        <Outlet />
      </div>
    </section>
  );
}

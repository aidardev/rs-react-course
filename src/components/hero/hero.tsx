import portal from '@/assets/portal.svg';
import styles from './hero.module.css';
import { Search } from '../search/search';

export function Hero() {
  const count = 826;

  return (
    <div className={styles.root}>
      <h1 className={styles.heading} id="characters" tabIndex={-1}>
        Characters {count !== null && <span className={styles.count}>{count}</span>}
      </h1>
      <img className={styles.art} alt="" src={portal} width={520} height={214} />
      <Search />
    </div>
  );
}

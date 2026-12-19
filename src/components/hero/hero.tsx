import portal from '@/assets/portal.svg';
import styles from './hero.module.css';
import { Search } from '../search/search';

interface HeroProps {
  count?: number;
}

export function Hero({ count }: HeroProps) {
  return (
    <div className={styles.root}>
      <h1 className={styles.heading} id="characters" tabIndex={-1}>
        Characters {count !== undefined && <span className={styles.count}>{count}</span>}
      </h1>
      <img className={styles.art} alt="" src={portal} width={520} height={214} />
      <Search />
    </div>
  );
}

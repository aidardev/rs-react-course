import { NavLink } from 'react-router';
import styles from './card.module.css';

export function Card() {
  return (
    <NavLink className={styles.root} to="/character/1">
      <div className={styles.media}>
        <img
          className={styles.image}
          src="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
          alt=""
          width={300}
          height={300}
        />
        <span className={styles.status} data-status="alive">
          Alive
        </span>
      </div>
      <div className={styles.body}>
        <div>
          <h2 className={styles.name}>Rick Sanchez</h2>
          <p className={styles.meta}>Human · Male</p>
        </div>
        <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 19 19 5M6 5h13v13" />
        </svg>
      </div>
    </NavLink>
  );
}

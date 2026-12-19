import { NavLink, type To } from 'react-router';
import styles from './card.module.css';
import type { Character } from '@/types/character';

type CardProps = {
  character: Pick<Character, 'id' | 'image' | 'status' | 'name' | 'gender' | 'species'>;
  to: To;
};

export function Card({ character, to }: CardProps) {
  const { gender, image, name, species, status } = character;

  return (
    <NavLink className={styles.root} to={to}>
      <div className={styles.media}>
        <img className={styles.image} src={image} alt="" width={300} height={300} />
        <span className={styles.status} data-status={status.toLowerCase()}>
          {status}
        </span>
      </div>
      <div className={styles.body}>
        <div>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.meta}>
            {species} · {gender}
          </p>
        </div>
        <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 19 19 5M6 5h13v13" />
        </svg>
      </div>
    </NavLink>
  );
}

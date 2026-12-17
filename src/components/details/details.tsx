import styles from './details.module.css';

export function Details() {
  return (
    <dialog open className={styles.root} aria-label="Character details">
      <button type="button" className={styles.close} aria-label="Close details">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
      {/* <output className={styles.message}>Loading character…</output> */}
      <img
        className={styles.portrait}
        src="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
        alt=""
        width={300}
        height={300}
      />
      <div className={styles.body}>
        <h2 className={styles.name}>Rick Sanchez</h2>
        <dl className={styles.facts}>
          <dt>Status</dt>
          <dd>Alive</dd>
          <dt>Species</dt>
          <dd>Human</dd>
          <dt>Gender</dt>
          <dd>Male</dd>
          <dt>Origin</dt>
          <dd>Earth (C-137)</dd>
          <dt>Last location</dt>
          <dd>Citadel of Ricks</dd>
          <dt>Episodes</dt>
          <dd>51</dd>
        </dl>
      </div>
    </dialog>
  );
}

import styles from './details.module.css';
import type { DetailsState } from '@/types/catalog';

interface DetailsProps {
  state: DetailsState;
  onClose: () => void;
}

export function Details({ state, onClose }: DetailsProps) {
  return (
    <dialog open className={styles.root} aria-label="Character details">
      <button type="button" className={styles.close} aria-label="Close details" onClick={onClose}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>

      {state.status === 'loading' && <output className={styles.message}>Loading character…</output>}

      {state.status === 'error' && <output className={styles.message}>{state.error}</output>}

      {state.status === 'success' && (
        <>
          <img
            className={styles.portrait}
            src={state.character.image}
            alt=""
            width={300}
            height={300}
          />
          <div className={styles.body}>
            <h2 className={styles.name}>{state.character.name}</h2>
            <dl className={styles.facts}>
              <dt>Status</dt>
              <dd>{state.character.status}</dd>
              <dt>Species</dt>
              <dd>{state.character.species}</dd>
              <dt>Gender</dt>
              <dd>{state.character.gender}</dd>
              <dt>Origin</dt>
              <dd>{state.character.origin.name}</dd>
              <dt>Last location</dt>
              <dd>{state.character.location.name}</dd>
              <dt>Episodes</dt>
              <dd>{state.character.episode.length}</dd>
            </dl>
          </div>
        </>
      )}
    </dialog>
  );
}

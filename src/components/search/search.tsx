import styles from './search.module.css';

export function Search() {
  return (
    <search className={styles.root}>
      <form className={styles.form}>
        <div className={styles.field}>
          <button className={styles.submit} type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.7" cy="10.7" r="7.5" />
              <path d="m16.2 16.2 5 5" />
            </svg>
          </button>
          <input
            className={styles.input}
            type="search"
            aria-label="Search by name"
            name="search"
            placeholder="Search by name"
            autoComplete="off"
            maxLength={100}
          />
        </div>
        <div className={styles.filter}>
          <select className={styles.select} name="status" aria-label="Filter by status">
            <option value="">All statuses</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
          <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </form>
    </search>
  );
}

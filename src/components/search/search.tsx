import styles from './search.module.css';

interface SearchProps {
  onChange: (value: string) => void;
  urlSearchQuery: string;
}

export function Search({ onChange, urlSearchQuery }: SearchProps) {
  return (
    <search className={styles.root}>
      <div className={styles.form}>
        <div className={styles.field}>
          <div className={styles.submit}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.7" cy="10.7" r="7.5" />
              <path d="m16.2 16.2 5 5" />
            </svg>
          </div>
          <input
            className={styles.input}
            type="search"
            aria-label="Search by name"
            name="search"
            placeholder="Search by name"
            autoComplete="off"
            maxLength={100}
            onChange={(e) => onChange(e.currentTarget.value)}
            value={urlSearchQuery}
          />
        </div>
        {/* <div className={styles.filter}>
          <select className={styles.select} name="status" aria-label="Filter by status">
            <option value="">All statuses</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
          <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div> */}
      </div>
    </search>
  );
}

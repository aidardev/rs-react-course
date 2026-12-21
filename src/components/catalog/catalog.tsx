import { Outlet, useLocation } from 'react-router';
import { Hero } from '../hero/hero';
import styles from './catalog.module.css';
import { Card } from '../card/card';
import { useCatalog } from '@/hooks/use-catalog';
import { Pagination } from '../pagination/pagination';

export function Catalog() {
  const { search } = useLocation();

  const { state, page, urlSearchQuery, searchQuery, setSearchQuery } = useCatalog();

  const isSuccess = state.status === 'success';
  const isLoading = state.status === 'loading';
  const isError = state.status === 'error';
  const isEmpty = isSuccess && state.data.results.length === 0;

  const info = isSuccess ? state.data.info : undefined;
  const characters = isSuccess ? state.data.results : undefined;

  function handleSearch(value: string) {
    setSearchQuery(value);
  }

  return (
    <section className={styles.root} aria-labelledby="characters">
      <Hero
        count={info?.count}
        onChange={handleSearch}
        urlSearchQuery={searchQuery ?? urlSearchQuery}
      />
      {info && (
        <output className={styles.announcement}>
          {info.count} results. Page {page} of {info.pages}
        </output>
      )}

      <div className={styles.layout}>
        <div>
          <ul className={styles.grid} aria-label="Characters" aria-busy={isLoading}>
            {characters &&
              characters.map((character) => (
                <li key={character.id}>
                  <Card
                    character={character}
                    to={{ pathname: `/character/${character.id}`, search }}
                  />
                </li>
              ))}
          </ul>

          {(isLoading || isError) && (
            <div className={styles.notice}>
              <h2 className={styles.message}>{isLoading ? 'Loading characters…' : state.error}</h2>
              {/* {isError && (
                <button type="button" className={styles.action}>
                  Try again
                </button>
              )} */}
            </div>
          )}

          {isEmpty && (
            <div className={styles.notice}>
              <h2 className={styles.message}>No characters found.</h2>
            </div>
          )}

          {info && <Pagination currentPage={Number(page)} totalPages={info.pages} />}
        </div>
        <Outlet />
      </div>
    </section>
  );
}

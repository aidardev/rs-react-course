import { Link, useSearchParams } from 'react-router';
import styles from './pagination.module.css';
import { getPaginationItems } from './get-pagination-items';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const [searchParams] = useSearchParams();

  function getPageLink(page: number) {
    const params = new URLSearchParams(searchParams);

    params.set('page', String(page));

    return `?${params.toString()}`;
  }

  const items = getPaginationItems(currentPage, totalPages);

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  if (totalPages <= 1) return null;

  return (
    <nav className={styles.root} aria-label="Results pages">
      {isFirstPage ? (
        <span className={styles.item} aria-label="Previous page" aria-disabled="true">
          ←
        </span>
      ) : (
        <Link className={styles.item} to={getPageLink(currentPage - 1)} aria-label="Previous page">
          ←
        </Link>
      )}
      {items.map((item, index) => {
        if (item === '…') {
          return (
            <span className={styles.item} key={`ellipsis-${index}`} aria-hidden="true">
              …
            </span>
          );
        }

        if (item === currentPage) {
          return (
            <span className={styles.item} key={item} aria-current="page">
              {item}
            </span>
          );
        }

        return (
          <Link
            className={styles.item}
            key={item}
            to={getPageLink(item)}
            aria-label={`Page ${item}`}
          >
            {item}
          </Link>
        );
      })}
      {isLastPage ? (
        <span className={styles.item} aria-label="Next page" aria-disabled="true">
          →
        </span>
      ) : (
        <Link className={styles.item} to={getPageLink(currentPage + 1)} aria-label="Next page">
          →
        </Link>
      )}
    </nav>
  );
}

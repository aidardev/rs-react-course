import { useLocation, useSearchParams } from 'react-router';
import { useCharacters } from './use-characters';
import { useEffect, useState } from 'react';

export function useCatalog() {
  const { key: locationKey } = useLocation();

  const [previousLocationKey, setPreviousLocationKey] = useState(locationKey);
  const [searchQuery, setSearchQuery] = useState<string | null>(null);

  const [searchParams, setSearchParams] = useSearchParams();

  const page = searchParams.get('page') ?? '1';
  const urlSearchQuery = searchParams.get('search') ?? '';

  const state = useCharacters(page, urlSearchQuery);

  if (previousLocationKey !== locationKey) {
    setPreviousLocationKey(locationKey);
    setSearchQuery(null);
  }

  useEffect(() => {
    if (!searchParams.has('page')) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('page', '1');
          return next;
        },
        {
          replace: true,
        },
      );
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (searchQuery === null || searchQuery === urlSearchQuery) return;

    const timerId = setTimeout(() => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (searchQuery.length > 0) {
            next.set('search', searchQuery);
          } else {
            next.delete('search');
          }

          next.set('page', '1');
          return next;
        },
        { replace: true },
      );
    }, 300);

    return () => clearTimeout(timerId);
  }, [urlSearchQuery, searchQuery, setSearchParams]);

  return {
    page,
    state,
    urlSearchQuery,
    searchQuery,
    setSearchQuery,
  };
}

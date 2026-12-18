import { useSearchParams } from 'react-router';
import { useCharacters } from './use-characters';
import { useEffect } from 'react';

export function useCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = searchParams.get('page') ?? '1';

  const state = useCharacters(page);

  const isSuccess = state.status === 'success';

  const info = isSuccess ? state.data.info : undefined;
  const characters = isSuccess ? state.data.results : undefined;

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

  return {
    page,
    state,
    info,
    characters,
  };
}

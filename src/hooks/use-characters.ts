import { fetchCharacters } from '@/services/characters';
import type { CatalogState } from '@/types/catalog';
import { useEffect, useState } from 'react';

export function useCharacters(page: string, search: string) {
  const [state, setState] = useState<CatalogState>({
    status: 'loading',
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function loadCharacters() {
      try {
        setState({ status: 'loading' });

        const response = await fetchCharacters(
          {
            page,
            search,
          },
          signal,
        );

        if (signal.aborted) return;

        setState({
          status: 'success',
          data: response,
        });
      } catch (error) {
        if (signal.aborted) return;

        setState({
          status: 'error',
          error: error instanceof Error ? error.message : 'Failed to load characters',
        });
      }
    }

    loadCharacters();

    return () => {
      controller.abort();
    };
  }, [page, search]);

  return state;
}

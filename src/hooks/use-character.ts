import { fetchCharacter } from '@/services/character';
import type { DetailsState } from '@/types/catalog';
import { useEffect, useState } from 'react';

export function useCharacter(id?: string) {
  const [state, setState] = useState<DetailsState>({
    status: 'loading',
  });

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function loadCharacter() {
      if (!id) return;

      try {
        const response = await fetchCharacter({ id: Number(id) }, signal);

        if (signal.aborted) return;

        setState({
          status: 'success',
          character: response,
          id,
        });
      } catch (error) {
        if (signal.aborted) return;

        setState({
          status: 'error',
          error: error instanceof Error ? error.message : 'Couldn’t load this character.',
          id,
        });
      }
    }

    loadCharacter();

    return () => {
      controller.abort();
    };
  }, [id]);

  let visibleState: DetailsState = state;

  if (state.status !== 'loading' && id !== state.id) {
    visibleState = { status: 'loading' };
  }

  return visibleState;
}

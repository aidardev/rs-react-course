import { fetchJson } from './api-client';
import { HttpError } from './http-error';
import type { CharactersResponse } from './types';

export const API_URL = 'https://rickandmortyapi.com/api';

type Params = {
  page: string;
  search: string;
};

export async function fetchCharacters({ page, search }: Params, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page,
  });

  if (search.length > 0) {
    params.set('name', search);
  }

  try {
    return await fetchJson<CharactersResponse>(`${API_URL}/character?${params}`, {
      signal,
    });
  } catch (error) {
    if (error instanceof HttpError && error.status === 404 && search.length > 0 && page === '1') {
      return {
        info: {
          count: 0,
          pages: 0,
          next: null,
          prev: null,
        },
        results: [],
      };
    }

    throw error;
  }
}

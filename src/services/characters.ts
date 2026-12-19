import { fetchJson } from './api-client';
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

  const response = await fetchJson<CharactersResponse>(`${API_URL}/character?${params}`, {
    signal,
  });

  return response;
}

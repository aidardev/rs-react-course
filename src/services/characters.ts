import { fetchJson } from './api-client';
import type { CharactersResponse } from './types';

export const API_URL = 'https://rickandmortyapi.com/api';

type Params = {
  page: string;
};

export async function fetchCharacters({ page }: Params, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page,
  });

  const response = await fetchJson<CharactersResponse>(`${API_URL}/character?${params}`, {
    signal,
  });

  return response;
}

import type { Character } from '@/types/character';
import { fetchJson } from './api-client';
import { API_URL } from './characters';

type Params = {
  id: number;
};

export async function fetchCharacter({ id }: Params, signal?: AbortSignal) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error('Invalid character ID');
  }

  const response = await fetchJson<Character>(`${API_URL}/character/${id}`, {
    signal,
  });

  return response;
}

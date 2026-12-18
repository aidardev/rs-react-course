import type { CharactersResponse } from '@/services/types';

export type CatalogState =
  | { status: 'loading' }
  | { status: 'success'; data: CharactersResponse }
  | { status: 'error'; error: string };

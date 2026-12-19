import type { CharactersResponse } from '@/services/types';
import type { Character } from './character';

export type CatalogState =
  | { status: 'loading' }
  | { status: 'success'; data: CharactersResponse }
  | { status: 'error'; error: string };

export type DetailsState =
  | { status: 'loading' }
  | { status: 'success'; character: Character; id: string }
  | { status: 'error'; error: string; id: string };

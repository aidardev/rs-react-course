import type { CharactersResponse } from '@/services/types';
import type { Character } from '@/types/character';

export const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: {
    name: 'Earth (C-137)',
    url: 'https://rickandmortyapi.com/api/location/1',
  },
  location: {
    name: 'Citadel of Ricks',
    url: 'https://rickandmortyapi.com/api/location/3',
  },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

export const morty: Character = {
  ...rick,
  id: 2,
  name: 'Morty Smith',
};

export const summer: Character = {
  ...rick,
  id: 3,
  name: 'Summer Smith',
};

export const rickCharactersResponse: CharactersResponse = {
  info: {
    count: 826,
    next: 'https://rickandmortyapi.com/api/character?page=2',
    pages: 42,
    prev: null,
  },
  results: [rick],
};

export const mortyCharactersResponse: CharactersResponse = {
  ...rickCharactersResponse,
  results: [morty],
};

export const firstPageCharactersResponse: CharactersResponse = {
  ...rickCharactersResponse,
  results: [rick, summer],
};

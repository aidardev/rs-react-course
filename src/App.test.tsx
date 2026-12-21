import { render, screen } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';
import { fetchCharacters } from './services/characters';
import { rick, rickCharactersResponse } from './test/fixtures/characters';

vi.mock('@/services/characters');

const mockFetchCharacters = vi.mocked(fetchCharacters);

describe('App', () => {
  it('renders the starting heading', async () => {
    mockFetchCharacters.mockResolvedValue(rickCharactersResponse);

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /Characters/iu, level: 1 })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: rick.name })).toBeInTheDocument();
  });
});

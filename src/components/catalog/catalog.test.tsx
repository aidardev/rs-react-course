import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { fetchCharacters } from '@/services/characters';
import { Catalog } from './catalog';
import userEvent from '@testing-library/user-event';
import { mortyCharactersResponse, rickCharactersResponse } from '@/test/fixtures/characters';

vi.mock('@/services/characters');

const mockFetchCharacters = vi.mocked(fetchCharacters);

describe('Catalog', () => {
  beforeEach(() => {
    mockFetchCharacters.mockReset();
  });

  it('renders characters after a successful request', async () => {
    mockFetchCharacters.mockResolvedValue(rickCharactersResponse);

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Catalog />
      </MemoryRouter>,
    );

    const character = await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    });

    expect(character).toBeInTheDocument();
  });

  it('displays an error message when the request fails', async () => {
    const errorMessage = 'Failed to load characters';
    mockFetchCharacters.mockRejectedValue(new Error(errorMessage));

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Catalog />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: errorMessage })).toBeInTheDocument();
  });

  it('displays a loading indicator while the request is pending', () => {
    mockFetchCharacters.mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Catalog />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Loading characters…' })).toBeInTheDocument();
  });

  it('loads new characters when navigating to another page', async () => {
    const user = userEvent.setup();

    mockFetchCharacters.mockResolvedValueOnce(rickCharactersResponse);
    mockFetchCharacters.mockResolvedValueOnce(mortyCharactersResponse);

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Catalog />
      </MemoryRouter>,
    );

    const rickRendered = await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    });

    expect(rickRendered).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Page 2' }));

    const mortyRendered = await screen.findByRole('heading', {
      name: 'Morty Smith',
    });

    expect(mockFetchCharacters).toHaveBeenCalledWith(
      {
        page: '2',
        search: '',
      },
      expect.any(AbortSignal),
    );

    expect(mortyRendered).toBeInTheDocument();
    expect(rickRendered).not.toBeInTheDocument();
  });

  it('filters characters and resets pagination when searching', async () => {
    const user = userEvent.setup();

    mockFetchCharacters.mockResolvedValueOnce(rickCharactersResponse);
    mockFetchCharacters.mockResolvedValueOnce(mortyCharactersResponse);

    render(
      <MemoryRouter initialEntries={['/?page=2']}>
        <Catalog />
      </MemoryRouter>,
    );

    const rickRendered = await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    });

    expect(mockFetchCharacters).toHaveBeenCalledWith(
      {
        page: '2',
        search: '',
      },
      expect.any(AbortSignal),
    );

    expect(rickRendered).toBeInTheDocument();

    const input = screen.getByRole('searchbox', { name: /search by name/iu });

    await user.type(input, 'morty');

    const mortyRendered = await screen.findByRole('heading', {
      name: 'Morty Smith',
    });

    expect(mockFetchCharacters).toHaveBeenLastCalledWith(
      {
        page: '1',
        search: 'morty',
      },
      expect.any(AbortSignal),
    );

    expect(mortyRendered).toBeInTheDocument();
    expect(rickRendered).not.toBeInTheDocument();
  });

  it('displays an empty state when no characters are found', async () => {
    mockFetchCharacters.mockResolvedValue({
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    });

    render(
      <MemoryRouter initialEntries={['/?page=1&search=unknown']}>
        <Catalog />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /no characters found/iu }),
    ).toBeInTheDocument();

    expect(screen.queryByRole('navigation', { name: 'Results pages' })).not.toBeInTheDocument();
  });
});

import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';
import { AppRouter } from './router-provider';
import { fetchCharacters } from '@/services/characters';
import { rick, rickCharactersResponse } from '@/test/fixtures/characters';
import userEvent from '@testing-library/user-event';
import { fetchCharacter } from '@/services/character';

vi.mock('@/services/characters');
vi.mock('@/services/character');

const mockFetchCharacters = vi.mocked(fetchCharacters);
const mockFetchCharacter = vi.mocked(fetchCharacter);

function LocationDisplay() {
  const { pathname, search } = useLocation();

  return <span data-testid="location">{pathname + search}</span>;
}

describe('AppRouter', () => {
  beforeEach(() => {
    mockFetchCharacters.mockReset();
    mockFetchCharacter.mockReset();
  });

  it('renders the catalog on the home route', async () => {
    mockFetchCharacters.mockResolvedValue(rickCharactersResponse);

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /characters/iu })).toBeInTheDocument();

    const character = await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    });

    expect(character).toBeInTheDocument();
  });

  it('renders the About page at /about', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  });

  it('renders the 404 page for an unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-route']}>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
  });

  it('renders the catalog and character details on a detail route', async () => {
    mockFetchCharacters.mockResolvedValue(rickCharactersResponse);
    mockFetchCharacter.mockResolvedValue(rick);

    render(
      <MemoryRouter initialEntries={['/character/1?page=1']}>
        <AppRouter />
      </MemoryRouter>,
    );

    const grid = screen.getByRole('list', { name: 'Characters' });
    const details = await screen.findByRole('dialog', { name: 'Character details' });

    expect(details).toBeInTheDocument();
    expect(
      await within(grid).findByRole('heading', {
        name: rick.name,
      }),
    ).toBeInTheDocument();

    expect(await within(details).findByRole('heading', { name: rick.name })).toBeInTheDocument();
  });

  it('closes character details while preserving search parameters', async () => {
    const user = userEvent.setup();

    mockFetchCharacters.mockResolvedValue(rickCharactersResponse);
    mockFetchCharacter.mockResolvedValue(rick);

    render(
      <MemoryRouter initialEntries={['/character/1?page=2&search=rick']}>
        <AppRouter />
        <LocationDisplay />
      </MemoryRouter>,
    );

    const close = await screen.findByRole('button', { name: 'Close details' });

    await user.click(close);

    expect(screen.getByTestId('location')).toHaveTextContent('/?page=2&search=rick');
    expect(screen.queryByRole('dialog', { name: 'Character details' })).not.toBeInTheDocument();
  });
});

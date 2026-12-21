import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchCharacters } from './characters';

describe('fetchCharacters', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns an empty result when no characters match the search', async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ error: 'There is nothing here' }), { status: 404 }),
    );

    const result = await fetchCharacters({
      page: '1',
      search: 'unknown',
    });

    expect(result).toEqual({
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    });
  });
});

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchJson } from './api-client';
import { GEOCODING_URL } from './endpoints';
import { fetchLocation } from './geocoding';

vi.mock('./api-client');

const fetchJsonMock = vi.mocked(fetchJson);

const rawLocation = {
  id: 1850147,
  name: 'Tokyo',
  latitude: 35.68,
  longitude: 139.69,
  country: 'Japan',
  population: 9000000,
  timezone: 'Asia/Tokyo',
};

describe('fetchLocation', () => {
  beforeEach(() => {
    fetchJsonMock.mockReset();
  });

  it('returns the mapped location from the API response', async () => {
    fetchJsonMock.mockResolvedValue({
      results: [rawLocation],
    });

    const result = await fetchLocation('Tokyo');

    expect(result).toStrictEqual({
      id: 1850147,
      name: 'Tokyo',
      latitude: 35.68,
      longitude: 139.69,
      country: 'Japan',
    });
  });

  it('passes the correct query parameters and abort signal', async () => {
    const controller = new AbortController();

    fetchJsonMock.mockResolvedValue({
      results: [rawLocation],
    });

    await fetchLocation('New York', controller.signal);

    const [url, options] = fetchJsonMock.mock.calls[0]!;
    const parsedUrl = new URL(url);

    expect(`${parsedUrl.origin}${parsedUrl.pathname}`).toBe(GEOCODING_URL);
    expect(parsedUrl.searchParams.get('name')).toBe('New York');
    expect(parsedUrl.searchParams.get('count')).toBe('1');
    expect(parsedUrl.searchParams.get('language')).toBe('en');
    expect(options?.signal).toBe(controller.signal);
  });

  it.each([{ results: [] }, {}, null, undefined])(
    'returns null when no location is found: %j',
    async (response) => {
      fetchJsonMock.mockResolvedValue(response);

      expect(await fetchLocation('Unknown city')).toBeNull();
    },
  );

  it('propagates API errors', async () => {
    fetchJsonMock.mockRejectedValue(new Error('Network error'));

    await expect(fetchLocation('Tokyo')).rejects.toThrow('Network error');
  });
});

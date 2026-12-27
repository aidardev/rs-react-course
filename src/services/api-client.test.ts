import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchJson } from './api-client';

describe('fetchJson', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns parsed JSON on a successful response', async () => {
    const data = { temperature: 15 };

    fetchMock.mockResolvedValue(new Response(JSON.stringify(data), { status: 200 }));

    const result = await fetchJson<typeof data>('https://example.com');

    expect(result).toEqual(data);
  });

  it('passes URL and request options to fetch', async () => {
    const url = 'https://example.com';
    const controller = new AbortController();
    const options: RequestInit = {
      signal: controller.signal,
    };

    fetchMock.mockResolvedValue(new Response('{}', { status: 200 }));

    await fetchJson(url, options);

    expect(fetchMock).toHaveBeenCalledExactlyOnceWith(url, options);
  });

  it.each([400, 404, 500])('throws an error for HTTP status %i', async (status) => {
    fetchMock.mockResolvedValue(new Response(null, { status }));

    await expect(fetchJson('https://example.com')).rejects.toThrow(`HTTP error! Status: ${status}`);
  });

  it('propagates network errors', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(fetchJson('https://example.com')).rejects.toThrow('Failed to fetch');
  });

  it('rejects when the response contains invalid JSON', async () => {
    fetchMock.mockResolvedValue(new Response('invalid json', { status: 200 }));

    await expect(fetchJson('https://example.com')).rejects.toThrow(SyntaxError);
  });
});

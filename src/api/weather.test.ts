import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchJson } from './api-client';
import { WEATHER_URL } from './endpoints';
import { fetchWeather } from './weather';

vi.mock('./api-client');

const fetchJsonMock = vi.mocked(fetchJson);

const weatherResponse = {
  current: {
    time: '2026-12-14T12:00',
    temperature_2m: 12,
    apparent_temperature: 10,
    relative_humidity_2m: 70,
    wind_speed_10m: 15,
    weather_code: 2,
  },
};

const coordinates = {
  latitude: 35.68,
  longitude: 139.69,
};

describe('fetchWeather', () => {
  beforeEach(() => {
    fetchJsonMock.mockReset();
    fetchJsonMock.mockResolvedValue(weatherResponse);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('maps the API response to a Weather object', async () => {
    const timestamp = 1760000000000;

    vi.spyOn(Date, 'now').mockReturnValue(timestamp);

    const result = await fetchWeather({
      ...coordinates,
      units: 'metric',
    });

    expect(result).toEqual({
      code: 2,
      temp: 12,
      feelsLike: 10,
      fetchedAt: timestamp,
      humidity: 70,
      windSpeed: 15,
    });
  });

  it.each([
    ['metric', 'celsius', 'kmh'],
    ['imperial', 'fahrenheit', 'mph'],
  ] as const)(
    'uses the correct query parameters for %s units',
    async (units, temperatureUnit, windSpeedUnit) => {
      const controller = new AbortController();

      await fetchWeather(
        {
          ...coordinates,
          units,
        },
        controller.signal,
      );

      const [url, options] = fetchJsonMock.mock.calls[0]!;
      const parsedUrl = new URL(url);

      expect(`${parsedUrl.origin}${parsedUrl.pathname}`).toBe(WEATHER_URL);
      expect(parsedUrl.searchParams.get('latitude')).toBe('35.68');
      expect(parsedUrl.searchParams.get('longitude')).toBe('139.69');

      expect(parsedUrl.searchParams.get('temperature_unit')).toBe(temperatureUnit);

      expect(parsedUrl.searchParams.get('wind_speed_unit')).toBe(windSpeedUnit);

      expect(parsedUrl.searchParams.get('current')).toBe(
        'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
      );

      expect(options?.signal).toBe(controller.signal);
    },
  );

  it('propagates API errors', async () => {
    fetchJsonMock.mockRejectedValue(new Error('Network error'));

    await expect(
      fetchWeather({
        ...coordinates,
        units: 'metric',
      }),
    ).rejects.toThrow('Network error');
  });
});

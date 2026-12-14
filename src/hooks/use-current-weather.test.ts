import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchLocation } from '../api/geocoding';
import { fetchWeather } from '../api/weather';
import type { Location, SearchParams, Weather } from '../types/weather';
import { useCurrentWeather } from './use-current-weather';

vi.mock('../api/geocoding');
vi.mock('../api/weather');

const fetchLocationMock = vi.mocked(fetchLocation);
const fetchWeatherMock = vi.mocked(fetchWeather);

const location: Location = {
  id: 1850147,
  name: 'Tokyo',
  latitude: 35.68,
  longitude: 139.69,
  country: 'Japan',
};

const weather: Weather = {
  temp: 12,
  feelsLike: 10,
  humidity: 70,
  windSpeed: 15,
  code: 2,
  fetchedAt: 1760000000000,
};

const searchParams: SearchParams = {
  city: 'Tokyo',
  units: 'metric',
};

describe('useCurrentWeather', () => {
  beforeEach(() => {
    vi.resetAllMocks();

    fetchLocationMock.mockResolvedValue(location);
    fetchWeatherMock.mockResolvedValue(weather);
  });

  it('returns idle state when search params are null', () => {
    const { result } = renderHook(() => useCurrentWeather(null));

    expect(result.current).toEqual({ status: 'idle' });
    expect(fetchLocationMock).not.toHaveBeenCalled();
    expect(fetchWeatherMock).not.toHaveBeenCalled();
  });

  it('sets loading state when a search starts', async () => {
    const { result } = renderHook(() => useCurrentWeather(searchParams));

    expect(result.current).toEqual({
      status: 'loading',
      city: 'Tokyo',
    });

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
  });

  it('returns location and weather on successful search', async () => {
    const { result } = renderHook(() => useCurrentWeather(searchParams));

    await waitFor(() => {
      expect(result.current).toEqual({
        status: 'success',
        data: {
          location,
          weather,
          units: 'metric',
        },
      });
    });

    expect(fetchLocationMock).toHaveBeenCalledWith('Tokyo', expect.any(AbortSignal));

    expect(fetchWeatherMock).toHaveBeenCalledWith(
      {
        latitude: location.latitude,
        longitude: location.longitude,
        units: 'metric',
      },
      expect.any(AbortSignal),
    );
  });

  it('returns an error when the city is not found', async () => {
    fetchLocationMock.mockResolvedValue(null);

    const { result } = renderHook(() => useCurrentWeather(searchParams));

    await waitFor(() => {
      expect(result.current).toEqual({
        status: 'error',
        error: 'City not found',
      });
    });

    expect(fetchWeatherMock).not.toHaveBeenCalled();
  });

  it('handles geocoding request errors', async () => {
    fetchLocationMock.mockRejectedValue(new Error('Geocoding failed'));

    const { result } = renderHook(() => useCurrentWeather(searchParams));

    await waitFor(() => {
      expect(result.current).toEqual({
        status: 'error',
        error: 'Geocoding failed',
      });
    });

    expect(fetchWeatherMock).not.toHaveBeenCalled();
  });

  it('handles weather request errors', async () => {
    fetchWeatherMock.mockRejectedValue(new Error('Weather request failed'));

    const { result } = renderHook(() => useCurrentWeather(searchParams));

    await waitFor(() => {
      expect(result.current).toEqual({
        status: 'error',
        error: 'Weather request failed',
      });
    });
  });

  it('uses a fallback message for non-Error rejections', async () => {
    fetchLocationMock.mockRejectedValue('Unknown error');

    const { result } = renderHook(() => useCurrentWeather(searchParams));

    await waitFor(() => {
      expect(result.current).toEqual({
        status: 'error',
        error: 'Failed to load weather',
      });
    });
  });

  it('aborts the request when the hook unmounts', () => {
    fetchLocationMock.mockImplementation(() => new Promise(() => {}));

    const { unmount } = renderHook(() => useCurrentWeather(searchParams));

    const signal = fetchLocationMock.mock.calls[0]![1]!;

    expect(signal.aborted).toBe(false);

    unmount();

    expect(signal.aborted).toBe(true);
  });

  it('aborts the previous request when search params change', async () => {
    fetchLocationMock.mockImplementationOnce(() => new Promise(() => {}));

    const { rerender, result } = renderHook((params: SearchParams) => useCurrentWeather(params), {
      initialProps: searchParams,
    });

    const firstSignal = fetchLocationMock.mock.calls[0]![1]!;

    rerender({
      city: 'Tokyo',
      units: 'imperial',
    });

    expect(firstSignal.aborted).toBe(true);

    await waitFor(() => {
      expect(result.current).toEqual({
        status: 'success',
        data: {
          location,
          weather,
          units: 'imperial',
        },
      });
    });
  });

  it('ignores geocoding results from an aborted request', () => {
    let resolveLocation!: (value: Location) => void;

    fetchLocationMock.mockImplementationOnce(
      () =>
        new Promise<Location>((resolve) => {
          resolveLocation = resolve;
        }),
    );

    const { unmount } = renderHook(() => useCurrentWeather(searchParams));

    unmount();

    act(() => {
      resolveLocation(location);
    });

    expect(fetchWeatherMock).not.toHaveBeenCalled();
  });

  it('ignores stale weather results after search params change', async () => {
    let resolveWeather!: (value: Weather) => void;

    fetchWeatherMock.mockImplementationOnce(
      () =>
        new Promise<Weather>((resolve) => {
          resolveWeather = resolve;
        }),
    );

    const { result, rerender } = renderHook((params: SearchParams) => useCurrentWeather(params), {
      initialProps: searchParams,
    });

    await waitFor(() => {
      expect(fetchWeatherMock).toHaveBeenCalledTimes(1);
    });

    rerender({
      city: 'Tokyo',
      units: 'imperial',
    });

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });

    act(() => {
      resolveWeather({ ...weather, temp: 999 });
    });

    expect(result.current).toEqual({
      status: 'success',
      data: {
        location,
        weather,
        units: 'imperial',
      },
    });
  });

  it('ignores errors from an aborted request', async () => {
    let rejectLocation!: (reason: Error) => void;

    fetchLocationMock.mockImplementationOnce(
      () =>
        new Promise<Location>((_, reject) => {
          rejectLocation = reject;
        }),
    );

    const { result, rerender } = renderHook((params: SearchParams) => useCurrentWeather(params), {
      initialProps: searchParams,
    });

    rerender({
      city: 'Tokyo',
      units: 'imperial',
    });

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });

    act(() => {
      rejectLocation(new Error('Request aborted'));
    });

    expect(result.current.status).toBe('success');
  });
});

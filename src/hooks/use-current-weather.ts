import { useEffect, useState } from 'react';

import { fetchLocation } from '../api/geocoding';
import { fetchWeather } from '../api/weather';
import type { CurrentWeatherData, SearchParams, Status } from '../types/weather';

export function useCurrentWeather(searchParams: SearchParams | null) {
  const [data, setData] = useState<CurrentWeatherData | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!searchParams) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function loadWeather({ city, units }: SearchParams) {
      try {
        setStatus('loading');
        setError(null);
        setData(null);

        const location = await fetchLocation(city, signal);

        if (signal.aborted) return;

        if (!location) {
          setStatus('error');
          setError('City not found');
          return;
        }

        const weather = await fetchWeather(
          {
            latitude: location.latitude,
            longitude: location.longitude,
            units,
          },
          signal,
        );

        if (signal.aborted) return;

        setData({
          location,
          weather,
          units,
        });

        setStatus('success');
      } catch (err) {
        if (signal.aborted) return;

        setStatus('error');
        setError(err instanceof Error ? err.message : 'Failed to load weather');
      }
    }

    loadWeather(searchParams);

    return () => {
      controller.abort();
    };
  }, [searchParams]);

  return { data, status, error };
}

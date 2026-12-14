import { useEffect, useState } from 'react';

import { fetchLocation } from '../api/geocoding';
import { fetchWeather } from '../api/weather';
import type { CurrentWeatherState, SearchParams } from '../types/weather';

export function useCurrentWeather(searchParams: SearchParams | null) {
  const [state, setState] = useState<CurrentWeatherState>({
    status: 'idle',
  });

  useEffect(() => {
    if (!searchParams) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function loadWeather({ city, units }: SearchParams) {
      try {
        setState({ status: 'loading', city });

        const location = await fetchLocation(city, signal);

        if (signal.aborted) return;

        if (!location) {
          setState({
            status: 'error',
            error: 'City not found',
          });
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

        setState({
          status: 'success',
          data: {
            location,
            weather,
            units,
          },
        });
      } catch (err) {
        if (signal.aborted) return;

        setState({
          status: 'error',
          error: err instanceof Error ? err.message : 'Failed to load weather',
        });
      }
    }

    loadWeather(searchParams);

    return () => {
      controller.abort();
    };
  }, [searchParams]);

  return state;
}
